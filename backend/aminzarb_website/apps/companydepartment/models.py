from django.db import models
import uuid
from apps.core.models import BaseModel

class CompanyDepartment(BaseModel):
    name_en = models.CharField(max_length=255, unique=True)
    name_fa = models.CharField(max_length=255, unique=True)
    department_type = models.CharField(max_length=255, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    logo = models.ImageField(upload_to="departments/logos/", blank=True, null=True)
    banner = models.ImageField(upload_to="departments/banners/", blank=True, null=True)
    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name_fa} ({self.name_en})"