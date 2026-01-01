from threading import local
from contextlib import contextmanager

from django.contrib.auth import get_user_model
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver

from apps.core.middleware import get_current_user
from .models import SystemActivityLog

User = get_user_model()

# ============================================================
# Suppression System (برای جلوگیری از ثبت لاگ‌های ناخواسته)
# ============================================================
_log_ctx = local()

def _get_suppress() -> bool:
    """بررسی وضعیت suppress برای thread فعلی"""
    return getattr(_log_ctx, "suppress", False)

def _set_suppress(value: bool):
    """تنظیم مقدار suppress برای thread فعلی"""
    _log_ctx.suppress = value

@contextmanager
def suppress_activity_log():
    """
    Context Manager برای جلوگیری موقت از ثبت لاگ‌ها
    (در هنگام Approve/Reject در Admin استفاده می‌شود)
    """
    old = _get_suppress()
    _set_suppress(True)
    try:
        yield
    finally:
        _set_suppress(old)

suppress_logs = suppress_activity_log

# ============================================================
# Helper Functions
# ============================================================

IGNORED_MODELS = {
    "SystemActivityLog", "ModerationRequest", "ContentType",
    "Session", "Permission", "LogEntry"
}

def _actor(instance):
    """
    استخراج کاربری که اکشن را انجام داده (از middleware یا instance)
    """
    return getattr(instance, "_action_user", None) or get_current_user()

# ============================================================
# Signal Handlers
# ============================================================
@receiver(post_save)
def on_create_update(sender, instance, created, **kwargs):
    """
    جلوگیری از ثبت خودکار لاگ در همه مدل‌ها (چون سیستم ما خودش مدیریت می‌کند)
    """
    if sender.__name__ in IGNORED_MODELS or _get_suppress():
        return


    return

@receiver(post_delete)
def on_delete(sender, instance, **kwargs):
    """
    جلوگیری از ثبت لاگ خودکار هنگام حذف
    """
    if sender.__name__ in IGNORED_MODELS or _get_suppress():
        return

    return