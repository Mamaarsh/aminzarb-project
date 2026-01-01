from rest_framework import serializers
from .models import (
    Service,
    ServiceFeature,
    ServiceWorkStep,
    ServiceMiniCaption,
    ServiceDescription,
)


# ===============================
#  Feature
# ===============================
class ServiceFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceFeature
        fields = ["title"]


# ===============================
#  Work Steps
# ===============================
class ServiceWorkStepSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()

    class Meta:
        model = ServiceWorkStep
        fields = ["title", "caption", "logo", "logo_url"]

    def get_logo_url(self, obj):
        request = self.context.get("request")
        if obj.logo and request:
            return request.build_absolute_uri(obj.logo)
        return obj.logo


# ===============================
#  Mini Caption
# ===============================
class ServiceMiniCaptionSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = ServiceMiniCaption
        fields = ["title", "caption", "image", "image_url"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if obj.image and request:
            return request.build_absolute_uri(obj.image)
        return obj.image


# ===============================
#  Description
# ===============================
class ServiceDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceDescription
        fields = ["title", "dec"]


# ===============================
#  Service Main Serializer
# ===============================
class ServiceSerializer(serializers.ModelSerializer):

    image_main_url = serializers.SerializerMethodField()
    image_head_url = serializers.SerializerMethodField()
    image_dec_url = serializers.SerializerMethodField()

    department_name = serializers.SerializerMethodField()

    # nested
    features = ServiceFeatureSerializer(many=True, required=False)
    work_steps = ServiceWorkStepSerializer(many=True, required=False)
    mini_caption = ServiceMiniCaptionSerializer(required=False)
    description_detail = ServiceDescriptionSerializer(required=False)

    class Meta:
        model = Service
        fields = [
            "unique_id", "name",

            "image_main", "image_main_url",
            "image_head", "image_head_url",
            "image_dec", "image_dec_url",

            "short_description",
            "full_description",
            "language",

            "department",
            "department_name",

            "is_featured",
            "is_active",
            "created_at",
            "updated_at",

            "features",
            "work_steps",
            "mini_caption",
            "description_detail",
        ]

        read_only_fields = [
            "unique_id",
            "created_at",
            "updated_at",
        ]

    # ============================
    #    CREATE
    # ============================
    def create(self, validated_data):

        features_data = validated_data.pop("features", [])
        work_steps_data = validated_data.pop("work_steps", [])
        mini_caption_data = validated_data.pop("mini_caption", None)
        description_data = validated_data.pop("description_detail", None)

        service = Service.objects.create(**validated_data)

        for ft in features_data:
            ServiceFeature.objects.create(service=service, **ft)

        for ws in work_steps_data:
            ServiceWorkStep.objects.create(service=service, **ws)

        if mini_caption_data:
            ServiceMiniCaption.objects.create(service=service, **mini_caption_data)

        if description_data:
            ServiceDescription.objects.create(service=service, **description_data)

        return service

    # ============================
    #    UPDATE
    # ============================
    def update(self, instance, validated_data):

        features_data = validated_data.pop("features", None)
        work_steps_data = validated_data.pop("work_steps", None)
        mini_caption_data = validated_data.pop("mini_caption", None)
        description_data = validated_data.pop("description_detail", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # update nested
        if features_data is not None:
            instance.features.all().delete()
            for ft in features_data:
                ServiceFeature.objects.create(service=instance, **ft)

        if work_steps_data is not None:
            instance.work_steps.all().delete()
            for ws in work_steps_data:
                ServiceWorkStep.objects.create(service=instance, **ws)

        if mini_caption_data is not None:
            ServiceMiniCaption.objects.update_or_create(
                service=instance, defaults=mini_caption_data
            )

        if description_data is not None:
            ServiceDescription.objects.update_or_create(
                service=instance, defaults=description_data
            )

        return instance

    # ============================
    #    HELPERS
    # ============================
    def get_department_name(self, obj):
        if obj.department:
            return obj.department.name_fa or obj.department.name_en
        return None

    def _make_url(self, value):
        request = self.context.get("request")
        if value and request:
            return request.build_absolute_uri(value)
        return value

    def get_image_main_url(self, obj):
        return self._make_url(obj.image_main)

    def get_image_head_url(self, obj):
        return self._make_url(obj.image_head)

    def get_image_dec_url(self, obj):
        return self._make_url(obj.image_dec)