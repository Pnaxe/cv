from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Job",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=150)),
                ("company", models.CharField(max_length=150)),
                ("description", models.TextField()),
                ("required_skills", models.TextField(blank=True, default="")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="Resume",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("file_name", models.CharField(max_length=255)),
                ("candidate_name", models.CharField(default="Unknown Candidate", max_length=150)),
                ("email", models.EmailField(blank=True, max_length=254, null=True)),
                ("raw_text", models.TextField()),
                ("skills", models.TextField(blank=True, default="")),
                ("education", models.TextField(blank=True, default="")),
                ("experience", models.TextField(blank=True, default="")),
                ("ats_score", models.FloatField(default=0.0)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="User",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("full_name", models.CharField(max_length=120)),
                ("email", models.EmailField(max_length=254, unique=True)),
                ("role", models.CharField(choices=[("applicant", "Applicant"), ("recruiter", "Recruiter"), ("admin", "Admin")], default="applicant", max_length=30)),
            ],
        ),
    ]

