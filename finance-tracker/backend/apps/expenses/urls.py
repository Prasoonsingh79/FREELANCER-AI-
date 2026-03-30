from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ExpenseViewSet, ScanReceiptView

router = DefaultRouter()
router.register(r'', ExpenseViewSet, basename='expense')

urlpatterns = [
    path('scan/', ScanReceiptView.as_view(), name='scan-receipt'),
    path('', include(router.urls)),
]
