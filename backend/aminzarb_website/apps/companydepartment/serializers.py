from rest_framework import serializers
from .models import CompanyDepartment


class CompanyDepartmentSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField(read_only=True)
    banner_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = CompanyDepartment
        fields = [
            "unique_id",
            "name_en",
            "name_fa",
            "department_type",
            "description",
            "logo",
            "logo_url",
            "banner",
            "banner_url",
            "is_active",
            "is_featured",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "unique_id",
            "created_at",
            "updated_at",
            "is_active",      
            "is_featured",   
            "deleted_at", 
        ]

    def get_logo_url(self, obj):
        request = self.context.get("request")
        if obj.logo and request:
            return request.build_absolute_uri(obj.logo.url)
        return None

    def get_banner_url(self, obj):
        request = self.context.get("request")
        if obj.banner and request:
            return request.build_absolute_uri(obj.banner.url)
        return None
    
    def update(self, instance, validated_data):
        user = self.context["request"].user
        if not (user.is_superuser or getattr(user, "user_type", "") in ["super_admin", "project_manager"]):
            for field in ["is_active", "is_featured"]:
                validated_data.pop(field, None)
        return super().update(instance, validated_data)