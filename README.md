# AI Resume Analyzer and Job Matching Platform

A production-ready platform for AI-powered resume analysis and job matching using FastAPI, React, PostgreSQL, and Machine Learning.

## Features

### Backend (FastAPI)
- **Authentication**: OAuth2 with JWT tokens (access + refresh tokens)
- **Resume Upload**: PDF/DOCX support with text extraction
- **AI Analysis**: NLP-based skill, education, and experience extraction
- **Job Matching**: TF-IDF vectorization with cosine similarity
- **Security**: Bcrypt password hashing, JWT bearer tokens
- **Database**: PostgreSQL with SQLAlchemy ORM

### Frontend (React)
- **User Authentication**: Login/Register pages
- **Dashboard**: Overview of resumes and jobs
- **Resume Upload**: Drag-and-drop file upload with analysis
- **Job Listings**: Browse and post jobs
- **AI Matching**: View top matching jobs with similarity scores

### AI/ML Features
- **NLP**: spaCy for text processing
- **TF-IDF**: Scikit-learn for document vectorization
- **Cosine Similarity**: Match resumes to job descriptions
- **Skill Extraction**: Automated skill detection from resumes
- **Education Parsing**: Extract education details
- **Experience Analysis**: Identify work experience

## Tech Stack

### Backend
- Python 3.11
- FastAPI
- PostgreSQL
- SQLAlchemy
- JWT (python-jose)
- Bcrypt (passlib)
- spaCy
- scikit-learn
- PyPDF2
- python-docx

### Frontend
- React 18
- React Router
- Axios
- CSS-in-JS

### DevOps
- Docker
- Docker Compose
- Nginx

## Project Structure

```
ai-ml-mini-project/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py          # Authentication endpoints
│   │   │   ├── resume.py        # Resume upload endpoints
│   │   │   ├── jobs.py          # Job management endpoints
│   │   │   └── match.py         # Job matching endpoints
│   │   ├── core/
│   │   │   ├── config.py        # Configuration
│   │   │   ├── database.py      # Database connection
│   │   │   └── security.py      # JWT & password hashing
│   │   ├── models/
│   │   │   └── models.py        # SQLAlchemy models
│   │   ├── schemas/
│   │   │   └── schemas.py       # Pydantic schemas
│   │   ├── services/
│   │   │   ├── resume_parser.py # Resume text extraction
│   │   │   └── job_matcher.py   # AI matching engine
│   │   └── main.py              # FastAPI application
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── UploadResume.js
│   │   │   ├── JobListings.js
│   │   │   └── MatchResults.js
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml
```

## Installation & Setup

### Prerequisites
- Docker & Docker Compose
- OR Python 3.11+ and Node.js 18+

### Option 1: Docker (Recommended)

1. **Clone the repository**
```bash
cd "d:\ai ml mini project"
```

2. **Create environment file**
```bash
cp backend/.env.example backend/.env
```

3. **Build and run with Docker Compose**
```bash
docker-compose up --build
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Option 2: Manual Setup

#### Backend Setup

1. **Create virtual environment**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

3. **Setup PostgreSQL**
- Install PostgreSQL
- Create database: `resume_analyzer`
- Update `.env` file with database credentials

4. **Create .env file**
```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resume_analyzer
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
```

5. **Run the backend**
```bash
uvicorn app.main:app --reload
```

#### Frontend Setup

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Create .env file**
```bash
REACT_APP_API_URL=http://localhost:8000
```

3. **Run the frontend**
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login (returns JWT tokens)
- `GET /auth/me` - Get current user

### Resume
- `POST /resume/upload` - Upload resume (PDF/DOCX)
- `GET /resume/list` - List user's resumes
- `GET /resume/{id}` - Get resume details

### Jobs
- `POST /jobs/create` - Create job posting
- `GET /jobs/list` - List all jobs
- `GET /jobs/{id}` - Get job details
- `DELETE /jobs/{id}` - Delete job

### Matching
- `GET /match/jobs/{resume_id}` - Match resume to jobs
- `GET /match/history/{resume_id}` - Get match history

## Usage Guide

### 1. Register & Login
- Navigate to http://localhost:3000
- Click "Register" and create an account
- Login with your credentials

### 2. Upload Resume
- Go to "Upload Resume" from dashboard
- Select a PDF or DOCX file
- View extracted skills, education, and experience

### 3. Browse Jobs
- Navigate to "Job Listings"
- View available jobs
- Post new jobs (optional)

### 4. Find Matches
- Go to "AI Matches"
- Select your uploaded resume
- View top matching jobs with similarity scores

## Security Features

- **Password Hashing**: Bcrypt with salt
- **JWT Tokens**: Access tokens (30 min) + Refresh tokens (7 days)
- **OAuth2**: Industry-standard authentication
- **CORS**: Configured for frontend-backend communication
- **File Validation**: Only PDF/DOCX allowed
- **SQL Injection Protection**: SQLAlchemy ORM

## AI/ML Pipeline

1. **Text Extraction**: PyPDF2/python-docx extract text from files
2. **Preprocessing**: Clean and normalize text
3. **Feature Extraction**: TF-IDF vectorization (1000 features, bigrams)
4. **Similarity Calculation**: Cosine similarity between resume and job vectors
5. **Ranking**: Sort jobs by match score (0-100%)

## Database Schema

### Users Table
- id, email, hashed_password, full_name, created_at

### Resumes Table
- id, user_id, filename, file_path, extracted_text, skills, education, experience, created_at

### Jobs Table
- id, user_id, title, company, description, requirements, location, created_at

### Job Matches Table
- id, resume_id, job_id, match_score, created_at

## Environment Variables

### Backend
- `DATABASE_URL`: PostgreSQL connection string
- `SECRET_KEY`: JWT secret key (use `openssl rand -hex 32`)
- `ALGORITHM`: JWT algorithm (HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration (30)
- `REFRESH_TOKEN_EXPIRE_DAYS`: Refresh token expiration (7)

### Frontend
- `REACT_APP_API_URL`: Backend API URL

## Testing

### Test Authentication
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","full_name":"Test User"}'
```

### Test Resume Upload
```bash
curl -X POST http://localhost:8000/resume/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@resume.pdf"
```

## Production Deployment

1. **Update SECRET_KEY**: Generate secure key
2. **Configure CORS**: Update allowed origins
3. **Use HTTPS**: Setup SSL certificates
4. **Database**: Use managed PostgreSQL (AWS RDS, etc.)
5. **File Storage**: Use S3 or similar for resume storage
6. **Environment Variables**: Use secrets management
7. **Monitoring**: Add logging and monitoring tools

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify database exists

### spaCy Model Not Found
```bash
python -m spacy download en_core_web_sm
```

### CORS Error
- Check CORS settings in backend/app/main.py
- Verify frontend URL in allow_origins

### File Upload Error
- Check file size limits
- Verify uploads directory exists
- Ensure proper file permissions

## Future Enhancements

- [ ] Email notifications for job matches
- [ ] Advanced NLP with transformers (BERT)
- [ ] Resume templates and builder
- [ ] Company profiles
- [ ] Application tracking
- [ ] Interview scheduling
- [ ] Skills assessment tests
- [ ] Salary insights
- [ ] Mobile app

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.
