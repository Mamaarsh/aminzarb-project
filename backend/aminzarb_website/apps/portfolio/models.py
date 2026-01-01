from django.db import models
from apps.core.models import BaseModel
from apps.companydepartment.models import CompanyDepartment

class Portfolio(BaseModel):
    main_image = models.ImageField(upload_to="portfolio/main_images/", blank=True, null=True)
    title = models.CharField(max_length=255)
    caption = models.CharField(max_length=500, blank=True, null=True)
    full_caption = models.TextField(blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    department = models.ForeignKey(
        CompanyDepartment,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="portfolios"
    )

    class Meta(BaseModel.Meta):
        verbose_name = "Portfolio"
        verbose_name_plural = "Portfolios"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def soft_delete(self, user=None):
        """حذف نرم هماهنگ با BaseModel"""
        self._bypass_moderation = True
        super().soft_delete(user=user)


class PortfolioImage(BaseModel):
    portfolio = models.ForeignKey(
        Portfolio,
        on_delete=models.CASCADE,
        related_name="images"
    )
    image = models.ImageField(upload_to="portfolio/gallery/")

    class Meta(BaseModel.Meta):
        verbose_name = "Portfolio Image"
        verbose_name_plural = "Portfolio Images"

    def __str__(self):
        return f"Image for {self.portfolio.title}"