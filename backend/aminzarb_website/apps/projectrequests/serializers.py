from rest_framework import serializers
from .models import ProjectRequest, ProjectRequestLog


class ProjectRequestLogSerializer(serializers.ModelSerializer):
    by_user_name = serializers.SerializerMethodField()

    class Meta:
        model = ProjectRequestLog
        fields = ["id", "from_status", "to_status", "note", "by_user_name", "created_at"]

    def get_by_user_name(self, obj):
        return getattr(obj.by_user, "full_name", None) or getattr(obj.by_user, "email", None)


class ProjectRequestSerializer(serializers.ModelSerializer):
    user_full_name = serializers.SerializerMethodField()
    user_email = serializers.SerializerMethodField()
    service_name = serializers.SerializerMethodField()
    department_name = serializers.SerializerMethodField()
    status_display = serializers.SerializerMethodField()

    class Meta:
        model = ProjectRequest
        fields = [
            "unique_id",
            "user",
            "user_full_name",
            "user_email",
            "service",
            "service_name",
            "department",
            "department_name",
            "message",
            "deposit_client_amount",
            "deposit_department_amount",
            "total_client_amount",
            "total_department_amount",
            "deadline_client",
            "deadline_department",
            "tickets_requested",
            "final_file",
            "status",
            "status_display",
            "project_manager",
            "previous_status",
            "rejection_reason",
            "requested_at",
            "updated_at",
        ]
        read_only_fields = [
            "unique_id", "user", "requested_at", "updated_at", "previous_status"
        ]

    def get_user_full_name(self, obj):
        return getattr(obj.user, "full_name", None)

    def get_user_email(self, obj):
        return getattr(obj.user, "email", None)

    def get_service_name(self, obj):
        return getattr(obj.service, "name", None)

    def get_department_name(self, obj):
        return getattr(obj.department, "name_fa", None) or getattr(obj.department, "name_en", None)

    def get_status_display(self, obj):
        return obj.get_status_display_fa()

    def create(self, validated_data):
        user = self.context["request"].user
        return ProjectRequest.objects.create(user=user, **validated_data)