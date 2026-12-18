from django.contrib import admin
from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token
from clinic import views as v
urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/login/", obtain_auth_token),
    path("api/logout/", v.logout),
    path("api/me/", v.me),
    path("api/patients/", v.patients),
    path("api/patients/<int:pk>/", v.patient),
    path("api/patients/<int:pk>/visits/", v.visit),
    path("api/patients/<int:pk>/visits/<int:visit_id>/", v.visit),
]
