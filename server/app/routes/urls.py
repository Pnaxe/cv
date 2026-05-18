from django.http import JsonResponse
from django.urls import path

from app.routes.jobs import create_job, list_jobs
from app.routes.messages import send_message, list_messages
from app.routes.reports import get_recommendations, get_reports
from app.routes.resumes import get_match_score, list_resumes, open_resume_file, upload_resume


def health_check(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health_check, name="health"),
    path("upload-resume", upload_resume, name="upload_resume"),
    path("resumes", list_resumes, name="list_resumes"),
    path("resumes/<int:resume_id>/file", open_resume_file, name="open_resume_file"),
    path("jobs", list_jobs, name="list_jobs"),
    path("create-job", create_job, name="create_job"),
    path("send-message", send_message, name="send_message"),
    path("messages", list_messages, name="list_messages"),
    path("match-score/<int:resume_id>/<int:job_id>", get_match_score, name="get_match_score"),
    path("reports", get_reports, name="get_reports"),
    path("recommendations", get_recommendations, name="get_recommendations"),
]
