import mimetypes

from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response

from app.models.job import Job
from app.models.resume import Resume
from app.schemas.resume import MatchScoreResponseSerializer, ResumeUploadResponseSerializer
from app.services.ats_service import ats_service
from app.services.resume_service import resume_service
from app.utils.helpers import split_csv_field


@api_view(["GET"])
def list_resumes(request):
    resumes = Resume.objects.all().order_by('-created_at')
    data = []
    for resume in resumes:
        data.append({
            'id': resume.id,
            'candidate_name': resume.candidate_name,
            'email': resume.email,
            'skills': split_csv_field(resume.skills),
            'education': split_csv_field(resume.education),
            'experience': split_csv_field(resume.experience),
            'ats_score': resume.ats_score,
            'file_name': resume.file_name,
            'cv_url': f"/resumes/{resume.id}/file",
        })
    return Response(data)


@api_view(["GET"])
def open_resume_file(request, resume_id: int):
    resume = get_object_or_404(Resume, id=resume_id)

    if resume.resume_file:
        content_type = mimetypes.guess_type(resume.file_name)[0] or "application/octet-stream"
        return FileResponse(
            resume.resume_file.open("rb"),
            as_attachment=False,
            content_type=content_type,
            filename=resume.file_name,
        )

    fallback_name = f"{resume.file_name or resume.candidate_name}.txt"
    response = HttpResponse(
        resume.raw_text,
        content_type="text/plain; charset=utf-8",
        headers={"Content-Disposition": f'inline; filename="{fallback_name}"'},
    )
    return response


@api_view(["POST"])
@parser_classes([MultiPartParser])
def upload_resume(request):
    upload = request.FILES.get("file")
    if not upload:
        return Response({"detail": "Resume file is required."}, status=status.HTTP_400_BAD_REQUEST)
    if not upload.name.lower().endswith((".pdf", ".docx", ".txt")):
        return Response(
            {"detail": "Only PDF, DOCX, and TXT files are supported."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    payload = resume_service.create_resume(upload)
    return Response(ResumeUploadResponseSerializer(payload).data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
def get_match_score(request, resume_id: int, job_id: int):
    resume = get_object_or_404(Resume, id=resume_id)
    job = get_object_or_404(Job, id=job_id)
    match_data = ats_service.match_resume_to_job(split_csv_field(resume.skills), job.description)
    payload = {
        "resume_id": resume.id,
        "job_id": job.id,
        "candidate_name": resume.candidate_name,
        "job_title": job.title,
        "score": match_data["score"],
        "matched_skills": match_data["matched_skills"],
        "missing_keywords": match_data["missing_keywords"],
        "suggestions": match_data["suggestions"],
    }
    return Response(MatchScoreResponseSerializer(payload).data)
