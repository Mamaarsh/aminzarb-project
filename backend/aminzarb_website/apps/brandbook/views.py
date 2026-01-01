from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType
from apps.core.models import ModerationRequest, SystemActivityLog
from apps.core.mixins import AuditMixin
from apps.core.permissions import IsAdminUserTypeOrReadOnly
from .models import (
    BrandBookSection, BrandBookItem,
    UIUXItem, WebDesignItem, WritingItem, VisualIdentityItem,
    BrandBookUpdate
)
from .serializers import (
    BrandBookSectionSerializer, BrandBookItemSerializer,
    UIUXItemSerializer, WebDesignItemSerializer,
    WritingItemSerializer, VisualIdentityItemSerializer,
    BrandBookUpdateSerializer
)


# ============================================================
# پایه تمام ViewSets برندبوک (با Moderation + Logging)
# ============================================================
class BrandBookBaseViewSet(AuditMixin, viewsets.ModelViewSet):
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # -----------------------------
    # CREATE
    # -----------------------------
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        obj = serializer.save()
        obj._action_user = request.user
        obj.save()
        SystemActivityLog.log_action(
            request.user,
            self.queryset.model.__name__,
            str(obj.unique_id),
            "Create",
        )
        return Response(
            {"message": "آیتم با موفقیت ایجاد شد.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )

    # -----------------------------
    # UPDATE (با ایجاد Moderation Request)
    # -----------------------------
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)
        old_data = self.get_serializer(instance).data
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
            content_type=ContentType.objects.get_for_model(self.queryset.model),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )

        SystemActivityLog.log_action(
            request.user,
            self.queryset.model.__name__,
            str(instance.unique_id),
            "Update Pending Approval",
            diff=diff,
        )
        return Response(
            {"message": "درخواست ویرایش برای تأیید ارسال شد.", "diff": diff},
            status=status.HTTP_202_ACCEPTED,
        )

    # -----------------------------
    # DELETE (ارسال درخواست Moderation با عنوان آیتم)
    # -----------------------------
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        title = getattr(instance, "title", None) or \
                getattr(instance, "name", None) or \
                getattr(instance, "project_name", None) or \
                str(instance)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(self.queryset.model),
            object_id=str(instance.unique_id),
            action_type="delete",
            payload={"title": title}, 
        )

        SystemActivityLog.log_action(
            request.user,
            self.queryset.model.__name__,
            str(instance.unique_id),
            f"Delete Pending Approval ({title})",
        )

        return Response(
            {"message": f"درخواست حذف «{title}» برای تأیید ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )


# ============================================================
# بخش‌های مختلف برندبوک
# ============================================================
class BrandBookSectionViewSet(BrandBookBaseViewSet):
    queryset = BrandBookSection.objects.all().order_by("order")
    serializer_class = BrandBookSectionSerializer


class BrandBookItemViewSet(BrandBookBaseViewSet):
    queryset = BrandBookItem.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = BrandBookItemSerializer


class UIUXItemViewSet(BrandBookBaseViewSet):
    queryset = UIUXItem.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = UIUXItemSerializer

    @action(detail=True, methods=["post"])
    def add_update(self, request, pk=None):
        obj = self.get_object()
        note = request.data.get("note", "")
        BrandBookUpdate.objects.create(
            content_type=ContentType.objects.get_for_model(UIUXItem),
            object_id=str(obj.unique_id),
            note=note,
        )
        SystemActivityLog.log_action(
            request.user, "UIUXItem", str(obj.unique_id), "Add Update", diff={"note": note}
        )
        return Response({"message": "یادداشت ثبت شد."})


class WebDesignItemViewSet(BrandBookBaseViewSet):
    queryset = WebDesignItem.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = WebDesignItemSerializer

    @action(detail=True, methods=["post"])
    def add_update(self, request, pk=None):
        obj = self.get_object()
        note = request.data.get("note", "")
        BrandBookUpdate.objects.create(
            content_type=ContentType.objects.get_for_model(WebDesignItem),
            object_id=str(obj.unique_id),
            note=note,
        )
        SystemActivityLog.log_action(
            request.user, "WebDesignItem", str(obj.unique_id), "Add Update", diff={"note": note}
        )
        return Response({"message": "یادداشت ثبت شد."})


class WritingItemViewSet(BrandBookBaseViewSet):
    queryset = WritingItem.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = WritingItemSerializer


class VisualIdentityItemViewSet(BrandBookBaseViewSet):
    queryset = VisualIdentityItem.objects.filter(is_active=True).order_by("-created_at")
    serializer_class = VisualIdentityItemSerializer


# ============================================================
# تاریخچه تغییرات برندبوک
# ============================================================
class BrandBookUpdateViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BrandBookUpdateSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return BrandBookUpdate.objects.select_related("content_type").order_by("-created_at")