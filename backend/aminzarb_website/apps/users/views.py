from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from django.core.mail import send_mail
from django.utils import timezone
from django.utils.crypto import get_random_string
from django.conf import settings
from django.contrib.contenttypes.models import ContentType
import uuid

from .models import User
from .serializers import (
    UserSerializer,
    LoginSerializer,
    VerifyEmailSerializer,
    ChangePasswordSerializer,
)
from .permissions import IsAdminOrSelf
from rest_framework_simplejwt.tokens import RefreshToken
from apps.core.models import SystemActivityLog, ModerationRequest
from apps.core.mixins import AuditMixin, ModerationGuardMixin


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {"refresh": str(refresh), "access": str(refresh.access_token)}


class UserViewSet(AuditMixin, ModerationGuardMixin, viewsets.ModelViewSet):
    """
    مدیریت کاربران با سیستم UUID + Logging + Soft Delete + Email Verification
    """

    queryset = User.objects.filter(is_deleted=False).order_by("-created_at")
    serializer_class = UserSerializer
    permission_classes = [IsAdminOrSelf]
    lookup_field = "unique_id"
    lookup_url_kwarg = "unique_id"

    # ======================================================
    # REGISTER USER
    # ======================================================
    @action(detail=False, methods=["post"], permission_classes=[permissions.AllowAny])
    def register(self, request):
        allowed = ["full_name", "phone_number", "email", "national_code", "password"]
        clean_data = {f: request.data.get(f) for f in allowed if request.data.get(f)}

        serializer = self.get_serializer(data=clean_data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save(email_verified=False)

        user.email_token = str(uuid.uuid4())
        user.save()

        verification_link = request.build_absolute_uri(
            f"/api/users/verify-email/?token={user.email_token}"
        )

        try:
            send_mail(
                "Email Verification",
                f"Click here to verify your email:\n{verification_link}",
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=True,
            )
        except Exception as e:
            print("Email sending failed:", e)

        SystemActivityLog.log_action(None, "User", str(user.unique_id), "Create (Register)")

        return Response(
            {"message": "User registered successfully. Please verify your email."},
            status=status.HTTP_201_CREATED,
        )

    # ======================================================
    # VERIFY EMAIL
    # ======================================================
    @action(
        detail=False,
        methods=["get"],
        url_path="verify-email",
        serializer_class=VerifyEmailSerializer,
        permission_classes=[permissions.AllowAny],
    )
    def verify_email(self, request):
        token = request.query_params.get("token")
        serializer = self.get_serializer(data={"token": token})
        serializer.is_valid(raise_exception=True)

        try:
            user = User.objects.get(email_token=token)
        except User.DoesNotExist:
            return Response({"detail": "Invalid or expired token."}, status=400)

        user.email_verified = True
        user.email_token = None
        user.save(update_fields=["email_verified", "email_token"])

        SystemActivityLog.log_action(user, "User", str(user.unique_id), "Email Verified (Auto)")
        tokens = get_tokens_for_user(user)

        return Response(
            {"message": "Email verified successfully.", "user": UserSerializer(user).data, "tokens": tokens},
            status=200,
        )

    # ======================================================
    # LOGIN
    # ======================================================
    @action(detail=False, methods=["post"], serializer_class=LoginSerializer, permission_classes=[permissions.AllowAny])
    def login(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email_or_phone = serializer.validated_data["email_or_phone"]
        password = serializer.validated_data["password"]

        user = (
            User.objects.filter(email=email_or_phone).first()
            or User.objects.filter(phone_number=email_or_phone).first()
        )

        if not user:
            return Response({"detail": "User not found."}, status=404)
        if not user.check_password(password):
            return Response({"detail": "Invalid credentials."}, status=400)
        if not user.email_verified:
            return Response({"detail": "Email not verified."}, status=403)

        user.last_visit = timezone.now()
        user.total_time_spent += 1
        user.save(update_fields=["last_visit", "total_time_spent"])

        SystemActivityLog.log_action(user, "User", str(user.unique_id), "Login")

        tokens = get_tokens_for_user(user)

        return Response(
            {
                "message": "Login successful.",
                "user": UserSerializer(user).data,
                "tokens": tokens,
            },
            status=200,
        )

    # ======================================================
    # CHANGE PASSWORD
    # ======================================================
    @action(detail=False, methods=["post"], permission_classes=[permissions.IsAuthenticated])
    def change_password(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user
        old_password = serializer.validated_data["old_password"]
        new_password = serializer.validated_data["new_password"]

        if not user.check_password(old_password):
            return Response({"detail": "رمز فعلی اشتباه است."}, status=400)

        user.set_password(new_password)
        user.save(update_fields=["password"])

        SystemActivityLog.log_action(user, "User", str(user.unique_id), "Password Changed")

        return Response({"message": "رمز عبور با موفقیت تغییر کرد."})

    # ======================================================
    # MANUAL EMAIL VERIFY
    # ======================================================
    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def verify_manually(self, request, unique_id=None):
        user = self.get_object()
        user.email_verified = True
        user.email_token = None
        user.save(update_fields=["email_verified", "email_token"])

        SystemActivityLog.log_action(request.user, "User", str(user.unique_id), "Email Verified (Manual)")

        return Response({"message": "Email verified manually."})

    # ======================================================
    # CHANGE ROLE (Admin Only)
    # ======================================================
    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def set_role(self, request, unique_id=None):
        user = self.get_object()
        new_role = request.data.get("user_type")

        valid = [r[0] for r in User.user_type_choices]
        if new_role not in valid:
            return Response({"detail": "Invalid role."}, status=400)

        old = user.user_type
        user.user_type = new_role
        user.save(update_fields=["user_type"])

        SystemActivityLog.log_action(
            request.user, "User", str(user.unique_id), f"Role Changed ({old} → {new_role})"
        )

        return Response({"message": f"User role updated to {new_role}."})

    # ======================================================
    # SELF DEACTIVATE
    # ======================================================
    @action(detail=False, methods=["post"], permission_classes=[permissions.IsAuthenticated])
    def deactivate_self(self, request):
        user = request.user
        if not user.is_active:
            return Response({"detail": "Already deactivated."}, status=400)

        user.soft_delete(user=request.user)

        SystemActivityLog.log_action(user, "User", str(user.unique_id), "Self Deactivated")

        return Response({"message": "Account deactivated."})

    # ======================================================
    # DESTROY (Soft Delete + Logging)
    # ======================================================
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        if instance.user_type == "super_admin":
            return Response({"detail": "Cannot delete a SuperAdmin account."}, status=403)

        display_name = instance.full_name or instance.email

        instance.soft_delete(user=request.user)

        SystemActivityLog.log_action(
            request.user, "User", str(instance.unique_id), f"Delete ({display_name})"
        )

        return Response({"message": f"User '{display_name}' deleted."}, status=204)

    # ======================================================
    # CREATE & UPDATE Logging
    # ======================================================
    def perform_create(self, serializer):
        user = serializer.save()
        SystemActivityLog.log_action(self.request.user, "User", str(user.unique_id), "Create")
        return user

    def perform_update(self, serializer):
        user = serializer.save()
        SystemActivityLog.log_action(self.request.user, "User", str(user.unique_id), "Update")
        return user