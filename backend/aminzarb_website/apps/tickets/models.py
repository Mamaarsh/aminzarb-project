from django.db import models
from django.conf import settings
from apps.companydepartment.models import CompanyDepartment
from apps.services.models import Service
import uuid
from apps.core.models import BaseModel


class Ticket(BaseModel):
    PRIORITY_CHOICES = [
        ("low", "کم"),
        ("medium", "متوسط"),
        ("high", "زیاد"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tickets",
        verbose_name="کاربر",
    )
    department = models.ForeignKey(
        CompanyDepartment,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="tickets",
        verbose_name="دپارتمان",
    )
    service = models.ForeignKey(
        Service,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="tickets",
        verbose_name="سرویس",
    )
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default="medium", verbose_name="اولویت")
    title = models.CharField(max_length=255, verbose_name="عنوان")
    message = models.TextField(verbose_name="متن اولیه")
    is_closed = models.BooleanField(default=False, verbose_name="بسته شده")

    def __str__(self):
        return f"{self.title} ({self.user.full_name})"


class TicketMessage(models.Model):
    ticket = models.ForeignKey(Ticket, on_delete=models.CASCADE, related_name="messages", verbose_name="تیکت")
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_ticket_messages",
        verbose_name="ارسال‌کننده",
    )
    message = models.TextField(verbose_name="پیام")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ارسال")
    is_support_reply = models.BooleanField(default=False, verbose_name="پاسخ پشتیبانی")

    def __str__(self):
        return f"Message from {self.sender.email} on {self.ticket.title}"