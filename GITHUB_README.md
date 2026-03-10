# AI Resume Analyzer - GitHub Ready

## Quick Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn app.main:app --reload --port 8080
```

### Frontend
```bash
cd frontend
npm install
npm start
```

### Environment Variables
Create `backend/.env`:
```
DATABASE_URL=postgresql://postgres:postgre@localhost:5432/resume_analyzer
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Features
✅ Dark/Light Mode Toggle
✅ Modern UI with Logo
✅ Job Portal Search (LinkedIn, Naukri, Internshala, Indeed, Monster, Glassdoor)
✅ AI Resume Analysis
✅ Job Matching
✅ Skill Gap Analysis
✅ ATS Score Checker
✅ Application Tracker

## Tech Stack
- **Backend**: FastAPI, PostgreSQL, spaCy, scikit-learn
- **Frontend**: React, Inline Styles (No Tailwind)
- **Auth**: JWT with OAuth2

## Access
- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- API Docs: http://localhost:8080/docs
