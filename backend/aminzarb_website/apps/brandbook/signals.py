from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.contrib.contenttypes.models import ContentType

from .models import (
    BrandBookUpdate,
    UIUXItem, UIUXImage,
    WebDesignItem, WebDesignImage,
    WritingItem, VisualIdentityItem
)


def _log_update_for(instance, note: str):
    BrandBookUpdate.objects.create(
        content_type=ContentType.objects.get_for_model(instance.__class__),
        object_id=instance.pk,
        note=note,
    )


# ---------- UI/UX ----------
@receiver(post_save, sender=UIUXItem)
def uiuxitem_saved(sender, instance, created, **kwargs):
    _log_update_for(instance, "created" if created else "updated")


@receiver(post_save, sender=UIUXImage)
def uiuximage_added(sender, instance, created, **kwargs):
    if created:
        _log_update_for(instance.item, "gallery_image_added")


@receiver(post_delete, sender=UIUXImage)
def uiuximage_removed(sender, instance, **kwargs):
    _log_update_for(instance.item, "gallery_image_removed")


# ---------- Web Design ----------
@receiver(post_save, sender=WebDesignItem)
def webdesign_saved(sender, instance, created, **kwargs):
    _log_update_for(instance, "created" if created else "updated")


@receiver(post_save, sender=WebDesignImage)
def webimage_added(sender, instance, created, **kwargs):
    if created:
        _log_update_for(instance.item, "gallery_image_added")


@receiver(post_delete, sender=WebDesignImage)
def webimage_removed(sender, instance, **kwargs):
    _log_update_for(instance.item, "gallery_image_removed")


# ---------- Writing ----------
@receiver(post_save, sender=WritingItem)
def writing_saved(sender, instance, created, **kwargs):
    _log_update_for(instance, "created" if created else "updated")


# ---------- Visual Identity ----------
@receiver(post_save, sender=VisualIdentityItem)
def visual_saved(sender, instance, created, **kwargs):
    _log_update_for(instance, "created" if created else "updated")