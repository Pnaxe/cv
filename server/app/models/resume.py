from django.db import models


class Resume(models.Model):
    file_name = models.CharField(max_length=255)
    resume_file = models.FileField(upload_to="resumes/", blank=True, null=True)
    candidate_name = models.CharField(max_length=150, default="Unknown Candidate")
    email = models.EmailField(blank=True, null=True)
    raw_text = models.TextField()
    skills = models.TextField(blank=True, default="")
    education = models.TextField(blank=True, default="")
    experience = models.TextField(blank=True, default="")
    ats_score = models.FloatField(default=0.0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.candidate_name
