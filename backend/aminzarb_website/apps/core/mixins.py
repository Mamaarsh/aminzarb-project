from django.contrib.contenttypes.models import ContentType
from django.db import transaction
from rest_framework.response import Response
from rest_framework import status
from .models import ModerationRequest, SystemActivityLog


# ============================================================
# AuditMixin → لاگ خودکار برای CRUD واقعی
# ============================================================
class AuditMixin:
    """
    این میکسین برای تمام ViewSetها استفاده می‌شود و:
      - در create/update/delete، کاربر را روی instance ست می‌کند.
      - هر عملیات واقعی را در SystemActivityLog ثبت می‌کند.
      - اگر مدل soft_delete داشته باشد، آن را صدا می‌زند و لاگ مناسب ذخیره می‌کند.
    """

    def perform_create(self, serializer):
        instance = serializer.save()
        instance._action_user = getattr(self.request, "user", None)
        instance.save(update_fields=[]) 

        SystemActivityLog.log_action(
            self.request.user,
            instance.__class__.__name__,
            str(getattr(instance, "unique_id", instance.pk)),
            "Create",
        )
        return instance

    def perform_update(self, serializer):
        instance = serializer.save()
        instance._action_user = getattr(self.request, "user", None)
        instance.save(update_fields=[])

        SystemActivityLog.log_action(
            self.request.user,
            instance.__class__.__name__,
            str(getattr(instance, "unique_id", instance.pk)),
            "Update",
        )
        return instance

    def perform_destroy(self, instance):
        instance._action_user = getattr(self.request, "user", None)
        soft_delete = getattr(instance, "soft_delete", None)

        if callable(soft_delete):
            instance.soft_delete(user=self.request.user)
            SystemActivityLog.log_action(
                self.request.user,
                instance.__class__.__name__,
                str(getattr(instance, "unique_id", instance.pk)),
                "Soft Delete",
            )
        else:
            pk = getattr(instance, "unique_id", instance.pk)
            model_name = instance.__class__.__name__
            instance.delete()
            SystemActivityLog.log_action(
                self.request.user,
                model_name,
                str(pk),
                "Delete",
            )


# ============================================================
# ModerationGuardMixin → جلوگیری از تغییر مستقیم توسط کاربران عادی
# ============================================================
class ModerationGuardMixin:
    """
    جلوگیری از تغییر مستقیم داده‌ها توسط کاربران غیرسوپرادمین:
      - Update → ایجاد درخواست Moderation به‌جای ذخیره واقعی
      - Delete → حذف نرم و ثبت درخواست تأیید
      - سوپرادمین‌ها تغییر را مستقیم اعمال می‌کنند
    """

    # -----------------------------
    # بررسی دسترسی کاربر سوپرادمین
    # -----------------------------
    def _user_is_super(self, user):
        return bool(user and (user.is_superuser or getattr(user, "user_type", "") == "super_admin"))

    # -----------------------------
    # ساخت diff بین داده قدیم و جدید
    # -----------------------------
    def _build_diff(self, instance, new_data):
        diff = {}
        for field, new_val in new_data.items():
            if not hasattr(instance, field):
                continue
            old_val = getattr(instance, field)
            if str(old_val or "") != str(new_val or ""):
                diff[field] = {"old": str(old_val or ""), "new": str(new_val or "")}
        return diff or None

    # -----------------------------
    # UPDATE (Moderation-aware)
    # -----------------------------
    def update(self, request, *args, **kwargs):
        instance = self.get_object()

        if self._user_is_super(request.user):
            return super().update(request, *args, **kwargs)

        partial = kwargs.pop("partial", False)
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        proposed_data = serializer.validated_data

        diff = self._build_diff(instance, proposed_data)
        if not diff:
            return Response({"message": "هیچ تغییری یافت نشد."}, status=status.HTTP_200_OK)

        ct = ContentType.objects.get_for_model(instance.__class__)
        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ct,
            object_id=str(getattr(instance, "unique_id", instance.pk)),
            action_type="update",
            payload=proposed_data,
            diff=diff,
        )

        SystemActivityLog.log_action(
            request.user,
            instance.__class__.__name__,
            str(getattr(instance, "unique_id", instance.pk)),
            "Update Pending Approval",
            diff=diff,
        )

        return Response(
            {
                "message": "درخواست ویرایش برای تأیید سوپرادمین ثبت شد.",
                "pending_diff": diff,
            },
            status=status.HTTP_202_ACCEPTED,
        )

    # -----------------------------
    # DELETE (Soft + Moderation)
    # -----------------------------
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        if self._user_is_super(request.user):
            return super().destroy(request, *args, **kwargs)

        with transaction.atomic():
            soft_delete = getattr(instance, "soft_delete", None)
            if callable(soft_delete):
                instance._action_user = request.user
                instance.soft_delete(user=request.user)

            ct = ContentType.objects.get_for_model(instance.__class__)
            ModerationRequest.objects.create(
                requested_by=request.user,
                content_type=ct,
                object_id=str(getattr(instance, "unique_id", instance.pk)),
                action_type="delete",
            )

            SystemActivityLog.log_action(
                request.user,
                instance.__class__.__name__,
                str(getattr(instance, "unique_id", instance.pk)),
                "Delete Pending Approval",
            )

        return Response(
            {"message": "درخواست حذف برای تأیید سوپرادمین ثبت شد."},
            status=status.HTTP_202_ACCEPTED,
        )