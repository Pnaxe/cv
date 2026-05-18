from rest_framework.decorators import api_view
from rest_framework.response import Response

from app.schemas.report import JobRecommendationSerializer, ReportsResponseSerializer
from app.services.recommendation_service import recommendation_service
from app.services.report_service import report_service


@api_view(["GET"])
def get_reports(request):
    payload = report_service.build_reports()
    return Response(ReportsResponseSerializer(payload).data)


@api_view(["GET"])
def get_recommendations(request):
    payload = recommendation_service.build_job_recommendations()
    return Response(JobRecommendationSerializer(payload, many=True).data)
