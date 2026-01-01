from django.db import models
from django.utils import timezone
import uuid
from apps.core.models import BaseModel


class Ad(BaseModel):
    """
    مدل تبلیغات (Ads)
    دارای سیستم Soft Delete و Logging هماهنگ با Moderation
    """

    title = models.CharField(max_length=255, verbose_name="عنوان")
    caption = models.CharField(
        max_length=500, blank=True, null=True, verbose_name="توضیح کوتاه"
    )
    image = models.ImageField(
        upload_to="ads/images/", blank=True, null=True, verbose_name="تصویر تبلیغ"
    )
    link = models.URLField(
        max_length=500, blank=True, null=True, verbose_name="لینک تبلیغ"
    )

    PLACE_CHOICES = [
        ("homepage", "صفحه اصلی"),
        ("sidebar", "سایدبار"),
        ("header", "بالای سایت"),
        ("footer", "پایین سایت"),
        ("other", "سایر"),
    ]
    place = models.CharField(
        max_length=50, choices=PLACE_CHOICES, default="other", verbose_name="محل نمایش"
    )

    class Meta:
        verbose_name = "Ad"
        verbose_name_plural = "Ads"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.title} ({self.get_place_display()})"

    # ============================================================
    # Soft Delete هماهنگ با سیستم Moderation + Activity Log
    # ============================================================
    def soft_delete(self, user=None):
        """
        حذف نرم واقعی (بدون ایجاد درخواست Moderation جدید).
        در زمان حذف، فیلدهای زیر به‌روزرسانی می‌شوند:
          - is_deleted = True
          - deleted_at = زمان فعلی
          - deleted_by = کاربری که عملیات را انجام داده (در صورت وجود)
        """
        self.is_deleted = True
        self.updated_at = timezone.now()
        self.deleted_at = timezone.now()

        if user:
            self.deleted_by = user 

        self.save(update_fields=["is_deleted", "deleted_at", "deleted_by", "updated_at"])