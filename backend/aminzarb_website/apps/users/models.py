import uuid
from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.utils import timezone


class UserManager(BaseUserManager):
    def create_user(self, email, phone_number, password=None, **extra_fields):
        if not email:
            raise ValueError("Users must have an email address")
        email = self.normalize_email(email)
        user = self.model(email=email, phone_number=phone_number, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, phone_number, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("user_type", "super_admin")
        extra_fields.setdefault("email_verified", True)
        return self.create_user(email, phone_number, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    full_name = models.CharField(max_length=255)
    unique_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    phone_number = models.CharField(max_length=20, unique=True)
    email = models.EmailField(unique=True)
    email_verified = models.BooleanField(default=False)
    email_token = models.CharField(max_length=255, blank=True, null=True)
    national_code = models.CharField(max_length=50, unique=True)

    status_choices = [(1, "Active"), (2, "Banned")]
    status = models.IntegerField(choices=status_choices, default=1)

    user_type_choices = [
        ("super_admin", "Super Admin"),
        ("department_manager", "Department Manager"),
        ("project_manager", "Project Manager"),
        ("employee", "Employee"),
        ("client", "Client"),
    ]
    user_type = models.CharField(max_length=20, choices=user_type_choices, default="client")

    access_levels = models.JSONField(default=list, blank=True)

    department = models.ForeignKey(
        "companydepartment.CompanyDepartment",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="users",
    )

    created_at = models.DateTimeField(default=timezone.now)
    last_visit = models.DateTimeField(blank=True, null=True)
    total_time_spent = models.IntegerField(default=0)

    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["phone_number", "full_name"]

    def __str__(self):
        return f"{self.full_name} ({self.email})"

    def has_role(self, *roles):
        return self.user_type in roles
    
    def soft_delete(self, user=None):
        self.is_deleted = True
        self.is_active = False
        self.deleted_at = timezone.now()
        self.save(update_fields=["is_deleted", "is_active", "deleted_at"])

    class Meta:
        verbose_name = "User"
        verbose_name_plural = "Users"
        ordering = ["-created_at"]