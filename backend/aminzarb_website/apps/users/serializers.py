from rest_framework import serializers
from .models import User


class UserSerializer(serializers.ModelSerializer):
    """
    Serializer کامل برای کاربر
    - جلوگیری از بازگرداندن پسورد
    - هش کردن پسورد هنگام ساخت/ویرایش
    """

    class Meta:
        model = User
        fields = [
            "unique_id",
            "full_name",
            "phone_number",
            "email",
            "email_verified",
            "national_code",
            "status",
            "access_levels",
            "user_type",
            "department",
            "created_at",
            "last_visit",
            "total_time_spent",
            "is_staff",
            "is_active",
            "password",
        ]
        read_only_fields = [
            "unique_id",
            "created_at",
            "last_visit",
            "total_time_spent",
            "email_verified",
        ]
        extra_kwargs = {
            "password": {"write_only": True, "required": False},
            "email": {"required": True},
            "full_name": {"required": True},
            "phone_number": {"required": True},
        }

    def create(self, validated_data):
        """ساخت کاربر جدید با هش پسورد"""
        password = validated_data.pop("password", None)
        user = User(**validated_data)
        if password:
            user.set_password(password)
        else:
            user.set_password("default")
        user.save()
        return user

    def update(self, instance, validated_data):
        """به‌روزرسانی امن (در صورت تغییر پسورد → هش دوباره)"""
        password = validated_data.pop("password", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance


class LoginSerializer(serializers.Serializer):
    """
    ورود با ایمیل یا شماره تلفن
    """
    email_or_phone = serializers.CharField(required=True)
    password = serializers.CharField(write_only=True, required=True)

    def validate(self, attrs):
        if not attrs.get("email_or_phone") or not attrs.get("password"):
            raise serializers.ValidationError("Both fields are required.")
        return attrs


class VerifyEmailSerializer(serializers.Serializer):
    """
    بررسی صحت توکن ایمیل
    """
    token = serializers.CharField(required=True)

    def validate_token(self, value):
        if not value.strip():
            raise serializers.ValidationError("Token is required.")
        return value
    

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True)

    def validate_new_password(self, value):
        if len(value) < 8:
            raise serializers.ValidationError("رمز عبور باید حداقل ۸ کاراکتر باشد.")
        return value