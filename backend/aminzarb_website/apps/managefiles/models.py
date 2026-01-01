from django.db import models
from PIL import Image
import uuid
from django.conf import settings
from apps.core.models import BaseModel

def upload_to(instance, filename):
    return f"uploads/{uuid.uuid4()}-{filename}"

class File(BaseModel):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name="uploaded_files"
    )
    fieldname = models.CharField(max_length=255, blank=True, null=True)
    originalname = models.CharField(max_length=255, blank=True, null=True)
    mimetype = models.CharField(max_length=100, blank=True, null=True)
    path = models.FileField(upload_to=upload_to)
    size = models.BigIntegerField(blank=True, null=True)
    category = models.CharField(max_length=50, blank=True, null=True)
    resize_image = models.BooleanField(default=False, verbose_name="ریسایز تصویر")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "File"
        verbose_name_plural = "Files"

    def __str__(self):
        return self.originalname or str(self.unique_id)

    @property
    def url(self):
        try:
            return self.path.url
        except Exception:
            return None

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.resize_image and self.mimetype and self.mimetype.startswith("image"):
            try:
                img_path = self.path.path
                img = Image.open(img_path)

                max_width = 1920
                if img.width > max_width:
                    ratio = max_width / img.width
                    new_size = (int(img.width * ratio), int(img.height * ratio))
                    img = img.resize(new_size, Image.Resampling.LANCZOS)
                    img.save(img_path, optimize=True, quality=85)

                    self.size = self.path.size
                    super().save(update_fields=["size"])
            except Exception as e:
                print(f"[Resize Error] {e}")

    def soft_delete(self, user=None):
        """Soft delete file."""
        self._bypass_moderation = True
        super().soft_delete(user=user)