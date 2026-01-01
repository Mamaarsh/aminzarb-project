from rest_framework import serializers
from .models import File

class FileSerializer(serializers.ModelSerializer):
    url = serializers.ReadOnlyField()

    class Meta:
        model = File
        fields = [
            "unique_id",
            "user",
            "fieldname",
            "originalname",
            "mimetype",
            "path",
            "url",
            "size",
            "category",
            "resize_image",
            "is_active",
            "is_deleted",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["unique_id", "url", "created_at", "updated_at", "user", "size"]
        def validate_path(self, value):
            max_size_mb = 50
            if value.size > max_size_mb * 1024 * 1024:
                raise serializers.ValidationError(f"حداکثر حجم فایل مجاز {max_size_mb} مگابایت است.")
            return value