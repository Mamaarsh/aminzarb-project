from rest_framework import viewsets, permissions, parsers, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType

from .models import File
from .serializers import FileSerializer
from apps.core.models import SystemActivityLog, ModerationRequest


class IsAdminLevel(permissions.BasePermission):
    """اجازه فقط برای سوپرادمین یا مدیران سطح بالا"""
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        user_type = getattr(request.user, "user_type", "").lower()
        return user_type in ["admin", "project_manager", "department_manager", "super_admin"]


class FileViewSet(viewsets.ModelViewSet):
    """
    مدیریت فایل‌ها با سیستم لاگ و Moderation
    - آپلود: مدیران مجاز
    - حذف: نیازمند تأیید سوپرادمین
    """

    queryset = File.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = FileSerializer
    parser_classes = [parsers.MultiPartParser, parsers.FormParser]
    permission_classes = [IsAdminLevel]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ===================================================
    # CREATE
    # ===================================================
    def perform_create(self, serializer):
        uploaded_file = self.request.FILES.get("path")
        if not uploaded_file:
            raise ValueError("No file uploaded")

        file = serializer.save(
            user=self.request.user,
            fieldname=getattr(uploaded_file, "field_name", "file"),
            originalname=uploaded_file.name,
            mimetype=uploaded_file.content_type,
            size=uploaded_file.size,
            category=self.request.data.get("category", "other"),
        )
        file._action_user = self.request.user
        file.save(update_fields=[])

        SystemActivityLog.log_action(
            self.request.user,
            "File",
            str(file.unique_id),
            "Create"
        )

    # ===================================================
    # DELETE (با سیستم Moderation)
    # ===================================================
    def destroy(self, request, *args, **kwargs):
        file = self.get_object()
        file_title = file.originalname or f"File-{file.unique_id}"

        if getattr(request.user, "user_type", "") == "super_admin":
            file.delete()
            SystemActivityLog.log_action(
                request.user,
                "File",
                str(file.unique_id),
                f"Delete Permanently ({file_title})"
            )
            return Response(
                {"message": f"File '{file_title}' permanently deleted."},
                status=status.HTTP_204_NO_CONTENT,
            )

        file.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(File),
            object_id=str(file.unique_id),
            action_type="delete",
            payload={"title": file_title},  
        )

        SystemActivityLog.log_action(
            request.user,
            "File",
            str(file.unique_id),
            f"Delete Pending Approval ({file_title})"
        )

        return Response(
            {"message": f"درخواست حذف فایل «{file_title}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ===================================================
    # FILES BY CATEGORY
    # ===================================================
    @action(detail=False, methods=["get"], url_path=r"category/(?P<cat>\w+)")
    def by_category(self, request, cat=None):
        files = File.objects.filter(category=cat, is_deleted=False)
        serializer = self.get_serializer(files, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # ARCHIVED FILES
    # ===================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_files(self, request):
        """فایل‌های حذف‌شده (فقط برای سوپرادمین)"""
        if getattr(request.user, "user_type", "") != "super_admin":
            return Response({"detail": "Access denied. SuperAdmin only."}, status=status.HTTP_403_FORBIDDEN)

        archived = File.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # APPROVE DELETE (Permanent)
    # ===================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        """تأیید حذف نهایی توسط سوپرادمین"""
        if getattr(request.user, "user_type", "") != "super_admin":
            return Response({"detail": "Only SuperAdmin can permanently delete."}, status=status.HTTP_403_FORBIDDEN)

        file = self.get_object()
        if not file.is_deleted:
            return Response({"detail": "This file is not archived."}, status=status.HTTP_400_BAD_REQUEST)

        file_title = file.originalname or f"File-{file.unique_id}"
        file.delete()

        SystemActivityLog.log_action(
            request.user,
            "File",
            str(file.unique_id),
            f"Delete Approved ({file_title})"
        )

        return Response(
            {"message": f"File '{file_title}' permanently deleted."},
            status=status.HTTP_204_NO_CONTENT,
        )