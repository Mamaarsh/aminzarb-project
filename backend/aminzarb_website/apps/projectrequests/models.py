from decimal import Decimal
import uuid
from django.conf import settings
from django.db import models
from django.db.models.signals import pre_save
from django.dispatch import receiver
from apps.services.models import Service
from apps.companydepartment.models import CompanyDepartment
from apps.core.models import BaseModel


class ProjectRequest(BaseModel):
    """
    درخواست پروژه از سمت کارفرما (با سیستم چندمرحله‌ای تأیید)
    """

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="project_requests")
    service = models.ForeignKey(Service, on_delete=models.PROTECT, related_name="project_requests")
    department = models.ForeignKey(
        CompanyDepartment, on_delete=models.SET_NULL, null=True, blank=True, related_name="project_requests"
    )

    message = models.TextField()

    deposit_client_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal("0.00"))
    deposit_department_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal("0.00"))
    total_client_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal("0.00"))
    total_department_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal("0.00"))
    deadline_client = models.DateField(null=True, blank=True)
    deadline_department = models.DateField(null=True, blank=True)

    requested_at = models.DateTimeField(auto_now_add=True)
    tickets_requested = models.PositiveIntegerField(default=0)
    final_file = models.FileField(upload_to="projects/final_files/", blank=True, null=True)

    STATUS_CHOICES = [
        ("pending_review", "در انتظار بررسی"),
        ("approved_pm", "تأیید مدیر پروژه"),
        ("approved_department", "تأیید مدیر بخش خدمات"),
        ("needs_changes", "نیازمند اصلاحات"),
        ("in_progress", "در حال انجام"),
        ("qa", "کنترل کیفیت"),
        ("delivered", "تحویل موقت"),
        ("closed", "تحویل نهایی"),
        ("rejected", "رد شده"),
    ]
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="pending_review")

    project_manager = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="managed_projects"
    )

    previous_status = models.CharField(max_length=32, blank=True, null=True)
    rejection_reason = models.TextField(blank=True, null=True)

    def soft_delete(self, user=None):
        """Soft delete with moderation support."""
        self._bypass_moderation = True
        super().soft_delete(user=user)

    def get_status_display_fa(self):
        return dict(self.STATUS_CHOICES).get(self.status, self.status)

    def can_transition(self, user, new_status):
        """کنترل مجوزهای تغییر وضعیت"""
        role = getattr(user, "user_type", None)
        if user.is_superuser or role == "super_admin":
            return True
        if role == "project_manager" and new_status in ["approved_pm", "needs_changes", "rejected"]:
            return True
        if role == "department_manager" and self.status == "approved_pm" and new_status in ["approved_department", "rejected"]:
            return True
        return False

    def save(self, *args, **kwargs):
        if self.pk:
            old = ProjectRequest.objects.filter(pk=self.pk).first()
            if old and old.status != self.status:
                self.previous_status = old.status
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user} | {self.get_status_display_fa()}"


class ProjectRequestLog(models.Model):
    """ثبت لاگ تغییر وضعیت‌ها"""
    project = models.ForeignKey(ProjectRequest, on_delete=models.CASCADE, related_name="logs")
    by_user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    from_status = models.CharField(max_length=32, blank=True, null=True)
    to_status = models.CharField(max_length=32, blank=True, null=True)
    note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"PR#{self.project_id} {self.from_status}→{self.to_status} ({self.by_user or 'system'})"


@receiver(pre_save, sender=ProjectRequest)
def log_project_request_changes(sender, instance, **kwargs):
    """ثبت خودکار تغییر وضعیت یا آپلود فایل نهایی"""
    if not instance.pk:
        return
    try:
        old = ProjectRequest.objects.get(pk=instance.pk)
    except ProjectRequest.DoesNotExist:
        return

    user = instance.project_manager or instance.user

    if old.status != instance.status:
        ProjectRequestLog.objects.create(
            project=instance,
            by_user=user,
            from_status=old.status,
            to_status=instance.status,
            note=f"تغییر وضعیت از '{old.get_status_display_fa()}' به '{instance.get_status_display_fa()}'",
        )

    if old.final_file != instance.final_file and instance.final_file:
        ProjectRequestLog.objects.create(project=instance, by_user=user, note="فایل نهایی پروژه آپلود شد.")