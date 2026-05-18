from app.models.job import Job
from app.services.ats_service import ats_service
from app.utils.helpers import split_csv_field


class JobService:
    def create_job(self, payload: dict) -> dict:
        match_data = ats_service.match_resume_to_job([], payload["description"])
        job = Job(
            title=payload["title"],
            company=payload["company"],
            description=payload["description"],
            required_skills=",".join(match_data["job_keywords"]),
        )
        job.save()

        return {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "description": job.description,
            "required_skills": split_csv_field(job.required_skills),
        }


job_service = JobService()
