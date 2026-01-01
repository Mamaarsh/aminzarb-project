from rest_framework import serializers
from .models import Ad

class AdSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Ad
        fields = [
            "unique_id",  
            "title",
            "caption",
            "image",
            "image_url",
            "link",
            "place",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None