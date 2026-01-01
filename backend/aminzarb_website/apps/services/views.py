from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType
from django.shortcuts import get_object_or_404

from .models import Service
from .serializers import ServiceSerializer
from apps.core.permissions import IsAdminUserTypeOrReadOnly
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import ModerationRequest, SystemActivityLog


class ServiceViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    مدیریت خدمات (Service) با سیستم Moderation + Logging + UUID-based
    """

    queryset = Service.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = ServiceSerializer
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # -----------------------------
    # Queryset Filtering
    # -----------------------------
    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and (
            user.is_staff or user.is_superuser or getattr(user, "user_type", None) in ["admin", "super_admin"]
        ):
            return Service.objects.filter(is_deleted=False).order_by("-created_at")
        return Service.objects.filter(is_active=True, is_deleted=False).order_by("-created_at")

    # -----------------------------
    # Create
    # -----------------------------
    def perform_create(self, serializer):
        instance = serializer.save()
        instance._action_user = self.request.user
        instance.save(update_fields=[])
        SystemActivityLog.log_action(self.request.user, "Service", str(instance.unique_id), "Create")

    # -----------------------------
    # Update (with Moderation)
    # -----------------------------
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)
        old_data = ServiceSerializer(instance).data
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        new_data = serializer.validated_data

        diff, payload = {}, {}
        for field, new_val in new_data.items():
            old_val = old_data.get(field)
            if str(old_val) != str(new_val):
                diff[field] = {"old": str(old_val), "new": str(new_val)}
                payload[field] = new_val

        if not diff:
            return Response({"message": "تغییری شناسایی نشد."}, status=status.HTTP_200_OK)

        if self._user_is_super(request.user):
            updated = serializer.save()
            updated._action_user = request.user
            updated.save(update_fields=[])
            SystemActivityLog.log_action(request.user, "Service", str(updated.unique_id), "Update", diff=diff)
            return Response({"message": "خدمت با موفقیت ویرایش شد."}, status=status.HTTP_200_OK)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Service),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )
        SystemActivityLog.log_action(request.user, "Service", str(instance.unique_id), "Update Pending Approval", diff=diff)
        return Response({"message": "درخواست ویرایش برای تأیید ارسال شد.", "diff": diff},
                        status=status.HTTP_202_ACCEPTED)

        # -----------------------------
    # Destroy (Soft Delete + Moderation)
    # -----------------------------
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        title = getattr(instance, "name", None) or f"Service-{instance.unique_id}"

        if self._user_is_super(request.user):
            instance._action_user = request.user
            instance.delete()
            SystemActivityLog.log_action(
                request.user,
                "Service",
                str(instance.unique_id),
                f"Delete Approved ({title})",
            )
            return Response(
                {"message": f"خدمت «{title}» به‌صورت دائم حذف شد."},
                status=status.HTTP_204_NO_CONTENT,
            )

        instance._action_user = request.user
        instance.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Service),
            object_id=str(instance.unique_id),
            action_type="delete",
            payload={"title": title}, 
        )

        SystemActivityLog.log_action(
            request.user,
            "Service",
            str(instance.unique_id),
            f"Delete Pending Approval ({title})",
        )

        return Response(
            {"message": f"درخواست حذف خدمت «{title}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # -----------------------------
    # Featured Services
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="featured")
    def featured_services(self, request):
        featured = Service.objects.filter(is_featured=True, is_active=True, is_deleted=False).order_by("-created_at")
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Active Services
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="active")
    def active_services(self, request):
        services = Service.objects.filter(is_active=True, is_deleted=False).order_by("-created_at")
        serializer = self.get_serializer(services, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Archived Services (SuperAdmin only)
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_services(self, request):
        if not self._user_is_super(request.user):
            return Response({"detail": "فقط سوپرادمین می‌تواند مشاهده کند."}, status=status.HTTP_403_FORBIDDEN)
        archived = Service.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Approve Permanent Delete
    # -----------------------------
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response({"detail": "فقط سوپرادمین می‌تواند حذف نهایی کند."},
                            status=status.HTTP_403_FORBIDDEN)
        instance = self.get_object()
        if not instance.is_deleted:
            return Response({"detail": "این خدمت هنوز آرشیو نشده است."}, status=status.HTTP_400_BAD_REQUEST)
        instance.delete()
        SystemActivityLog.log_action(request.user, "Service", str(instance.unique_id), "Delete Approved")
        return Response({"message": "خدمت به‌صورت دائم حذف شد."}, status=status.HTTP_204_NO_CONTENT)

    # -----------------------------
    # Full Detail (single service)
    # -----------------------------
    @action(detail=True, methods=["get"], url_path="full-detail")
    def full_detail(self, request, unique_id=None):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response(serializer.data, status=status.HTTP_200_OK)