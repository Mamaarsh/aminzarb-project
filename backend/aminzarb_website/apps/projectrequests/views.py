from django.contrib.auth import get_user_model
from django.contrib.contenttypes.models import ContentType
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import ProjectRequest, ProjectRequestLog
from .serializers import ProjectRequestSerializer, ProjectRequestLogSerializer
from apps.core.models import ModerationRequest, SystemActivityLog
from apps.core.mixins import AuditMixin, ModerationGuardMixin

User = get_user_model()


class ProjectRequestViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    سیستم درخواست پروژه با جریان چندمرحله‌ای + Moderation + Logging
    """

    queryset = ProjectRequest.objects.select_related(
        "user", "service", "department", "project_manager"
    ).filter(is_deleted=False).order_by("-requested_at")
    serializer_class = ProjectRequestSerializer
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    def get_queryset(self):
        user = self.request.user
        role = getattr(user, "user_type", "")
        if not user.is_authenticated:
            return ProjectRequest.objects.none()
        if user.is_superuser or role == "super_admin":
            return self.queryset
        elif role == "department_manager":
            return self.queryset.filter(status="approved_pm")
        elif role == "project_manager":
            return self.queryset.filter(project_manager=user)
        return self.queryset.filter(user=user)

    # ----------------------------- Create -----------------------------
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        project = serializer.save(user=request.user)
        project._action_user = request.user
        project.save(update_fields=[])
        SystemActivityLog.log_action(request.user, "ProjectRequest", str(project.unique_id), "Create")
        return Response({"message": "درخواست پروژه ثبت شد.", "data": serializer.data},
                        status=status.HTTP_201_CREATED)

    # ----------------------------- Update (Moderation) -----------------------------
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)
        old_data = ProjectRequestSerializer(instance).data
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
            return Response({"message": "تغییری وجود ندارد."}, status=status.HTTP_200_OK)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(ProjectRequest),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )
        SystemActivityLog.log_action(request.user, "ProjectRequest", str(instance.unique_id),
                                     "Update Pending Approval", diff=diff)
        return Response({"message": "درخواست ویرایش ارسال شد.", "diff": diff},
                        status=status.HTTP_202_ACCEPTED)

    # ----------------------------- Destroy (Moderation) -----------------------------
    def destroy(self, request, *args, **kwargs):
        project = self.get_object()

        title = getattr(project, "title", None) or getattr(project, "service", None)
        user_name = getattr(project.user, "full_name", None) or getattr(project.user, "email", None)
        display_title = f"{title or 'Project'} by {user_name or 'Unknown User'}"

        if self._user_is_super(request.user):
            project._action_user = request.user
            project.delete()
            SystemActivityLog.log_action(
                request.user,
                "ProjectRequest",
                str(project.unique_id),
                f"Delete ({display_title})"
            )
            return Response(
                {"message": f"پروژه '{display_title}' به‌صورت دائم حذف شد."},
                status=status.HTTP_204_NO_CONTENT,
            )

        project._action_user = request.user
        project.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(ProjectRequest),
            object_id=str(project.unique_id),
            action_type="delete",
            payload={"title": display_title}, 
        )

        SystemActivityLog.log_action(
            request.user,
            "ProjectRequest",
            str(project.unique_id),
            f"Delete Pending Approval ({display_title})",
        )

        return Response(
            {"message": f"درخواست حذف پروژه «{display_title}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ----------------------------- Transition Actions -----------------------------
    def _transition(self, request, project: ProjectRequest, to_status: str, note: str = None):
        if not project.can_transition(request.user, to_status):
            return Response({"detail": "دسترسی غیرمجاز."}, status=status.HTTP_403_FORBIDDEN)
        from_status = project.status
        project.previous_status = from_status
        project.status = to_status
        project.save(update_fields=["status", "previous_status", "updated_at"])
        ProjectRequestLog.objects.create(project=project, by_user=request.user,
                                         from_status=from_status, to_status=to_status, note=note)
        SystemActivityLog.log_action(request.user, "ProjectRequest", str(project.unique_id), f"Status → {to_status}")
        return Response({"message": f"وضعیت تغییر یافت به {to_status}"}, status=status.HTTP_200_OK)

    @action(detail=True, methods=["post"], url_path="approve-pm")
    def approve_pm(self, request, unique_id=None):
        return self._transition(request, self.get_object(), "approved_pm", "تأیید مدیر پروژه")

    @action(detail=True, methods=["post"], url_path="approve-department")
    def approve_department(self, request, unique_id=None):
        project = self.get_object()
        if project.status != "approved_pm":
            return Response({"detail": "ابتدا مدیر پروژه باید تأیید کند."}, status=status.HTTP_400_BAD_REQUEST)
        return self._transition(request, project, "approved_department", "تأیید مدیر بخش خدمات")

    @action(detail=True, methods=["post"], url_path="reject")
    def reject(self, request, unique_id=None):
        project = self.get_object()
        reason = request.data.get("reason", "بدون توضیح")
        rollback = project.previous_status or "pending_review"
        project.status, project.rejection_reason = rollback, reason
        project.save(update_fields=["status", "rejection_reason", "updated_at"])
        ProjectRequestLog.objects.create(project=project, by_user=request.user,
                                         from_status="rejected", to_status=rollback, note=f"رد شد: {reason}")
        SystemActivityLog.log_action(request.user, "ProjectRequest", str(project.unique_id), "Rejected",
                                     diff={"reason": reason})
        return Response({"message": "پروژه رد شد."}, status=status.HTTP_200_OK)

    # ----------------------------- History -----------------------------
    @action(detail=True, methods=["get"], url_path="history")
    def history(self, request, unique_id=None):
        logs = self.get_object().logs.all()
        serializer = ProjectRequestLogSerializer(logs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)