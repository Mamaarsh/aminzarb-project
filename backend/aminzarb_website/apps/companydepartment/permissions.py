from rest_framework import permissions

class IsAdminUserTypeOrReadOnly(permissions.BasePermission):
    """
    فقط ادمین‌ها می‌توانند create/update/delete انجام دهند.
    سایر کاربران فقط GET می‌توانند.
    """

    def has_permission(self, request, view):
        # اگر فقط بخواهد اطلاعات را بخواند
        if request.method in permissions.SAFE_METHODS:
            return True

        # برای ایجاد یا حذف نیاز به ادمین بودن دارد
        user = request.user
        return (
            user
            and user.is_authenticated
            and (getattr(user, "user_type", None) == "admin" or user.is_staff or user.is_superuser)
        )