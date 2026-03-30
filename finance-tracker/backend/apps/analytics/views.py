from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .services import get_monthly_spending, get_category_breakdown, generate_insights, generate_market_trends

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        data = {
            'monthly_spending': get_monthly_spending(user),
            'category_breakdown': get_category_breakdown(user),
            'insights': generate_insights(user),
            'market_trends': generate_market_trends(user)
        }
        return Response(data)
