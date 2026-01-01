from django.db import models
from django.utils.text import slugify
from django.conf import settings
from apps.companydepartment.models import CompanyDepartment
from apps.core.models import BaseModel
import uuid


class Article(BaseModel):
    """
    مدل مقالات با پشتیبانی از UUID، SoftDelete، Moderation و Logging
    """

    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="articles",
        verbose_name="نویسنده",
    )
    title = models.CharField(max_length=255, verbose_name="عنوان مقاله")

    LANGUAGE_CHOICES = [
        ("fa", "فارسی"),
        ("en", "English"),
    ]
    language = models.CharField(
        max_length=10, choices=LANGUAGE_CHOICES, default="fa", verbose_name="زبان"
    )
    image = models.ImageField(
        upload_to="articles/images/", blank=True, null=True, verbose_name="تصویر مقاله"
    )
    department = models.ForeignKey(
        CompanyDepartment,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="articles",
        verbose_name="دپارتمان مرتبط",
    )
    content = models.TextField(verbose_name="محتوا")
    slug = models.SlugField(max_length=255, unique=True, blank=True)
    read_count = models.PositiveIntegerField(default=0, verbose_name="تعداد بازدید")
    is_featured = models.BooleanField(default=False, verbose_name="ویژه")
    vip = models.BooleanField(default=False, verbose_name="ویژه VIP")

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            self.slug = f"{base_slug}-{uuid.uuid4().hex[:8]}"
        super().save(*args, **kwargs)