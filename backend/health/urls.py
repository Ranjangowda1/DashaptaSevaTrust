from django.urls import path
from .views import HealthCardCreateView

urlpatterns = [
    path('health-card/', HealthCardCreateView.as_view(), name='health_card_create'),
]
