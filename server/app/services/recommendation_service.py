from app.models.job import Job
from app.models.resume import Resume
from app.services.ats_service import ats_service
from app.utils.helpers import split_csv_field


class RecommendationService:
    def build_job_recommendations(self) -> list[dict]:
        jobs = list(Job.objects.order_by("-created_at"))
        resumes = list(Resume.objects.order_by("-ats_score", "-created_at"))
        recommendations: list[dict] = []

        for job in jobs:
            ranked_candidates = []

            for resume in resumes:
                match_data = ats_service.match_resume_to_job(split_csv_field(resume.skills), job.description)
                recommendation_score = round((match_data["score"] * 0.7) + (resume.ats_score * 0.3), 2)
                ranked_candidates.append(
                    {
                        "resume_id": resume.id,
                        "candidate_name": resume.candidate_name,
                        "email": resume.email,
                        "ats_score": resume.ats_score,
                        "match_score": match_data["score"],
                        "recommendation_score": recommendation_score,
                        "matched_skills": match_data["matched_skills"],
                        "missing_keywords": match_data["missing_keywords"],
                    }
                )

            ranked_candidates.sort(key=lambda candidate: candidate["recommendation_score"], reverse=True)
            recommendations.append(
                {
                    "job_id": job.id,
                    "job_title": job.title,
                    "company": job.company,
                    "best_candidate": ranked_candidates[0] if ranked_candidates else None,
                    "candidates": ranked_candidates[:5],
                }
            )

        return recommendations


recommendation_service = RecommendationService()
