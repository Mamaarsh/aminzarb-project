import uuid
from django.db import models
from django.contrib.contenttypes.models import ContentType
from django.contrib.contenttypes.fields import GenericForeignKey
from django.utils import timezone
from django.conf import settings


# ============================================================
# BaseModel → تمام مدل‌ها از این ارث می‌برند (با UUID، حذف نرم و moderation-aware save)
# ============================================================
class BaseModel(models.Model):
    unique_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_deleted = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    deleted_at = models.DateTimeField(null=True, blank=True)
    deleted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name="deleted_%(class)s_set",
    )

    class Meta:
        abstract = True
        ordering = ["-created_at"]

    # ------------------------------
    # حذف نرم
    # ------------------------------
    def soft_delete(self, user=None):
        self.is_deleted = True
        self.is_active = False
        self.deleted_at = timezone.now()
        if user and not self.deleted_by_id:
            self.deleted_by = user
        self._bypass_moderation = True
        super().save(update_fields=["is_deleted", "is_active", "deleted_at", "deleted_by", "updated_at"])

    # ------------------------------
    # بازگردانی در صورت Reject
    # ------------------------------
    def restore(self, user=None):
        self.is_deleted = False
        self.is_active = True
        self.deleted_at = None
        self.deleted_by = None
        self._bypass_moderation = True
        super().save(update_fields=["is_deleted", "is_active", "deleted_at", "deleted_by", "updated_at"])

    # ------------------------------
    # ذخیره با بررسی Moderation
    # ------------------------------
    def save(self, *args, **kwargs):
        """
        اگر کاربر عادی است:
          1. diff بگیر
          2. درخواست moderation بساز
          3. تغییر را موقتاً در DB بنویس
        """
        if getattr(self, "_bypass_moderation", False):
            return super().save(*args, **kwargs)

        actor = getattr(self, "_action_user", None)
        is_super_actor = bool(
            actor and (getattr(actor, "is_superuser", False)
                       or getattr(actor, "user_type", "") == "super_admin")
        )

        if self.pk and not is_super_actor:
            try:
                old = self.__class__.objects.get(pk=self.pk)
            except self.__class__.DoesNotExist:
                return super().save(*args, **kwargs)

            diff, payload = {}, {}
            for field in self._meta.fields:
                fname = field.name
                if fname in {"created_at", "updated_at", "deleted_at", "deleted_by", "is_deleted"}:
                    continue

                old_val = getattr(old, fname)
                new_val = getattr(self, fname)
                if str(old_val or "") != str(new_val or ""):
                    diff[fname] = {"old": str(old_val or ""), "new": str(new_val or "")}
                    payload[fname] = new_val

            if diff:
                from apps.core.models import ModerationRequest, SystemActivityLog

                ModerationRequest.objects.filter(
                    content_type=ContentType.objects.get_for_model(self.__class__),
                    object_id=str(getattr(self, "unique_id", self.pk)),
                    status="pending"
                ).delete()

                ModerationRequest.objects.create(
                    requested_by=actor,
                    content_type=ContentType.objects.get_for_model(self.__class__),
                    object_id=str(getattr(self, "unique_id", self.pk)),
                    action_type="update",
                    payload=payload,
                    diff=diff,
                )

                payload_db = {**payload, "updated_at": timezone.now()}
                self.__class__.objects.filter(pk=self.pk).update(**payload_db)
                self.refresh_from_db()

                SystemActivityLog.log_action(
                    actor,
                    self.__class__.__name__,
                    str(getattr(self, "unique_id", self.pk)),
                    "Update Pending Approval",
                    diff=diff,
                )
                return

        return super().save(*args, **kwargs)


# ============================================================
# System Activity Log
# ============================================================
class SystemActivityLog(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE, null=True, blank=True)
    model_name = models.CharField(max_length=100)
    object_id = models.CharField(max_length=200, blank=True, null=True, db_index=True)
    action_type = models.CharField(max_length=64)
    timestamp = models.DateTimeField(auto_now_add=True)
    change_details = models.JSONField(null=True, blank=True)

    class Meta:
        ordering = ("-timestamp",)
        verbose_name = "System Activity Log"
        verbose_name_plural = "System Activity Logs"

    def __str__(self):
        uname = getattr(self.user, "email", None) or "-"
        return f"[{self.action_type}] {self.model_name} ({uname})"

    @classmethod
    def log_action(cls, user, model_name, object_id, action_type, diff=None):
        """ثبت لاگ امن برای تمام عملیات‌ها (با UUID)"""
        if model_name.lower() in {"session", "token"}:
            return

        try:
            ct = ContentType.objects.filter(model=model_name.lower()).first()
            cls.objects.create(
                user=user,
                content_type=ct,
                model_name=str(model_name),
                object_id=str(object_id),
                action_type=str(action_type),
                change_details=diff or None,
            )
        except Exception as e:
            print(f"[SystemActivityLog] Error: {e}")


