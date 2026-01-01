from rest_framework import permissions

class IsAdminUserTypeOrReadOnly(permissions.BasePermission):
    """
    فقط کاربرانی که user_type = 'admin' دارند می‌توانند create/update/delete کنند.
    سایر کاربران فقط GET (خواندن) دارند.
    """

    def has_permission(self, request, view):
        # اجازه برای درخواست‌های فقط خواندنی
        if request.method in permissions.SAFE_METHODS:
            return True

        # برای سایر متدها (POST, PUT, PATCH, DELETE) بررسی کن آیا کاربر ادمین است
        user = request.user
        return (
            user
            and user.is_authenticated
            and (user.user_type == "admin" or user.is_staff or user.is_superuser)
        )
