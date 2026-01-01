from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from django.contrib.contenttypes.models import ContentType

from .models import Ad
from .serializers import AdSerializer
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import ModerationRequest, SystemActivityLog


class AdViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    سیستم مدیریت تبلیغات (Ads) هماهنگ با Moderation و Logging.
    - کاربران عادی: درخواست حذف/ویرایش ایجاد می‌کنند.
    - سوپرادمین‌ها: تغییرات را مستقیماً اعمال می‌کنند.
    """

    queryset = Ad.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = AdSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ============================================================
    # CREATE
    # ============================================================
    def perform_create(self, serializer):
        ad = serializer.save()
        ad._action_user = self.request.user
        ad.save()

        SystemActivityLog.log_action(
            user=self.request.user,
            model_name="Ad",
            object_id=str(ad.unique_id),
            action_type="Create",
        )
        return ad

    # ============================================================
    # UPDATE (Moderation برای کاربران عادی)
    # ============================================================
    def update(self, request, *args, **kwargs):
        ad = self.get_object()
        partial = kwargs.pop("partial", False)
        serializer = self.get_serializer(ad, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        new_data = serializer.validated_data
        diff = self._build_diff(ad, new_data)

        if self._user_is_super(request.user):
            updated = serializer.save()
            updated._action_user = request.user
            updated.save()

            SystemActivityLog.log_action(
                user=request.user,
                model_name="Ad",
                object_id=str(updated.unique_id),
                action_type="Update",
                diff=diff,
            )
            return Response(
                {"message": "تغییرات با موفقیت اعمال شد.", "data": serializer.data},
                status=status.HTTP_200_OK,
            )

        if not diff:
            return Response({"message": "هیچ تغییری یافت نشد."}, status=status.HTTP_200_OK)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Ad),
            object_id=str(ad.unique_id),
            action_type="update",
            payload=new_data,
            diff=diff,
        )

        SystemActivityLog.log_action(
            user=request.user,
            model_name="Ad",
            object_id=str(ad.unique_id),
            action_type="Update Pending Approval",
            diff=diff,
        )

        return Response(
            {"message": "درخواست ویرایش برای تأیید سوپرادمین ثبت شد.", "diff": diff},
            status=status.HTTP_202_ACCEPTED,
        )

    # ============================================================
    # DELETE (با Moderation برای کاربران معمولی)
    # ============================================================
    def destroy(self, request, *args, **kwargs):
        ad = self.get_object()

        if self._user_is_super(request.user):
            ad.delete()
            SystemActivityLog.log_action(
                user=request.user,
                model_name="Ad",
                object_id=str(ad.unique_id),
                action_type="Delete",
            )
            return Response({"message": "تبلیغ حذف شد."}, status=status.HTTP_204_NO_CONTENT)

        ad._action_user = request.user
        ad.soft_delete(user=request.user)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Ad),
            object_id=str(ad.unique_id),
            action_type="delete",
            payload={"title": ad.title or ad.name or str(ad)},  
        )


        SystemActivityLog.log_action(
            user=request.user,
            model_name="Ad",
            object_id=str(ad.unique_id),
            action_type="Delete Pending Approval",
        )

        return Response(
            {"message": "درخواست حذف برای تأیید سوپرادمین ثبت شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ============================================================
    # ACTIVE ADS
    # ============================================================
    @action(detail=False, methods=["get"], url_path="active")
    def active_ads(self, request):
        ads = Ad.objects.filter(is_active=True, is_deleted=False).order_by("-created_at")
        serializer = self.get_serializer(ads, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ============================================================
    # ADS BY PLACE
    # ============================================================
    @action(detail=False, methods=["get"], url_path=r"place/(?P<place>\w+)")
    def ads_by_place(self, request, place=None):
        ads = Ad.objects.filter(is_active=True, is_deleted=False, place=place).order_by("-created_at")
        serializer = self.get_serializer(ads, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ============================================================
    # ARCHIVED ADS
    # ============================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_ads(self, request):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "فقط سوپرادمین دسترسی دارد."},
                status=status.HTTP_403_FORBIDDEN,
            )

        ads = Ad.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(ads, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ============================================================
    # APPROVE DELETE (فقط برای سوپرادمین)
    # ============================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response(
                {"detail": "فقط سوپرادمین می‌تواند حذف دائم انجام دهد."},
                status=status.HTTP_403_FORBIDDEN,
            )

        ad = self.get_object()
        if not ad.is_deleted:
            return Response(
                {"detail": "این تبلیغ هنوز در حالت آرشیو نیست."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        ad.delete()
        SystemActivityLog.log_action(
            user=request.user,
            model_name="Ad",
            object_id=str(ad.unique_id),
            action_type="Delete Approved",
        )
        return Response(
            {"message": "تبلیغ به‌صورت دائم حذف شد."},
            status=status.HTTP_204_NO_CONTENT,
        )