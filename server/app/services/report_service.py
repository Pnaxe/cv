from collections import Counter
from django.db.models import Avg

from app.models.job import Job
from app.models.resume import Resume
from app.utils.helpers import split_csv_field


class ReportService:
    def build_reports(self) -> dict:
        resumes = list(Resume.objects.all())
        total_jobs = Job.objects.count()
        average_ats_score = Resume.objects.aggregate(avg_score=Avg("ats_score")).get("avg_score") or 0.0

        skill_counter: Counter[str] = Counter()
        for resume in resumes:
            skill_counter.update(split_csv_field(resume.skills))

        return {
            "total_resumes": len(resumes),
            "total_jobs": total_jobs,
            "average_ats_score": round(float(average_ats_score), 2),
            "top_skills": [skill for skill, _ in skill_counter.most_common(5)],
        }


report_service = ReportService()
