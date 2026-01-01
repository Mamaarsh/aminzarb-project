# apps/core/views.py
from django.utils import timezone
from django.contrib.contenttypes.models import ContentType
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import ModerationRequest, SystemActivityLog
from .serializers import ModerationRequestSerializer, SystemActivityLogSerializer


# ============================================================
# Permission: فقط برای سوپرادمین‌ها
# ============================================================
class IsSuperAdmin(permissions.BasePermission):
    """اجازه فقط برای سوپرادمین‌ها"""
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and (user.is_superuser or getattr(user, "user_type", "") == "super_admin")
        )


# ============================================================
# ModerationRequest ViewSet
# ============================================================
class ModerationRequestViewSet(viewsets.ReadOnlyModelViewSet):
    """
    مدیریت درخواست‌های Moderation (تأیید، رد، مشاهده)
    مسیرها:
      - GET /api/moderation/ → لیست درخواست‌های pending
      - POST /api/moderation/{id}/approve/ → تأیید درخواست
      - POST /api/moderation/{id}/reject/ → رد درخواست
    """

    queryset = ModerationRequest.objects.select_related("requested_by", "reviewed_by", "content_type")
    serializer_class = ModerationRequestSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        qs = super().get_queryset().order_by("-created_at")
        status_filter = self.request.query_params.get("status")
        if status_filter:
            qs = qs.filter(status=status_filter)
        else:
            qs = qs.filter(status="pending")
        return qs

    def _get_target_object(self, mr: ModerationRequest):
        model = mr.content_type.model_class()
        if not model:
            return None
        try:
            return model.objects.filter(unique_id=mr.object_id).first() or model.objects.filter(pk=mr.object_id).first()
        except Exception:
            return None

    # -------------------------
    # Approve
    # -------------------------
    @action(detail=True, methods=["post"])
    def approve(self, request, pk=None):
        mr = self.get_object()

        if mr.status != "pending":
            return Response({"detail": "این درخواست قبلاً بررسی شده است."}, status=status.HTTP_400_BAD_REQUEST)

        target = self._get_target_object(mr)
        model_name = mr.content_type.model_class().__name__ if mr.content_type else "Unknown"

        mr.status = "approved"
        mr.reviewed_by = request.user
        mr.reviewed_at = timezone.now()
        mr.review_note = request.data.get("note", "")
        mr.save(update_fields=["status", "reviewed_by", "reviewed_at", "review_note"])

        if target:
            target._bypass_moderation = True
            if mr.action_type == "update" and mr.payload:
                for k, v in mr.payload.items():
                    setattr(target, k, v)
                target.save()
            elif mr.action_type == "delete":
                if hasattr(target, "soft_delete"):
                    target.soft_delete(user=request.user)
                else:
                    target.delete()

        SystemActivityLog.log_action(
            request.user,
            model_name,
            mr.object_id,
            "Moderation Approved",
            diff=mr.diff or {"action": mr.action_type},
        )

        return Response(
            {"message": f"درخواست {mr.id} برای {model_name} تأیید و اعمال شد."},
            status=status.HTTP_200_OK,
        )

    # -------------------------
    # Reject
    # -------------------------
    @action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        mr = self.get_object()

        if mr.status != "pending":
            return Response({"detail": "این درخواست قبلاً بررسی شده است."}, status=status.HTTP_400_BAD_REQUEST)

        target = self._get_target_object(mr)
        model_name = mr.content_type.model_class().__name__ if mr.content_type else "Unknown"

        mr.status = "rejected"
        mr.reviewed_by = request.user
        mr.reviewed_at = timezone.now()
        mr.review_note = request.data.get("note", "")
        mr.save(update_fields=["status", "reviewed_by", "reviewed_at", "review_note"])

        if mr.action_type == "delete" and target and getattr(target, "is_deleted", False):
            if hasattr(target, "restore") and callable(target.restore):
                target._bypass_moderation = True
                target.restore(user=request.user)
            else:
                target.is_deleted = False
                target.is_active = True
                target.save(update_fields=["is_deleted", "is_active", "updated_at"])

        SystemActivityLog.log_action(
            request.user,
            model_name,
            mr.object_id,
            "Moderation Rejected",
            diff=mr.diff or {"action": mr.action_type},
        )

        return Response(
            {"message": f"درخواست {mr.id} برای {model_name} رد شد و در صورت نیاز بازگردانی انجام شد."},
            status=status.HTTP_200_OK,
        )


# ============================================================
# SystemActivityLog ViewSet
# ============================================================
class SystemActivityLogViewSet(viewsets.ReadOnlyModelViewSet):
    """
    مشاهده لاگ‌های سیستمی برای همه اپ‌ها (فقط برای ادمین)
    مسیر:
      - GET /api/logs/ → لیست تمام لاگ‌ها
      - GET /api/logs/?model=Company → فیلتر مدل خاص
      - GET /api/logs/?action=Delete → فیلتر بر اساس نوع اکشن
    """

    queryset = SystemActivityLog.objects.select_related("user", "content_type").order_by("-timestamp")
    serializer_class = SystemActivityLogSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        qs = super().get_queryset()
        model_q = self.request.query_params.get("model")
        action_q = self.request.query_params.get("action")
        user_q = self.request.query_params.get("user")

        if model_q:
            qs = qs.filter(model_name__icontains=model_q)
        if action_q:
            qs = qs.filter(action_type__icontains=action_q)
        if user_q:
            qs = qs.filter(user__email__icontains=user_q)

        return qs