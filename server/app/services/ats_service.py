from app.services.nlp_service import nlp_service


class ATSService:
    def calculate_resume_score(self, parsed_resume: dict) -> tuple[float, list[str]]:
        score = 40.0
        suggestions: list[str] = []

        if parsed_resume["candidate_name"] != "Unknown Candidate":
            score += 10
        else:
            suggestions.append("Add your full name clearly at the top of the resume.")

        if parsed_resume["email"]:
            score += 10
        else:
            suggestions.append("Include a professional email address.")

        if parsed_resume["skills"]:
            score += min(len(parsed_resume["skills"]) * 4, 20)
        else:
            suggestions.append("Add a dedicated skills section with relevant technologies.")

        if parsed_resume["experience"]:
            score += 10
        else:
            suggestions.append("Describe your work experience with clear job outcomes.")

        if parsed_resume["education"]:
            score += 10
        else:
            suggestions.append("Include your education or certifications.")

        return min(score, 100.0), suggestions

    def match_resume_to_job(self, resume_skills: list[str], job_description: str) -> dict:
        job_keywords = nlp_service.extract_keywords(job_description)
        resume_skill_set = {skill.lower() for skill in resume_skills}
        matched = sorted(keyword for keyword in job_keywords if keyword.lower() in resume_skill_set)
        missing = sorted(keyword for keyword in job_keywords if keyword.lower() not in resume_skill_set)

        if not job_keywords:
            score = 0.0
        else:
            score = round((len(matched) / len(job_keywords)) * 100, 2)

        suggestions = [
            f"Add evidence for '{keyword}' if you have that experience."
            for keyword in missing[:5]
        ]

        return {
            "score": score,
            "matched_skills": matched,
            "missing_keywords": missing,
            "suggestions": suggestions,
            "job_keywords": job_keywords,
        }


ats_service = ATSService()

