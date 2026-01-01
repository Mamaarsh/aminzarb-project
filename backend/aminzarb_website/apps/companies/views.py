from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.core.mail import send_mail
from django.conf import settings
from django.utils.crypto import get_random_string
from django.contrib.contenttypes.models import ContentType

from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.models import SystemActivityLog, ModerationRequest
from .models import Company
from .serializers import CompanySerializer
from .permissions import IsAdminUserTypeOrReadOnly


class CompanyViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    مدیریت شرکت‌ها با سیستم لاگ و Moderation:
    - ایجاد شرکت جدید با تایید ایمیل
    - ویرایش و حذف نیازمند تایید سوپرادمین
    - سوپرادمین → تایید حذف / پذیرش شرکت
    """

    queryset = Company.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = CompanySerializer
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ======================================================
    # FILTERING
    # ======================================================
    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and (
            user.is_staff or user.is_superuser or getattr(user, "user_type", None) in ["admin", "super_admin"]
        ):
            return Company.objects.filter(is_deleted=False)
        return Company.objects.filter(is_active=True, is_featured=True, is_deleted=False)

    # ======================================================
    # CREATE + EMAIL VERIFY
    # ======================================================
    def perform_create(self, serializer):
        company = serializer.save(accept=False, is_featured=False)
        company._action_user = self.request.user
        company.save()

        token = get_random_string(32)
        verification_link = self.request.build_absolute_uri(
            f"/api/companies/{company.unique_id}/verify-email/?token={token}"
        )

        try:
            send_mail(
                "Verify your company email",
                f"Click here to verify your company email: {verification_link}",
                settings.DEFAULT_FROM_EMAIL,
                [company.email],
                fail_silently=True,
            )
        except Exception:
            pass

        SystemActivityLog.log_action(
            self.request.user,
            "Company",
            str(company.unique_id),
            "Create",
        )

    # ======================================================
    # VERIFY EMAIL
    # ======================================================
    @action(detail=True, methods=["get"], url_path="verify-email")
    def verify_email(self, request, unique_id=None):
        company = self.get_object()
        if not company.is_email_verified:
            company.is_email_verified = True
            company._action_user = request.user
            company.save()
            SystemActivityLog.log_action(
                request.user,
                "Company",
                str(company.unique_id),
                "Update",
                diff={"is_email_verified": {"old": False, "new": True}},
            )
            return Response({"status": "Email verified successfully."})
        return Response({"status": "Already verified."})

    # ======================================================
    # ACCEPT COMPANY (SuperAdmin)
    # ======================================================
    @action(detail=True, methods=["post"], url_path="accept")
    def accept_company(self, request, unique_id=None):
        company = self.get_object()
        user = request.user

        if not self._user_is_super(user):
            return Response({"detail": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        old_state = company.accept
        company.accept = True
        company._action_user = user
        company.save()

        SystemActivityLog.log_action(
            user,
            "Company",
            str(company.unique_id),
            "Update",
            diff={"accept": {"old": old_state, "new": True}},
        )

        return Response({"message": f"Company '{company.name}' accepted successfully."})

    # ======================================================
    # DELETE → Moderation Request (with company name)
    # ======================================================
    def destroy(self, request, *args, **kwargs):
        company = self.get_object()
        company_name = company.name or company.email or str(company)

        if self._user_is_super(request.user):
            company._action_user = request.user
            company.delete()
            SystemActivityLog.log_action(
                request.user,
                "Company",
                str(company.unique_id),
                f"Delete ({company_name})",
                diff={"is_deleted": {"old": False, "new": True}},
            )
            return Response(
                {"message": f"Company '{company_name}' deleted successfully."},
                status=status.HTTP_204_NO_CONTENT,
            )

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(Company),
            object_id=str(company.unique_id),
            action_type="delete",
            payload={"title": company_name}, 
        )

        SystemActivityLog.log_action(
            request.user,
            "Company",
            str(company.unique_id),
            f"Delete Pending Approval ({company_name})",
        )

        return Response(
            {"message": f"درخواست حذف شرکت «{company_name}» برای تأیید سوپرادمین ارسال شد."},
            status=status.HTTP_202_ACCEPTED,
        )

    # ======================================================
    # FEATURED COMPANIES
    # ======================================================
    @action(detail=False, methods=["get"], url_path="featured")
    def featured_companies(self, request):
        featured = Company.objects.filter(is_featured=True, is_active=True, is_deleted=False)
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ======================================================
    # ARCHIVED COMPANIES
    # ======================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_companies(self, request):
        if not self._user_is_super(request.user):
            return Response({"detail": "Access denied. SuperAdmin only."}, status=status.HTTP_403_FORBIDDEN)

        archived = Company.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # ======================================================
    # APPROVE PERMANENT DELETE (SuperAdmin)
    # ======================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response({"detail": "Only SuperAdmin can permanently delete."}, status=status.HTTP_403_FORBIDDEN)

        company = self.get_object()
        if not company.is_deleted:
            return Response({"detail": "This company is not archived."}, status=status.HTTP_400_BAD_REQUEST)

        company_name = company.name or company.email or str(company)
        company._action_user = request.user
        company.delete()

        SystemActivityLog.log_action(
            request.user,
            "Company",
            str(company.unique_id),
            f"Delete Approved ({company_name})",
        )
        return Response(
            {"message": f"Company '{company_name}' permanently deleted."},
            status=status.HTTP_204_NO_CONTENT,
        )