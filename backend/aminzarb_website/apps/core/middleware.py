from threading import local

_user_ctx = local()

def get_current_user():
    return getattr(_user_ctx, "user", None)

class CurrentUserMiddleware:
    """کاربر جاری را روی thread local نگه می‌دارد."""
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        _user_ctx.user = getattr(request, "user", None)
        response = self.get_response(request)
        _user_ctx.user = None
        return response