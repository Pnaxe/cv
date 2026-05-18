# Smart Resume Analyzer and ATS Optimizer

Beginner-friendly full-stack starter built with:

- `client/` for React + Tailwind CSS
- `server/` for Django REST Framework + PostgreSQL

## Project structure

```text
CV/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── ...
└── server/
    └── app/
        ├── routes/
        ├── services/
        ├── models/
        ├── schemas/
        └── utils/
```

## Backend setup

```bash
cd server
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py runserver 8001
```

## Frontend setup

```bash
cd client
npm install
copy .env.example .env
npm run dev
```

## Included endpoints

- `POST /upload-resume`
- `POST /create-job`
- `GET /match-score/{resume_id}/{job_id}`
- `GET /reports`

## Notes

- Resume parsing supports `PDF`, `DOCX`, and `TXT`.
- The NLP layer uses simple spaCy-backed keyword extraction with beginner-friendly heuristics.
- The frontend already calls the backend and shows ATS score, match score, and admin report data.
