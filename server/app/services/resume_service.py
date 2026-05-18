from app.models.resume import Resume
from app.services.ats_service import ats_service
from app.services.nlp_service import nlp_service
from app.utils.file_parser import extract_text_from_upload
from app.utils.helpers import split_csv_field
from django.core.files.base import ContentFile


class ResumeService:
    def create_resume(self, upload) -> dict:
        content = upload.read()
        raw_text = extract_text_from_upload(upload.name, content)
        parsed = nlp_service.parse_resume(raw_text)
        ats_score, suggestions = ats_service.calculate_resume_score(parsed)

        resume = Resume(
            file_name=upload.name,
            candidate_name=parsed["candidate_name"],
            email=parsed["email"],
            raw_text=raw_text,
            skills=",".join(parsed["skills"]),
            education=",".join(parsed["education"]),
            experience=",".join(parsed["experience"]),
            ats_score=ats_score,
        )
        resume.resume_file.save(upload.name, ContentFile(content), save=False)
        resume.save()

        return {
            "id": resume.id,
            "file_name": resume.file_name,
            "cv_url": f"/resumes/{resume.id}/file",
            "candidate_name": resume.candidate_name,
            "email": resume.email,
            "skills": split_csv_field(resume.skills),
            "education": split_csv_field(resume.education),
            "experience": split_csv_field(resume.experience),
            "ats_score": resume.ats_score,
            "suggestions": suggestions,
        }


resume_service = ResumeService()
