import re

try:
    import spacy
except ImportError:  # pragma: no cover
    spacy = None


COMMON_SKILLS = {
    "python",
    "java",
    "javascript",
    "typescript",
    "react",
    "fastapi",
    "django",
    "sql",
    "postgresql",
    "docker",
    "git",
    "tailwind",
    "aws",
    "excel",
    "power bi",
    "machine learning",
    "nlp",
    "tensorflow",
    "pytorch",
    "communication",
    "leadership",
}


class NLPService:
    def __init__(self) -> None:
        self.nlp = None
        if spacy:
            try:
                self.nlp = spacy.load("en_core_web_sm")
            except Exception:
                self.nlp = spacy.blank("en")

    def parse_resume(self, text: str) -> dict:
        cleaned_text = text.strip()
        lines = [line.strip() for line in cleaned_text.splitlines() if line.strip()]

        candidate_name = self._extract_name(lines)
        email = self._extract_email(cleaned_text)
        skills = self._extract_skills(cleaned_text)
        education = self._extract_section(lines, ["education", "qualification", "degree"])
        experience = self._extract_section(lines, ["experience", "employment", "work history"])

        return {
            "candidate_name": candidate_name,
            "email": email,
            "skills": skills,
            "education": education,
            "experience": experience,
        }

    def extract_keywords(self, text: str) -> list[str]:
        lowered = text.lower()
        detected = {skill for skill in COMMON_SKILLS if skill in lowered}

        if self.nlp:
            doc = self.nlp(text)
            detected.update(
                token.text.lower()
                for token in doc
                if token.is_alpha and len(token.text) > 3 and token.text.lower() in COMMON_SKILLS
            )

        return sorted(detected)

    def _extract_name(self, lines: list[str]) -> str:
        if not lines:
            return "Unknown Candidate"
        first_line = lines[0]
        if len(first_line.split()) <= 5 and "resume" not in first_line.lower():
            return first_line.title()
        return "Unknown Candidate"

    def _extract_email(self, text: str) -> str | None:
        match = re.search(r"[\w\.-]+@[\w\.-]+\.\w+", text)
        return match.group(0) if match else None

    def _extract_skills(self, text: str) -> list[str]:
        lowered = text.lower()
        skills = [skill.title() for skill in COMMON_SKILLS if skill in lowered]
        return sorted(set(skills))

    def _extract_section(self, lines: list[str], keywords: list[str]) -> list[str]:
        collected: list[str] = []
        for index, line in enumerate(lines):
            if any(keyword in line.lower() for keyword in keywords):
                snippet = lines[index + 1 : index + 4]
                collected.extend(snippet)
        return collected[:3]


nlp_service = NLPService()

