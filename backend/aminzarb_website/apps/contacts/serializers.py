from rest_framework import serializers
from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            "unique_id",
            "full_name",
            "phone",
            "email",
            "message",
            "is_featured",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "unique_id",
            "created_at",
            "updated_at",
            "is_active",
            "is_featured",
        ]

    def validate_full_name(self, v):
        v = (v or "").strip()
        if len(v) < 3:
            raise serializers.ValidationError("نام و نام خانوادگی معتبر نیست.")
        return v