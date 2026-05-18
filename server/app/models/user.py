from django.db import models


class User(models.Model):
    ROLE_CHOICES = (
        ("applicant", "Applicant"),
        ("recruiter", "Recruiter"),
        ("admin", "Admin"),
    )

    full_name = models.CharField(max_length=120)
    username = models.CharField(max_length=30, unique=True, default='')
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=30, choices=ROLE_CHOICES, default="applicant")

    def __str__(self) -> str:
        return f"{self.full_name} ({self.role})"