# ============================================================
# Moderation Request
# ============================================================
class ModerationRequest(models.Model):
    ACTION_CHOICES = [("update", "Update"), ("delete", "Delete")]
    STATUS_CHOICES = [("pending", "Pending"), ("approved", "Approved"), ("rejected", "Rejected")]

    requested_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name="moderation_requests",
    )
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.CharField(max_length=200, db_index=True)
    content_object = GenericForeignKey("content_type", "object_id")

    action_type = models.CharField(max_length=10, choices=ACTION_CHOICES)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="pending")
    payload = models.JSONField(null=True, blank=True)
    diff = models.JSONField(null=True, blank=True)

    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name="moderated_requests",
    )
    reviewed_at = models.DateTimeField(null=True, blank=True)
    review_note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Moderation Request"
        verbose_name_plural = "Moderation Requests"

    def __str__(self):
        return f"{self.content_type.model} #{self.object_id} [{self.action_type}|{self.status}]"

    # =======================================================
    # Helper: Safe Object Getter (UUID compatible)
    # =======================================================
    def _get_target_object(self):
        model_class = self.content_type.model_class()
        if not model_class:
            return None
        try:
            if hasattr(model_class, "unique_id"):
                obj = model_class.objects.filter(unique_id=self.object_id).first()
                if obj:
                    return obj
            return model_class.objects.filter(pk=self.object_id).first()
        except Exception:
            return None

    # =======================================================
    # Approve Moderation Request
    # =======================================================
    def approve(self, reviewer):
        from apps.core.models import SystemActivityLog

        obj = self._get_target_object()
        if not obj:
            SystemActivityLog.log_action(reviewer, "Unknown", str(self.object_id), "Approve Error", {"error": "Object not found"})
            return

        self.status = "approved"
        self.reviewed_by = reviewer
        self.reviewed_at = timezone.now()
        self.save(update_fields=["status", "reviewed_by", "reviewed_at"])

        try:
            if self.action_type == "delete":
                obj._bypass_moderation = True
                obj.delete()
                SystemActivityLog.log_action(reviewer, obj.__class__.__name__, str(getattr(obj, "unique_id", obj.pk)), "Delete Approved", {"deleted": True})

            elif self.action_type == "update" and self.payload:
                obj._bypass_moderation = True
                for field, value in self.payload.items():
                    setattr(obj, field, value)
                obj.save()
                SystemActivityLog.log_action(reviewer, obj.__class__.__name__, str(getattr(obj, "unique_id", obj.pk)), "Update Approved", self.diff or {})

            ModerationRequest.objects.filter(
                content_type=self.content_type,
                object_id=self.object_id
            ).exclude(id=self.id).delete()

        except Exception as e:
            SystemActivityLog.log_action(
                reviewer,
                obj.__class__.__name__,
                str(getattr(obj, "unique_id", obj.pk)),
                "Approve Error",
                {"error": str(e)},
            )

    # =======================================================
    # Reject Moderation Request
    # =======================================================
    def reject(self, reviewer):
        from apps.core.models import SystemActivityLog

        obj = self._get_target_object()
        self.status = "rejected"
        self.reviewed_by = reviewer
        self.reviewed_at = timezone.now()
        self.save(update_fields=["status", "reviewed_by", "reviewed_at"])

        if not obj:
            SystemActivityLog.log_action(reviewer, "Unknown", str(self.object_id), "Reject Error", {"error": "Object not found"})
            return

        try:
            obj._bypass_moderation = True
            if self.action_type == "update" and self.diff:
                for field, values in self.diff.items():
                    setattr(obj, field, values.get("old"))
                obj.save()

            elif self.action_type == "delete":
                restore = getattr(obj, "restore", None)
                if callable(restore):
                    obj.restore()
                else:
                    obj.is_deleted = False
                    obj.is_active = True
                    obj.deleted_at = None
                    obj.deleted_by = None
                    obj.save()

            SystemActivityLog.log_action(
                reviewer,
                obj.__class__.__name__,
                str(getattr(obj, "unique_id", obj.pk)),
                "Moderation Rejected",
                {"reverted": True},
            )

        except Exception as e:
            SystemActivityLog.log_action(
                reviewer,
                obj.__class__.__name__,
                str(getattr(obj, "unique_id", obj.pk)),
                "Reject Error",
                {"error": str(e)},
            )