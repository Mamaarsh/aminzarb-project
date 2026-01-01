from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType

from .models import CompanyDepartment
from .serializers import CompanyDepartmentSerializer
from .permissions import IsAdminUserTypeOrReadOnly
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import ModerationRequest, SystemActivityLog


class CompanyDepartmentViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    Company Department Management (with Moderation & Logging):
    - Users → submit update/delete for moderation
    - SuperAdmin → approve instantly or permanently delete
    """

    queryset = CompanyDepartment.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = CompanyDepartmentSerializer
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ===================================================
    # FILTERING
    # ===================================================
    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and (
            user.is_staff or user.is_superuser or getattr(user, "user_type", None) in ["admin", "super_admin"]
        ):
            return CompanyDepartment.objects.filter(is_deleted=False)
        return CompanyDepartment.objects.filter(is_active=True, is_deleted=False)

    # ===================================================
    # CREATE
    # ===================================================
    def perform_create(self, serializer):
        department = serializer.save()
        department._action_user = self.request.user
        department.save()

        SystemActivityLog.log_action(
            self.request.user,
            "CompanyDepartment",
            str(department.unique_id),
            "Create",
        )

    # ===================================================
    # UPDATE (Moderation)
    # ===================================================
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)
        old_data = CompanyDepartmentSerializer(instance).data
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
            return Response({"message": "No changes detected."}, status=status.HTTP_200_OK)

        if self._user_is_super(request.user):
            updated = serializer.save()
            updated._action_user = request.user
            updated.save()
            SystemActivityLog.log_action(
                request.user,
                "CompanyDepartment",
                str(updated.unique_id),
                "Update",
                diff=diff,
            )
            return Response({"message": "Department updated successfully."}, status=status.HTTP_200_OK)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(CompanyDepartment),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )

        SystemActivityLog.log_action(
            request.user,
            "CompanyDepartment",
            str(instance.unique_id),
            "Update Pending Approval",
            diff=diff,
        )

        return Response(
            {"message": "Update request submitted for moderation.", "diff": diff},
            status=status.HTTP_202_ACCEPTED,
        )

    # ===================================================
    # DELETE (Moderation)
    # ===================================================
    def destroy(self, request, *args, **kwargs):
        department = self.get_object()
        dept_name = (
            getattr(department, "name_fa", None)
            or getattr(department, "name_en", None)
            or str(department)
        )

        if self._user_is_super(request.user):
            department._action_user = request.user
            department.delete()
            SystemActivityLog.log_action(
                request.user,
                "CompanyDepartment",
                str(department.unique_id),
                f"Delete ({dept_name})",
                diff={"is_deleted": {"old": False, "new": True}},
            )
            return Response(
                {"message": f"Department '{dept_name}' deleted successfully."},
                status=status.HTTP_204_NO_CONTENT,
            )

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(CompanyDepartment),
            object_id=str(department.unique_id),
            action_type="delete",
            payload={"title": dept_name},  
        )

        SystemActivityLog.log_action(
            request.user,
            "CompanyDepartment",
            str(department.unique_id),
            f"Delete Pending Approval ({dept_name})",
        )

        return Response(
            {"message": f"درخواست حذف دپارتمان «{dept_name}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ===================================================
    # FEATURED
    # ===================================================
    @action(detail=False, methods=["get"], url_path="featured")
    def featured_departments(self, request):
        featured = CompanyDepartment.objects.filter(is_featured=True, is_active=True, is_deleted=False)
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # ARCHIVED
    # ===================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_departments(self, request):
        if not self._user_is_super(request.user):
            return Response({"detail": "Access denied. SuperAdmin only."}, status=status.HTTP_403_FORBIDDEN)

        archived = CompanyDepartment.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # APPROVE DELETE (Permanent)
    # ===================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response({"detail": "Only SuperAdmin can permanently delete."}, status=status.HTTP_403_FORBIDDEN)

        department = self.get_object()
        if not department.is_deleted:
            return Response({"detail": "This department is not archived."}, status=status.HTTP_400_BAD_REQUEST)

        dept_name = (
            getattr(department, "name_fa", None)
            or getattr(department, "name_en", None)
            or str(department)
        )

        department._action_user = request.user
        department.delete()

        SystemActivityLog.log_action(
            request.user,
            "CompanyDepartment",
            str(department.unique_id),
            f"Delete Approved ({dept_name})",
        )
        return Response(
            {"message": f"Department '{dept_name}' permanently deleted."},
            status=status.HTTP_204_NO_CONTENT,
        )