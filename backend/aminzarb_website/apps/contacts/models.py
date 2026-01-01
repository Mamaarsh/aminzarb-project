from django.db import models
from django.conf import settings
from apps.core.models import BaseModel
from django.utils.timezone import localtime

class ContactMessage(BaseModel):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="contact_messages",
        verbose_name="کاربر",
    )
    full_name = models.CharField(max_length=255, verbose_name="نام کامل")
    email = models.EmailField(verbose_name="ایمیل")
    phone = models.CharField(max_length=50, blank=True, null=True, verbose_name="شماره تماس")
    message = models.TextField(verbose_name="متن پیام")
    is_featured = models.BooleanField(default=False, verbose_name="ویژه")

    class Meta(BaseModel.Meta):
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.full_name} - {self.email}"

    @property
    def user_created_here(self):
        """
        تشخیص اینکه آیا این پیام باعث ساخت خودکار کاربر شده است.
        مقایسه: تاریخ ایجاد پیام == تاریخ ایجاد یوزر
        """
        if not self.user:
            return False

        if not getattr(self.user, "created_at", None):
            return False

        msg_date = localtime(self.created_at).date()
        user_date = localtime(self.user.created_at).date()

        return msg_date == user_date