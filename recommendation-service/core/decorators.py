import jwt
from functools import wraps
from django.http import JsonResponse
from django.conf import settings

def authenticate_token(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        token = request.COOKIES.get('auth')
        if token is None:
            return JsonResponse({'errors': [{'msg': 'Unauthorized'}]}, status=401)

        try:
            decoded = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
            request.JWTUser = decoded
        except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
            return JsonResponse({'errors': [{'msg': 'Unauthorizedgg'}]}, status=403)

        return view_func(request, *args, **kwargs)
    return _wrapped_view


def is_admin(view_func):
    @wraps(view_func)
    def _wrapped_view(request, *args, **kwargs):
        if not hasattr(request, 'JWTUser'):
            return JsonResponse({'errors': [{'msg': 'Unauthorized'}]}, status=401)
        if not request.JWTUser.get('isAdmin'):
            return JsonResponse({'errors': [{'msg': 'Unauthorized'}]}, status=403)
        return view_func(request, *args, **kwargs)
    return _wrapped_view
