from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from app.models import Job, Resume
from app.schemas.job import JobCreateSerializer, JobResponseSerializer
from app.services.job_service import job_service
from app.utils.helpers import split_csv_field


@api_view(["GET"])
def list_jobs(request):
    jobs = Job.objects.all().order_by('-created_at')
    resumes = list(Resume.objects.all())
    data = []
    for job in jobs:
        required_skills = split_csv_field(job.required_skills)
        matched_resumes = [
            resume for resume in resumes
            if set(required_skills).intersection(split_csv_field(resume.skills))
        ]
        applicants = len(matched_resumes)
        match = round(
            sum(resume.ats_score for resume in matched_resumes) / applicants,
        ) if applicants else 0

        data.append({
            'id': job.id,
            'title': job.title,
            'company': job.company,
            'status': 'Active' if applicants else 'Review',
            'applicants': applicants,
            'match': match,
            'required_skills': required_skills,
        })
    return Response(data)


@api_view(["POST"])
def create_job(request):
    serializer = JobCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    payload = job_service.create_job(serializer.validated_data)
    return Response(JobResponseSerializer(payload).data, status=status.HTTP_201_CREATED)
