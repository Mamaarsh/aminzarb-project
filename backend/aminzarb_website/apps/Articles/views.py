from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from django.contrib.contenttypes.models import ContentType

from .models import Article
from .serializers import ArticleSerializer
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import ModerationRequest, SystemActivityLog


class ArticleViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    مدیریت مقاله‌ها با سیستم لاگ و تأیید مدیریتی (Moderation)
    """

    queryset = Article.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = ArticleSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ===================================================
    # CREATE
    # ===================================================
    def perform_create(self, serializer):
        instance = serializer.save(author=self.request.user)
        instance._action_user = self.request.user
        instance.save()

        SystemActivityLog.log_action(
            self.request.user,
            "Article",
            str(instance.unique_id),
            "Create"
        )
        return instance

    # ===================================================
    # UPDATE (کاربران معمولی → Moderation)
    # ===================================================
    def update(self, request, *args, **kwargs):
        instance = self.get_object()

        if self._user_is_super(request.user):
            updated = super().update(request, *args, **kwargs)
            SystemActivityLog.log_action(
                request.user,
                "Article",
                str(instance.unique_id),
                "Update",
            )
            return updated

        partial = kwargs.pop("partial", False)
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        proposed = serializer.validated_data

        diff = self._build_diff(instance, proposed)
        if not diff:
            return Response(
                {"message": "هیچ تغییری شناسایی نشد."},
                status=status.HTTP_200_OK
            )

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Article),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=proposed,
            diff=diff,
        )

        SystemActivityLog.log_action(
            request.user,
            "Article",
            str(instance.unique_id),
            "Update Pending Approval",
            diff=diff,
        )

        return Response(
            {"message": "درخواست ویرایش برای تأیید سوپرادمین ثبت شد.", "diff": diff},
            status=status.HTTP_202_ACCEPTED,
        )

    # ===================================================
    # DELETE (با سیستم Moderation)
    # ===================================================
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        if self._user_is_super(request.user):
            title = instance.title or "-"
            instance.delete()
            SystemActivityLog.log_action(
                request.user,
                "Article",
                str(instance.unique_id),
                f"Delete ({title})"
            )
            return Response(
                {"message": f"مقاله «{title}» با موفقیت حذف شد."},
                status=status.HTTP_204_NO_CONTENT
            )

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Article),
            object_id=str(instance.unique_id),
            action_type="delete",
            payload={"title": instance.title or "-"}, 
        )

        SystemActivityLog.log_action(
            request.user,
            "Article",
            str(instance.unique_id),
            f"Delete Pending Approval ({instance.title or '-'})"
        )

        return Response(
            {"message": f"درخواست حذف مقاله «{instance.title or '-'}» برای تأیید سوپرادمین ثبت شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ===================================================
    # FEATURED ARTICLES
    # ===================================================
    @action(detail=False, methods=["get"], url_path="featured")
    def featured_articles(self, request):
        queryset = Article.objects.filter(
            is_featured=True, is_active=True, is_deleted=False
        )
        if not request.user.is_authenticated:
            queryset = queryset.filter(vip=False)
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # READ COUNT
    # ===================================================
    @action(detail=True, methods=["post"], url_path="increment-reads")
    def increment_reads(self, request, unique_id=None):
        article = self.get_object()
        if article.vip and not request.user.is_authenticated:
            return Response(
                {"detail": "برای مشاهده این مقاله باید وارد شوید."},
                status=status.HTTP_403_FORBIDDEN,
            )

        old_count = article.read_count
        article.read_count += 1
        article.save(update_fields=["read_count"])

        SystemActivityLog.log_action(
            request.user,
            "Article",
            str(article.unique_id),
            "Update",
            diff={"read_count": {"old": old_count, "new": article.read_count}},
        )

        return Response({"read_count": article.read_count}, status=status.HTTP_200_OK)

    # ===================================================
    # ARCHIVED ARTICLES
    # ===================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_articles(self, request):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "دسترسی فقط برای سوپرادمین مجاز است."},
                status=status.HTTP_403_FORBIDDEN,
            )

        archived = Article.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ===================================================
    # APPROVE DELETE
    # ===================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "فقط سوپرادمین می‌تواند حذف نهایی انجام دهد."},
                status=status.HTTP_403_FORBIDDEN,
            )

        instance = self.get_object()
        if not instance.is_deleted:
            return Response(
                {"detail": "این مقاله هنوز در حالت آرشیو نیست."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        title = instance.title or "-"
        instance.delete()
        SystemActivityLog.log_action(
            request.user,
            "Article",
            str(instance.unique_id),
            f"Delete Approved ({title})"
        )
        return Response({"message": f"مقاله «{title}» به‌صورت دائم حذف شد."}, status=status.HTTP_204_NO_CONTENT)