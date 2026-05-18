from django.core.management.base import BaseCommand

from app.models import Job, Resume, User


DEMO_USERS = [
    {"full_name": "Panashe Moyo", "username": "admin", "email": "admin@smartresume.local", "role": "admin"},
    {"full_name": "Tariro Ncube", "username": "tariro", "email": "tariro@smartresume.local", "role": "recruiter"},
    {"full_name": "Lerato Molefe", "username": "lerato", "email": "lerato@smartresume.local", "role": "recruiter"},
]

DEMO_JOBS = [
    {
        "title": "Frontend Engineer",
        "company": "Lumin Systems",
        "description": "Build polished React dashboards, reusable UI components, API integrations, and accessible hiring workflows.",
        "required_skills": "React, JavaScript, TypeScript, Tailwind, REST APIs, Accessibility",
    },
    {
        "title": "Backend Engineer",
        "company": "Northstar Labs",
        "description": "Develop Django APIs, PostgreSQL data models, background jobs, authentication, and scalable service integrations.",
        "required_skills": "Python, Django, PostgreSQL, REST APIs, Docker, Testing",
    },
    {
        "title": "Data Analyst",
        "company": "Civic Metrics",
        "description": "Prepare dashboards, analyze recruitment metrics, build SQL reports, and communicate data insights to hiring teams.",
        "required_skills": "SQL, Power BI, Excel, Python, Data Visualization, Reporting",
    },
    {
        "title": "DevOps Engineer",
        "company": "Atlas Cloud",
        "description": "Manage cloud infrastructure, CI/CD pipelines, container deployments, monitoring, and secure release automation.",
        "required_skills": "AWS, Docker, Kubernetes, CI/CD, Linux, Terraform",
    },
    {
        "title": "Product Manager",
        "company": "BrightPath Talent",
        "description": "Own roadmap planning, stakeholder workshops, product discovery, analytics review, and delivery coordination.",
        "required_skills": "Agile, Roadmaps, Communication, Leadership, Analytics, Jira",
    },
    {
        "title": "UX Designer",
        "company": "Design Studio",
        "description": "Create user flows, prototypes, usability studies, and interface designs for recruiter and applicant experiences.",
        "required_skills": "Figma, User Research, Prototyping, Accessibility, Design Systems, Usability Testing",
    },
]

