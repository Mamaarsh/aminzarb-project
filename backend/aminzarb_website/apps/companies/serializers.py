from rest_framework import serializers
from .models import Company


class CompanySerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Company
        fields = [
            "unique_id",
            "name",
            "phone_number",
            "email",
            "is_email_verified",
            "logo",
            "logo_url",
            "founded_year",
            "address",
            "founders",
            "industry_category",
            "ownership_structure",
            "business_areas",
            "website",
            "linkedin",
            "is_active",
            "is_featured",
            "accept",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "unique_id",
            "created_at",
            "updated_at",
            "is_email_verified",
            "is_active",
            "is_featured",
            "accept",
            "deleted_at",
        ]

    def get_logo_url(self, obj):
        request = self.context.get("request")
        if obj.logo and request:
            return request.build_absolute_uri(obj.logo.url)
        return None

    def update(self, instance, validated_data):
        """محدود کردن ویرایش فیلدهای مدیریتی برای کاربران عادی"""
        user = self.context["request"].user
        if not (user.is_superuser or getattr(user, "user_type", "") in ["super_admin", "project_manager"]):
            for field in ["is_featured", "is_active", "accept"]:
                validated_data.pop(field, None)
        return super().update(instance, validated_data)