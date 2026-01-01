from django.db import models
import uuid
from apps.core.models import BaseModel


class Company(BaseModel):
    """
    Company model with soft delete and logging support.
    """

    name = models.CharField(max_length=255)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    email = models.EmailField(unique=True)
    logo = models.ImageField(upload_to="companies/logos/", blank=True, null=True)
    founded_year = models.PositiveIntegerField(blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    founders = models.TextField(blank=True, null=True)
    industry_category = models.CharField(max_length=255, blank=True, null=True)
    ownership_structure = models.CharField(max_length=255, blank=True, null=True)
    business_areas = models.TextField(blank=True, null=True)
    website = models.URLField(blank=True, null=True)
    linkedin = models.URLField(blank=True, null=True)

    is_featured = models.BooleanField(default=False)
    accept = models.BooleanField(default=False)
    is_email_verified = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} ({self.unique_id})"