DEMO_RESUMES = [
    {
        "candidate_name": "Amara Dube",
        "email": "amara.dube@example.com",
        "file_name": "amara_dube_frontend_resume.pdf",
        "skills": "React, JavaScript, TypeScript, Tailwind, REST APIs, Accessibility",
        "education": "BSc Computer Science, University of Zimbabwe",
        "experience": "Frontend Engineer at Lumin Systems, 5 years",
        "ats_score": 92.4,
    },
    {
        "candidate_name": "Musa Chikore",
        "email": "musa.chikore@example.com",
        "file_name": "musa_chikore_backend_resume.pdf",
        "skills": "Python, Django, PostgreSQL, REST APIs, Docker, Testing",
        "education": "BSc Software Engineering, Midlands State University",
        "experience": "Backend Engineer at Northstar Labs, 6 years",
        "ats_score": 89.1,
    },
    {
        "candidate_name": "Lerato Khumalo",
        "email": "lerato.khumalo@example.com",
        "file_name": "lerato_khumalo_data_resume.pdf",
        "skills": "SQL, Power BI, Excel, Python, Data Visualization, Reporting",
        "education": "MSc Data Science, University of Cape Town",
        "experience": "Data Analyst at Civic Metrics, 4 years",
        "ats_score": 86.7,
    },
    {
        "candidate_name": "Aiden Moyo",
        "email": "aiden.moyo@example.com",
        "file_name": "aiden_moyo_devops_resume.pdf",
        "skills": "AWS, Docker, Kubernetes, CI/CD, Linux, Terraform",
        "education": "BSc Information Systems, NUST",
        "experience": "DevOps Engineer at Atlas Cloud, 7 years",
        "ats_score": 84.8,
    },
    {
        "candidate_name": "Tariro Ncube",
        "email": "tariro.ncube@example.com",
        "file_name": "tariro_ncube_product_resume.pdf",
        "skills": "Agile, Roadmaps, Communication, Leadership, Analytics, Jira",
        "education": "MBA, Wits Business School",
        "experience": "Product Manager at BrightPath Talent, 5 years",
        "ats_score": 82.9,
    },
    {
        "candidate_name": "Rudo Maseko",
        "email": "rudo.maseko@example.com",
        "file_name": "rudo_maseko_ux_resume.pdf",
        "skills": "Figma, User Research, Prototyping, Accessibility, Design Systems, Usability Testing",
        "education": "BA Interaction Design, University of Johannesburg",
        "experience": "UX Designer at Design Studio, 4 years",
        "ats_score": 81.5,
    },
    {
        "candidate_name": "Kudzai Nyathi",
        "email": "kudzai.nyathi@example.com",
        "file_name": "kudzai_nyathi_fullstack_resume.pdf",
        "skills": "React, Python, Django, PostgreSQL, JavaScript, Testing",
        "education": "BTech Software Development, Harare Institute of Technology",
        "experience": "Full Stack Developer at CodeBridge, 6 years",
        "ats_score": 79.6,
    },
    {
        "candidate_name": "Nomsa Banda",
        "email": "nomsa.banda@example.com",
        "file_name": "nomsa_banda_bi_resume.pdf",
        "skills": "SQL, Power BI, Excel, Data Visualization, Stakeholder Reporting",
        "education": "BCom Information Systems, University of Pretoria",
        "experience": "BI Analyst at DataWorks, 5 years",
        "ats_score": 77.4,
    },
    {
        "candidate_name": "Farai Sithole",
        "email": "farai.sithole@example.com",
        "file_name": "farai_sithole_cloud_resume.pdf",
        "skills": "AWS, Docker, Linux, Monitoring, Terraform, Security",
        "education": "Diploma Network Engineering, TelOne Centre",
        "experience": "Cloud Engineer at SecureStack, 5 years",
        "ats_score": 75.2,
    },
    {
        "candidate_name": "Chipo Gumbo",
        "email": "chipo.gumbo@example.com",
        "file_name": "chipo_gumbo_react_resume.pdf",
        "skills": "React, JavaScript, CSS, REST APIs, Testing Library",
        "education": "BSc Computer Science, University of Namibia",
        "experience": "React Developer at PixelForge, 3 years",
        "ats_score": 73.8,
    },
    {
        "candidate_name": "Blessing Zulu",
        "email": "blessing.zulu@example.com",
        "file_name": "blessing_zulu_scrum_resume.pdf",
        "skills": "Agile, Scrum, Jira, Communication, Risk Management",
        "education": "BA Business Administration, Rhodes University",
        "experience": "Scrum Master at Product Co, 6 years",
        "ats_score": 71.9,
    },
    {
        "candidate_name": "Nyasha Mapfumo",
        "email": "nyasha.mapfumo@example.com",
        "file_name": "nyasha_mapfumo_junior_resume.pdf",
        "skills": "HTML, CSS, JavaScript, React, Git",
        "education": "BSc Information Technology, Africa University",
        "experience": "Junior Frontend Developer at StarterApps, 2 years",
        "ats_score": 68.4,
    },
]


class Command(BaseCommand):
    help = "Populate the database with polished demo data for presentations."

    def handle(self, *args, **options):
        self.stdout.write("Refreshing presentation demo data...")

        for user_data in DEMO_USERS:
            User.objects.update_or_create(
                username=user_data["username"],
                defaults=user_data,
            )

        Job.objects.all().delete()
        Resume.objects.all().delete()

        for job_data in DEMO_JOBS:
            Job.objects.create(**job_data)

        for resume_data in DEMO_RESUMES:
            primary_skill = resume_data["skills"].split(",")[0]
            raw_text = (
                f"{resume_data['candidate_name']} is an experienced candidate with strength in "
                f"{primary_skill}. Skills include {resume_data['skills']}. "
                f"Education: {resume_data['education']}. Experience: {resume_data['experience']}."
            )
            Resume.objects.create(raw_text=raw_text, **resume_data)

        self.stdout.write(
            self.style.SUCCESS(
                f"Demo data ready: {len(DEMO_JOBS)} jobs, {len(DEMO_RESUMES)} resumes, {len(DEMO_USERS)} users."
            )
        )
