from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("app", "0003_message"),
    ]

    operations = [
        migrations.AddField(
            model_name="resume",
            name="resume_file",
            field=models.FileField(blank=True, null=True, upload_to="resumes/"),
        ),
    ]

