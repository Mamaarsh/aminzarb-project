from rest_framework import serializers
from .models import (
    BrandBookSection, BrandBookItem,
    UIUXItem, UIUXImage,
    WebDesignItem, WebDesignImage,
    WritingItem, VisualIdentityItem, BrandBookUpdate
)
from apps.companies.models import Company


class CompanyMiniSerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = ["unique_id", "name", "email"]


# ---------- عمومی ----------
class BrandBookSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrandBookSection
        fields = "__all__"


class BrandBookItemSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = BrandBookItem
        fields = [
            "unique_id", "section", "title", "description",
            "file", "file_url", "image", "image_url",
            "version", "language", "is_active", "is_showcase",
            "created_at", "updated_at"
        ]

    def get_file_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.file.url) if (obj.file and req) else None

    def get_image_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.image.url) if (obj.image and req) else None


# ---------- UI/UX ----------
class UIUXImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = UIUXImage
        fields = ["unique_id", "image", "image_url", "uploaded_at"]

    def get_image_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.image.url) if (obj.image and req) else None


class UIUXItemSerializer(serializers.ModelSerializer):
    company = CompanyMiniSerializer(read_only=True)

    company_id = serializers.SlugRelatedField(
        slug_field="unique_id",              
        queryset=Company.objects.all(),      
        source="company",                   
        write_only=True,
        required=False,
        allow_null=True,
    )

    cover_url = serializers.SerializerMethodField()
    gallery = UIUXImageSerializer(many=True, read_only=True)

    gallery_uploads = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False
    )

    class Meta:
        model = UIUXItem
        fields = [
            "unique_id",
            "company", "company_id",
            "title", "figma_url",
            "cover", "cover_url",
            "gallery", "gallery_uploads",
            "is_active", "is_showcase",
            "started_at", "created_at", "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_cover_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.cover.url) if (obj.cover and req) else None

    def create(self, validated_data):
        uploads = validated_data.pop("gallery_uploads", [])
        item = super().create(validated_data)
        for img in uploads:
            UIUXImage.objects.create(item=item, image=img)
        return item

    def update(self, instance, validated_data):
        uploads = validated_data.pop("gallery_uploads", [])
        instance = super().update(instance, validated_data)
        for img in uploads:
            UIUXImage.objects.create(item=instance, image=img)
        return instance


# ---------- Web ----------
class WebDesignImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = WebDesignImage
        fields = ["unique_id", "image", "image_url", "uploaded_at"]

    def get_image_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.image.url) if (obj.image and req) else None


class WebDesignItemSerializer(serializers.ModelSerializer):
    company = CompanyMiniSerializer(read_only=True)
    company_id = serializers.SlugRelatedField(
        slug_field="unique_id",
        queryset=Company.objects.all(),
        source="company",
        write_only=True,
        required=False,
        allow_null=True,
    )

    cover_url = serializers.SerializerMethodField()
    gallery = WebDesignImageSerializer(many=True, read_only=True)

    gallery_uploads = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False
    )

    class Meta:
        model = WebDesignItem
        fields = [
            "unique_id",
            "company", "company_id",
            "site_url", "project_name",
            "seo_rank", "total_score", "issues", "speed",
            "analysis_score", "needs_review",
            "cls", "tbt", "lcp",
            "cover", "cover_url",
            "gallery", "gallery_uploads",
            "is_active", "is_showcase",
            "started_at", "created_at", "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_cover_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.cover.url) if (obj.cover and req) else None

    def create(self, validated_data):
        uploads = validated_data.pop("gallery_uploads", [])
        item = super().create(validated_data)
        for img in uploads:
            WebDesignImage.objects.create(item=item, image=img)
        return item

    def update(self, instance, validated_data):
        uploads = validated_data.pop("gallery_uploads", [])
        instance = super().update(instance, validated_data)
        for img in uploads:
            WebDesignImage.objects.create(item=instance, image=img)
        return instance


# ---------- Writing ----------
class WritingItemSerializer(serializers.ModelSerializer):
    company = CompanyMiniSerializer(read_only=True)
    company_id = serializers.SlugRelatedField(
        slug_field="unique_id",
        queryset=Company.objects.all(),
        source="company",
        write_only=True,
        required=False,
        allow_null=True,
    )
    pdf_url = serializers.SerializerMethodField()
    overview_image_url = serializers.SerializerMethodField()

    class Meta:
        model = WritingItem
        fields = [
            "unique_id",
            "company", "company_id",
            "title",
            "pdf", "pdf_url",
            "site_overview", "overview_image", "overview_image_url",
            "is_active", "is_showcase",
            "started_at", "created_at", "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_pdf_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.pdf.url) if (obj.pdf and req) else None

    def get_overview_image_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.overview_image.url) if (obj.overview_image and req) else None


# ---------- Visual Identity ----------
class VisualIdentityItemSerializer(serializers.ModelSerializer):
    company = CompanyMiniSerializer(read_only=True)
    company_id = serializers.SlugRelatedField(
        slug_field="unique_id",
        queryset=Company.objects.all(),
        source="company",
        write_only=True,
        required=False,
        allow_null=True,
    )
    preview_url = serializers.SerializerMethodField()
    files_urls = serializers.SerializerMethodField()

    class Meta:
        model = VisualIdentityItem
        fields = [
            "unique_id",
            "company", "company_id",
            "category", "design_url",
            "preview", "preview_url",
            "files", "files_urls",
            "is_active", "is_showcase",
            "started_at", "created_at", "updated_at",
        ]
        read_only_fields = ["unique_id", "created_at", "updated_at"]

    def get_preview_url(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.preview.url) if (obj.preview and req) else None

    def get_files_urls(self, obj):
        req = self.context.get("request")
        return req.build_absolute_uri(obj.files.url) if (obj.files and req) else None


# ---------- Updates ----------
class BrandBookUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrandBookUpdate
        fields = ["unique_id", "note", "created_at", "content_type", "object_id"]
        read_only_fields = ["unique_id", "created_at"]