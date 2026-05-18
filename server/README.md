# Smart Resume Analyzer Server

## Run locally

1. Create a virtual environment.
2. Install dependencies:
   `pip install -r requirements.txt`
3. Copy `.env.example` to `.env`.
4. Run migrations:
   `python manage.py migrate`
5. Start the API:
   `python manage.py runserver 8001`

## Main endpoints

- `POST /upload-resume`
- `POST /create-job`
- `GET /match-score/{resume_id}/{job_id}`
- `GET /reports`
