from django.db import models
from apps.companydepartment.models import CompanyDepartment
from apps.core.models import BaseModel

class Service(BaseModel):
    name = models.CharField(max_length=255, verbose_name="نام خدمت")

    image_main = models.ImageField(upload_to="services/main/", blank=True, null=True)
    image_head = models.ImageField(upload_to="services/head/", blank=True, null=True)
    image_dec = models.ImageField(upload_to="services/desc/", blank=True, null=True)

    short_description = models.CharField(max_length=500, blank=True, null=True)
    full_description = models.TextField(blank=True, null=True)

    LANGUAGE_CHOICES = [("fa", "فارسی"), ("en", "English")]
    language = models.CharField(max_length=10, choices=LANGUAGE_CHOICES, default="fa")

    department = models.ForeignKey(
        CompanyDepartment, on_delete=models.SET_NULL, null=True, blank=True, related_name="services"
    )

    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name}"


class ServiceImage(BaseModel):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="services/gallery/")


class ServiceFeature(BaseModel):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="features")
    title = models.CharField(max_length=255)


class ServiceWorkStep(BaseModel):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="work_steps")
    title = models.CharField(max_length=255)
    caption = models.TextField()
    logo = models.ImageField(upload_to="services/workstep/", blank=True, null=True)


class ServiceMiniCaption(BaseModel):
    service = models.OneToOneField(Service, on_delete=models.CASCADE, related_name="mini_caption")
    title = models.CharField(max_length=255)
    caption = models.TextField()
    image = models.ImageField(upload_to="services/minicaption/", blank=True, null=True)


class ServiceDescription(BaseModel):
    service = models.OneToOneField(Service, on_delete=models.CASCADE, related_name="description_detail")
    title = models.CharField(max_length=255)
    dec = models.TextField()