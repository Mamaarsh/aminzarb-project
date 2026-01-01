from rest_framework import serializers
from .models import SystemActivityLog, ModerationRequest


# ============================================================
# SystemActivityLog Serializer
# ============================================================
class SystemActivityLogSerializer(serializers.ModelSerializer):
    user_display = serializers.SerializerMethodField()
    model_label = serializers.SerializerMethodField()
    changes = serializers.SerializerMethodField()

    class Meta:
        model = SystemActivityLog
        fields = [
            "id",
            "user_display",
            "model_label",
            "object_id",
            "action_type",
            "timestamp",
            "change_details",
            "changes",
        ]
        read_only_fields = fields

    def get_user_display(self, obj):
        """نام و ایمیل کاربر"""
        if not obj.user:
            return "-"
        full_name = getattr(obj.user, "full_name", None)
        email = getattr(obj.user, "email", None)
        return f"{full_name} ({email})" if full_name else email or "-"

    def get_model_label(self, obj):
        """نمایش مدل و اپ (app.model)"""
        if not obj.content_type:
            return obj.model_name or "-"
        return f"{obj.content_type.app_label}.{obj.content_type.model}"

    def get_changes(self, obj):
        """خلاصه تغییرات برای نمایش در UI"""
        if not obj.change_details:
            return "-"
        if isinstance(obj.change_details, dict):
            return {
                k: f"{v.get('old', '-') } → {v.get('new', '-')}"
                for k, v in obj.change_details.items()
            }
        return str(obj.change_details)


# ============================================================
# ModerationRequest Serializer
# ============================================================
class ModerationRequestSerializer(serializers.ModelSerializer):
    model_label = serializers.SerializerMethodField()
    requested_by_name = serializers.SerializerMethodField()
    reviewed_by_name = serializers.SerializerMethodField()
    target_display = serializers.SerializerMethodField()

    class Meta:
        model = ModerationRequest
        fields = [
            "id",
            "model_label",
            "object_id",
            "target_display",
            "action_type",
            "payload",
            "diff",
            "status",
            "requested_by_name",
            "reviewed_by_name",
            "review_note",
            "created_at",
            "reviewed_at",
        ]
        read_only_fields = fields

    def get_model_label(self, obj):
        """نمایش اپ و مدل هدف"""
        return f"{obj.content_type.app_label}.{obj.content_type.model}" if obj.content_type else "-"

    def get_requested_by_name(self, obj):
        """کاربر درخواست‌دهنده"""
        if not obj.requested_by:
            return "-"
        full_name = getattr(obj.requested_by, "full_name", None)
        email = getattr(obj.requested_by, "email", None)
        return f"{full_name} ({email})" if full_name else email or "-"

    def get_reviewed_by_name(self, obj):
        """کاربر بررسی‌کننده"""
        if not obj.reviewed_by:
            return "-"
        full_name = getattr(obj.reviewed_by, "full_name", None)
        email = getattr(obj.reviewed_by, "email", None)
        return f"{full_name} ({email})" if full_name else email or "-"

    def get_target_display(self, obj):
        """توضیح کوتاه از آبجکت هدف برای نمایش در API"""
        target = obj._get_target_object()
        if not target:
            return "(Deleted or Missing)"
        display = (
            getattr(target, "title", None)
            or getattr(target, "name", None)
            or getattr(target, "email", None)
            or str(getattr(target, "unique_id", obj.object_id))
        )
        return str(display)