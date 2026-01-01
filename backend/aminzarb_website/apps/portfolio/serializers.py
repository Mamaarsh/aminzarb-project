from rest_framework import serializers
from .models import Portfolio, PortfolioImage


class PortfolioImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = PortfolioImage
        fields = ["id", "image", "image_url"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None


class PortfolioSerializer(serializers.ModelSerializer):
    main_image_url = serializers.SerializerMethodField()
    images = PortfolioImageSerializer(many=True, read_only=True)
    images_uploads = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False
    )

    class Meta:
        model = Portfolio
        fields = [
            "unique_id",
            "title",
            "caption",
            "full_caption",
            "main_image",
            "main_image_url",
            "is_featured",
            "is_active",
            "department",
            "created_at",
            "updated_at",
            "images",
            "images_uploads",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_main_image_url(self, obj):
        request = self.context.get("request")
        if obj.main_image and request:
            return request.build_absolute_uri(obj.main_image.url)
        return None

    def create(self, validated_data):
        uploads = validated_data.pop("images_uploads", [])
        portfolio = super().create(validated_data)
        for img in uploads:
            PortfolioImage.objects.create(portfolio=portfolio, image=img)
        return portfolio

    def update(self, instance, validated_data):
        uploads = validated_data.pop("images_uploads", [])
        instance = super().update(instance, validated_data)
        for img in uploads:
            PortfolioImage.objects.create(portfolio=instance, image=img)
        return instance