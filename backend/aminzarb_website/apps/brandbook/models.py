from django.db import models
from django.utils import timezone
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
import uuid
from apps.companies.models import Company
from apps.core.models import BaseModel


def generate_unique_id():
    return uuid.uuid4().hex


# ---------------------------
# سکشن‌های اصلی برندبوک
# ---------------------------
class BrandBookSection(models.Model):
    SECTION_CHOICES = [
        ("culture", "فرهنگ و شخصیت برند"),
        ("content", "محتوا و تبلیغات"),
        ("visual", "هویت بصری"),
        ("strategy", "استراتژی برند"),
        ("design", "طراحی و توسعه"),
    ]

    unique_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    name = models.CharField(max_length=100, choices=SECTION_CHOICES, unique=True)
    description = models.TextField(blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.get_name_display()


# ---------------------------
# آیتم عمومی (Generic Items)
# ---------------------------
class BrandBookItem(BaseModel):  
    section = models.ForeignKey(
        BrandBookSection, on_delete=models.CASCADE, related_name="items"
    )
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    file = models.FileField(upload_to="brandbook/files/", blank=True, null=True)
    image = models.ImageField(upload_to="brandbook/images/", blank=True, null=True)
    version = models.CharField(max_length=20, default="v1.0")
    language = models.CharField(
        max_length=10, choices=[("fa", "فارسی"), ("en", "English")], default="fa"
    )

    is_active = models.BooleanField(default=True)
    is_showcase = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.title} ({self.section.get_name_display()})"


# ---------------------------
# UI/UX Projects
# ---------------------------
class UIUXItem(BaseModel):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="uiux_items")
    title = models.CharField(max_length=255)
    figma_url = models.URLField(blank=True, null=True)
    cover = models.ImageField(upload_to="brandbook/uiux/covers/", blank=True, null=True)

    is_active = models.BooleanField(default=True)
    is_showcase = models.BooleanField(default=False)

    started_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"UI/UX: {self.title}"


class UIUXImage(models.Model):
    unique_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    item = models.ForeignKey(UIUXItem, on_delete=models.CASCADE, related_name="gallery")
    image = models.ImageField(upload_to="brandbook/uiux/gallery/")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"UIUXImage for {self.item.title}"


# ---------------------------
# Web Design / Development Projects
# ---------------------------
class WebDesignItem(BaseModel):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="web_items")

    site_url = models.URLField()
    project_name = models.CharField(max_length=255)

    seo_rank = models.PositiveIntegerField(blank=True, null=True)
    total_score = models.PositiveSmallIntegerField(blank=True, null=True)
    issues = models.TextField(blank=True, null=True)
    speed = models.PositiveSmallIntegerField(blank=True, null=True)
    analysis_score = models.PositiveSmallIntegerField(blank=True, null=True)
    needs_review = models.BooleanField(default=False)

    cls = models.DecimalField(max_digits=5, decimal_places=3, blank=True, null=True)
    tbt = models.PositiveIntegerField(blank=True, null=True)
    lcp = models.DecimalField(max_digits=6, decimal_places=2, blank=True, null=True)

    cover = models.ImageField(upload_to="brandbook/web/covers/", blank=True, null=True)
    is_active = models.BooleanField(default=True)
    is_showcase = models.BooleanField(default=False)

    started_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"WEB: {self.project_name}"


class WebDesignImage(models.Model):
    unique_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    item = models.ForeignKey(WebDesignItem, on_delete=models.CASCADE, related_name="gallery")
    image = models.ImageField(upload_to="brandbook/web/gallery/")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"WebDesignImage for {self.item.project_name}"


# ---------------------------
# Writing Section
# ---------------------------
class WritingItem(BaseModel):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="writing_items")

    title = models.CharField(max_length=255)
    pdf = models.FileField(upload_to="brandbook/writing/pdfs/", blank=True, null=True)
    site_overview = models.TextField(blank=True, null=True)
    overview_image = models.ImageField(upload_to="brandbook/writing/overviews/", blank=True, null=True)

    is_active = models.BooleanField(default=True)
    is_showcase = models.BooleanField(default=False)

    started_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"WRITING: {self.title}"


# ---------------------------
# Visual Identity Section
# ---------------------------
class VisualIdentityItem(BaseModel):
    CATEGORY_CHOICES = [
        ("business_card", "طراحی کارت ویزیت"),
        ("pattern", "طراحی پترن"),
        ("product_design", "طراحی محصول"),
        ("logo", "طراحی لوگو"),
        ("brand_assets", "مسکات برند"),
        ("logomotion", "لوگوموشن"),
        ("poster", "پوستر تبلیغاتی"),
        ("stationery", "ست اداری"),
        ("billboard", "بیلبورد"),
        ("storyboard", "استوری‌بورد"),
        ("stickers", "استیکر و ایموجی"),
        ("colors", "رنگ سازمانی"),
        ("gifts", "هدایای تبلیغاتی"),
    ]

    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="visual_items")
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    title = models.CharField(max_length=255, blank=True, null=True)
    design_url = models.URLField(blank=True, null=True)
    preview = models.ImageField(upload_to="brandbook/visual/previews/", blank=True, null=True)
    files = models.JSONField(default=list, blank=True)
    is_active = models.BooleanField(default=True)
    is_showcase = models.BooleanField(default=False)
    started_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"VISUAL: {self.get_category_display()} ({self.company.name})"


# ---------------------------
# Update History
# ---------------------------
class BrandBookUpdate(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.UUIDField()
    content_object = GenericForeignKey("content_type", "object_id")
    note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now)
    cached_title = models.CharField(max_length=255, blank=True, null=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.cached_title or self.content_object} - {self.note or 'بدون توضیح'}"


# ---------------------------
# Signal: Log Deletions Automatically
# ---------------------------
from django.db.models.signals import pre_delete
from django.dispatch import receiver

@receiver(pre_delete)
def log_brandbook_deletions(sender, instance, **kwargs):
    """
    هنگام حذف هر مدل برندبوک، لاگ جدید با note='deleted' و عنوان آبجکت ذخیره شود.
    """
    from django.apps import apps
    from django.contrib.contenttypes.models import ContentType

    brandbook_models = [m.__name__ for m in apps.get_app_config("brandbook").get_models()]
    if sender.__name__ not in brandbook_models:
        return

    try:
        ct = ContentType.objects.get_for_model(sender)

        title = None
        for possible_field in ["title", "name", "project_name"]:
            if hasattr(instance, possible_field):
                title = getattr(instance, possible_field)
                break
        if not title:
            title = str(instance)

        BrandBookUpdate.objects.create(
            content_type=ct,
            object_id=getattr(instance, "unique_id", None),
            note="deleted",
            cached_title=title,
        )
    except Exception as e:
        print("[BrandBookUpdate delete log error]", e)