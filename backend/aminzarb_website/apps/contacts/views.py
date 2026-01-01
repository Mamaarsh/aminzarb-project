from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.contenttypes.models import ContentType
from django.db import transaction
from django.utils.crypto import get_random_string
import uuid

from .models import ContactMessage
from .serializers import ContactMessageSerializer
from apps.core.models import ModerationRequest, SystemActivityLog
from apps.core.mixins import AuditMixin, ModerationGuardMixin
from apps.core.permissions import IsAdminUserTypeOrReadOnly
from django.contrib.auth import get_user_model


class ContactMessageViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    تماس با ما (با سیستم Moderation و Logging)
    - ایجاد خودکار کاربر در صورت عدم وجود ایمیل
    - بدون ارسال رمز با ایمیل
    - رمز دیفالت تولید شده و به فرانت بازگردانده می‌شود
    """

    queryset = ContactMessage.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAdminUserTypeOrReadOnly]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ==========================================================
    # FILTERING
    # ==========================================================
    def get_queryset(self):
        user = self.request.user
        if not user.is_authenticated:
            return ContactMessage.objects.none()

        if self._user_is_super(user) or user.is_staff:
            return ContactMessage.objects.filter(is_deleted=False)

        return ContactMessage.objects.filter(user=user, is_deleted=False)

    def get_permissions(self):
        if self.action == "create":
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    # ==========================================================
    # CREATE 
    # ==========================================================
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        full_name = serializer.validated_data.get("full_name")
        email = serializer.validated_data.get("email")
        phone = serializer.validated_data.get("phone")

        User = get_user_model()
        account_created = False
        default_password = None

        with transaction.atomic():
            user = User.objects.filter(email=email).first()

            # ------------------------------------------------------
            # ایجاد یوزر جدید در صورت نبود آن
            # ------------------------------------------------------
            if not user:
                default_password = "default-" + get_random_string(
                    6, allowed_chars="0123456789"
                )
                user = User.objects.create_user(
                    email=email,
                    full_name=full_name,
                    phone_number=phone,
                    national_code="0-" + str(uuid.uuid4())[:8],
                    password=default_password,
                )
                account_created = True

            # ------------------------------------------------------
            # ایجاد پیام
            # ------------------------------------------------------
            contact = serializer.save(
                user=user,
                is_active=True,
                is_deleted=False,
            )

            action_user = request.user if request.user.is_authenticated else user
            contact._action_user = action_user
            contact.save()

            SystemActivityLog.log_action(
                action_user,
                "ContactMessage",
                str(contact.unique_id),
                "Create",
            )

        # ------------------------------------------------------
        # پیام خروجی نهایی
        # ------------------------------------------------------
        message_text = (
            "پیام شما با موفقیت ثبت شد. حساب کاربری نیز برای شما ایجاد شد. "
            "لطفاً وارد داشبورد شوید و رمز عبور خود را تغییر دهید."
            if account_created else
            "پیام شما با موفقیت ثبت شد."
        )

        return Response(
            {
                "message": message_text,
                "account_created": account_created,
                "default_password": default_password,
                "data": ContactMessageSerializer(contact, context={"request": request}).data,
            },
            status=status.HTTP_201_CREATED,
        )

    # ==========================================================
    # UPDATE (Moderation)
    # ==========================================================
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        partial = kwargs.pop("partial", False)

        old_data = ContactMessageSerializer(instance).data
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        new_data = serializer.validated_data

        diff = {}
        payload = {}

        for field, new_val in new_data.items():
            old_val = old_data.get(field)
            if str(old_val) != str(new_val):
                diff[field] = {"old": str(old_val), "new": str(new_val)}
                payload[field] = new_val

        if not diff:
            return Response({"message": "No changes detected."}, status=200)

        if self._user_is_super(request.user):
            updated = serializer.save()
            updated._action_user = request.user
            updated.save()
            SystemActivityLog.log_action(
                request.user,
                "ContactMessage",
                str(updated.unique_id),
                "Update",
                diff=diff,
            )
            return Response({"message": "Message updated successfully."}, status=200)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(ContactMessage),
            object_id=str(instance.unique_id),
            action_type="update",
            payload=payload,
            diff=diff,
        )

        SystemActivityLog.log_action(
            request.user,
            "ContactMessage",
            str(instance.unique_id),
            "Update Pending Approval",
            diff=diff,
        )

        return Response(
            {"message": "Update request submitted for moderation.", "diff": diff},
            status=202,
        )

    # ==========================================================
    # DELETE (with Moderation)
    # ==========================================================
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        title = (
            getattr(instance, "subject", None)
            or getattr(instance, "full_name", None)
            or getattr(instance, "email", None)
            or f"ContactMessage #{instance.pk}"
        )

        if self._user_is_super(request.user):
            instance._action_user = request.user
            instance.delete()
            SystemActivityLog.log_action(
                request.user,
                "ContactMessage",
                str(instance.unique_id),
                f"Delete ({title})",
                diff={"is_deleted": {"old": False, "new": True}},
            )
            return Response({"message": f"Message '{title}' deleted successfully."}, status=204)

        ModerationRequest.objects.create(
            requested_by=request.user,
            content_type=ContentType.objects.get_for_model(ContactMessage),
            object_id=str(instance.unique_id),
            action_type="delete",
            payload={"title": title},
        )

        SystemActivityLog.log_action(
            request.user,
            "ContactMessage",
            str(instance.unique_id),
            f"Delete Pending Approval ({title})",
        )

        return Response(
            {"message": f"درخواست حذف پیام «{title}» برای تأیید سوپرادمین ارسال شد."},
            status=202,
        )

    # ==========================================================
    # ARCHIVED MESSAGES
    # ==========================================================
    @action(detail=False, methods=["get"], url_path="archived")
    def archived_messages(self, request):
        if not self._user_is_super(request.user):
            return Response({"detail": "Access denied. SuperAdmin only."}, status=403)

        archived = ContactMessage.objects.filter(is_deleted=True).order_by("-updated_at")
        serializer = self.get_serializer(archived, many=True)
        return Response(serializer.data, status=200)

    # ==========================================================
    # APPROVE DELETE (Permanent)
    # ==========================================================
    @action(detail=True, methods=["post"], url_path="approve-delete")
    def approve_delete(self, request, unique_id=None):
        if not self._user_is_super(request.user):
            return Response({"detail": "Only SuperAdmin can permanently delete."}, status=403)

        instance = self.get_object()

        if not instance.is_deleted:
            return Response({"detail": "This message is not archived."}, status=400)

        title = (
            getattr(instance, "subject", None)
            or getattr(instance, "full_name", None)
            or getattr(instance, "email", None)
            or f"ContactMessage #{instance.pk}"
        )

        instance._action_user = request.user
        instance.delete()

        SystemActivityLog.log_action(
            request.user,
            "ContactMessage",
            str(instance.unique_id),
            f"Delete Approved ({title})",
            diff={"deleted_permanently": True},
        )

        return Response({"message": f"Message '{title}' permanently deleted."}, status=204)