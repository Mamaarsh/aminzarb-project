from rest_framework.permissions import BasePermission, SAFE_METHODS


# ============================================================
# اجازه فقط برای Admin-level users (با Read-only برای بقیه)
# ============================================================
class IsAdminUserTypeOrReadOnly(BasePermission):
    """
    - GET/HEAD/OPTIONS → برای همه مجاز
    - POST/PUT/PATCH/DELETE → فقط برای admin یا super_admin یا staff
    """
    message = "دسترسی فقط برای مدیران مجاز است. سایر کاربران فقط می‌توانند مشاهده کنند."

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        if not user or not user.is_authenticated:
            return False
        user_type = getattr(user, "user_type", "").lower()
        return bool(
            user.is_superuser
            or user.is_staff
            or user_type in ["admin", "super_admin"]
        )


# ============================================================
# فقط برای SuperAdmins
# ============================================================
class IsSuperAdmin(BasePermission):
    """
    فقط کاربرانی با user_type='super_admin' یا is_superuser=True
    """
    message = "دسترسی فقط برای سوپرادمین‌ها مجاز است."

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and (user.is_superuser or getattr(user, "user_type", "") == "super_admin")
        )


# ============================================================
# سوپرادمین یا فقط خواندن
# ============================================================
class IsSuperAdminOrReadOnly(BasePermission):
    """
    فقط سوپرادمین می‌تواند عملیات نوشتن انجام دهد،
    ولی همه می‌توانند داده‌ها را مشاهده کنند.
    """
    message = "فقط سوپرادمین می‌تواند تغییر ایجاد کند."

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and (user.is_superuser or getattr(user, "user_type", "") == "super_admin")
        )


# ============================================================
# ادمین یا خود کاربر (برای UserViewSet)
# ============================================================
class IsAdminOrSelf(BasePermission):
    """
    فقط خود کاربر یا ادمین اجازه دسترسی دارد.
    در غیر این صورت Forbidden.
    """
    message = "فقط خود کاربر یا ادمین می‌تواند این داده را مشاهده یا تغییر دهد."

    def has_object_permission(self, request, view, obj):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser or user.is_staff or getattr(user, "user_type", "") in ["admin", "super_admin"]:
            return True
        return obj == user