from django.urls import path
from users.views import (
    RegisterView,
    ChangePasswordView,
    UpdateProfileView,
    LoginAPIView,
    LogoutAPIView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="auth_register"),
    path("login/", LoginAPIView.as_view(), name="auth_login"),
    path("logout/", LogoutAPIView.as_view(), name="auth_logout"),
    path(
        "change-password/<int:pk>/",
        ChangePasswordView.as_view(),
        name="auth_change_password",
    ),
    path(
        "update-profile/<int:pk>/",
        UpdateProfileView.as_view(),
        name="auth_update_profile",
    ),
]
