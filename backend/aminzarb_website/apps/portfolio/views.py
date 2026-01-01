from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType

from .models import Portfolio, PortfolioImage
from .serializers import PortfolioSerializer, PortfolioImageSerializer
from apps.core.permissions import IsAdminUserTypeOrReadOnly
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import ModerationRequest, SystemActivityLog


class PortfolioViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    Portfolio Management (UUID-based, with Moderation + Logging)
    - ایجاد / ویرایش / حذف با سیستم تأیید مدیران
    - آپلود چندعکسی (images_uploads)
    - حذف نرم برای کاربران عادی
    - حذف دائم برای SuperAdmin
    """

    queryset = Portfolio.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = PortfolioSerializer
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # -----------------------------
    # Filtering
    # -----------------------------
    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and (
            user.is_staff
            or user.is_superuser
            or getattr(user, "user_type", None) in ["admin", "super_admin"]
        ):
            return Portfolio.objects.filter(is_deleted=False).order_by("-created_at")
        return Portfolio.objects.filter(is_active=True, is_deleted=False).order_by("-created_at")

    # -----------------------------
    # Create
    # -----------------------------
    def perform_create(self, serializer):
        instance = serializer.save()
        instance._action_user = self.request.user
        instance.save(update_fields=[])
        SystemActivityLog.log_action(
            self.request.user,
            "Portfolio",
            str(instance.unique_id),
            "Create",
        )

    # -----------------------------
    # Update (Moderation system)
    # -----------------------------
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)
        old_data = PortfolioSerializer(instance).data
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
            return Response(
                {"message": "No changes detected."},
                status=status.HTTP_200_OK,
            )

        # اگر سوپرادمین بود → تغییر مستقیم
        if self._user_is_super(request.user):
            updated = serializer.save()
            updated._action_user = request.user
            updated.save(update_fields=[])
            SystemActivityLog.log_action(
                request.user,
                "Portfolio",
                str(updated.unique_id),
                "Update",
                diff=diff,
            )
            return Response(
                {"message": "Portfolio updated successfully."},
                status=status.HTTP_200_OK,
            )

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Portfolio),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )
        SystemActivityLog.log_action(
            request.user,
            "Portfolio",
            str(instance.unique_id),
            "Update Pending Approval",
            diff=diff,
        )
        return Response(
            {"message": "Update request submitted for moderation.", "diff": diff},
            status=status.HTTP_202_ACCEPTED,
        )

        # -----------------------------
    # Destroy (Soft Delete + Moderation)
    # -----------------------------
    def destroy(self, request, *args, **kwargs):
        portfolio = self.get_object()
        title = getattr(portfolio, "title", None) or f"Portfolio-{portfolio.unique_id}"

        if self._user_is_super(request.user):
            portfolio._action_user = request.user
            portfolio.delete()
            SystemActivityLog.log_action(
                request.user,
                "Portfolio",
                str(portfolio.unique_id),
                f"Delete ({title})",
            )
            return Response(
                {"message": f"Portfolio '{title}' permanently deleted."},
                status=status.HTTP_204_NO_CONTENT,
            )

        portfolio._action_user = request.user
        portfolio.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Portfolio),
            object_id=str(portfolio.unique_id),
            action_type="delete",
            payload={"title": title}, 
        )

        SystemActivityLog.log_action(
            request.user,
            "Portfolio",
            str(portfolio.unique_id),
            f"Delete Pending Approval ({title})",
        )

        return Response(
            {"message": f"درخواست حذف پورتفولیو «{title}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # -----------------------------
    # Add Image to existing Portfolio
    # -----------------------------
    @action(detail=True, methods=["post"], url_path="add-image")
    def add_image(self, request, unique_id=None):
        instance = self.get_object()
        image = request.FILES.get("image")
        if not image:
            return Response(
                {"detail": "No image uploaded."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        new_image = PortfolioImage.objects.create(portfolio=instance, image=image)
        SystemActivityLog.log_action(
            request.user,
            "PortfolioImage",
            str(instance.unique_id),
            "Add Image",
        )
        return Response(
            {"message": "Image added successfully.", "image_id": new_image.id},
            status=status.HTTP_201_CREATED,
        )

    # -----------------------------
    # Featured Portfolios
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="featured")
    def featured_portfolios(self, request):
        featured = Portfolio.objects.filter(
            is_featured=True, is_active=True, is_deleted=False
        ).order_by("-created_at")
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Archived Portfolios
    # -----------------------------
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_portfolios(self, request):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "Access denied. SuperAdmin only."},
                status=status.HTTP_403_FORBIDDEN,
            )
        archived = Portfolio.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # -----------------------------
    # Approve Delete (Permanent)
    # -----------------------------
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "Only SuperAdmin can permanently delete."},
                status=status.HTTP_403_FORBIDDEN,
            )

        instance = self.get_object()
        if not instance.is_deleted:
            return Response(
                {"detail": "This portfolio is not archived."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        instance._action_user = request.user
        instance.delete()
        SystemActivityLog.log_action(
            request.user,
            "Portfolio",
            str(instance.unique_id),
            "Delete Approved",
        )
        return Response(
            {"message": "Portfolio permanently deleted."},
            status=status.HTTP_204_NO_CONTENT,
        )