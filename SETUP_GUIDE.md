# Setup and Deployment Guide

## Quick Start (Docker - Recommended)

### Windows
```cmd
start.bat
```

### Linux/Mac
```bash
chmod +x start.sh
./start.sh
```

## Manual Setup Guide

### 1. Backend Setup (Python/FastAPI)

#### Step 1: Install Python Dependencies
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

#### Step 2: Download spaCy Model
```bash
python -m spacy download en_core_web_sm
```

#### Step 3: Setup PostgreSQL Database
```bash
# Install PostgreSQL (if not installed)
# Windows: Download from https://www.postgresql.org/download/windows/
# Mac: brew install postgresql
# Linux: sudo apt-get install postgresql

# Create database
psql -U postgres
CREATE DATABASE resume_analyzer;
\q
```

#### Step 4: Configure Environment
```bash
# Copy example env file
cp .env.example .env

# Edit .env with your settings
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/resume_analyzer
SECRET_KEY=your-secret-key-generate-with-openssl-rand-hex-32
```

#### Step 5: Run Backend
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: http://localhost:8000

### 2. Frontend Setup (React)

#### Step 1: Install Node.js Dependencies
```bash
cd frontend
npm install
```

#### Step 2: Configure Environment
```bash
# Create .env file
echo "REACT_APP_API_URL=http://localhost:8000" > .env
```

#### Step 3: Run Frontend
```bash
npm start
```

Frontend will be available at: http://localhost:3000

## Docker Deployment

### Build and Run
```bash
# Build images
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Individual Service Management
```bash
# Restart backend only
docker-compose restart backend

# View backend logs
docker-compose logs -f backend

# Access database
docker-compose exec db psql -U postgres -d resume_analyzer
```

## Production Deployment

### 1. AWS Deployment

#### Backend (EC2 + RDS)
```bash
# Launch EC2 instance (Ubuntu 22.04)
# Install Docker
sudo apt-get update
sudo apt-get install docker.io docker-compose

# Clone repository
git clone <your-repo>
cd ai-ml-mini-project

# Setup RDS PostgreSQL
# Update docker-compose.yml with RDS endpoint

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

#### Frontend (S3 + CloudFront)
```bash
# Build production bundle
cd frontend
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name

# Configure CloudFront distribution
```

### 2. Heroku Deployment

#### Backend
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create resume-analyzer-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set SECRET_KEY=your-secret-key
heroku config:set ALGORITHM=HS256

# Deploy
git subtree push --prefix backend heroku main
```

#### Frontend
```bash
# Create frontend app
heroku create resume-analyzer-frontend

# Set buildpack
heroku buildpacks:set mars/create-react-app

# Deploy
git subtree push --prefix frontend heroku main
```

### 3. DigitalOcean Deployment

```bash
# Create Droplet (Ubuntu 22.04)
# SSH into droplet
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Clone and deploy
git clone <your-repo>
cd ai-ml-mini-project
docker-compose up -d
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
SECRET_KEY=generate-with-openssl-rand-hex-32
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000
```

## Database Migrations

### Create Tables
```bash
# Tables are auto-created on first run
# Or manually:
docker-compose exec backend python -c "from app.core.database import engine, Base; from app.models.models import *; Base.metadata.create_all(bind=engine)"
```

### Backup Database
```bash
# Docker
docker-compose exec db pg_dump -U postgres resume_analyzer > backup.sql

# Restore
docker-compose exec -T db psql -U postgres resume_analyzer < backup.sql
```

## Testing

### Backend Tests
```bash
cd backend
pytest test_main.py -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

### API Testing with curl

#### Register User
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepass123",
    "full_name": "John Doe"
  }'
```

#### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=user@example.com&password=securepass123"
```

#### Upload Resume
```bash
curl -X POST http://localhost:8000/resume/upload \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "file=@/path/to/resume.pdf"
```

#### Create Job
```bash
curl -X POST http://localhost:8000/jobs/create \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Software Engineer",
    "company": "Tech Corp",
    "description": "Looking for Python developer",
    "requirements": "Python, FastAPI, PostgreSQL",
    "location": "Remote"
  }'
```

#### Match Jobs
```bash
curl -X GET http://localhost:8000/match/jobs/1?top_n=5 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Monitoring and Logs

### Docker Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Application Logs
```bash
# Backend logs
tail -f backend/app.log

# Frontend logs (browser console)
# Open browser DevTools (F12)
```

## Performance Optimization

### Backend
- Use Redis for caching
- Implement connection pooling
- Add database indexes
- Use async operations

### Frontend
- Enable code splitting
- Optimize images
- Use CDN for static assets
- Implement lazy loading

### Database
```sql
-- Add indexes for better performance
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_jobs_created_at ON jobs(created_at);
CREATE INDEX idx_job_matches_resume_id ON job_matches(resume_id);
CREATE INDEX idx_job_matches_score ON job_matches(match_score);
```

## Security Checklist

- [ ] Change default SECRET_KEY
- [ ] Use strong database passwords
- [ ] Enable HTTPS in production
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Enable SQL injection protection
- [ ] Implement file upload limits
- [ ] Use environment variables for secrets
- [ ] Regular security updates

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
```

### Database Connection Error
```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart database
docker-compose restart db

# Check logs
docker-compose logs db
```

### spaCy Model Error
```bash
# Download model
python -m spacy download en_core_web_sm

# Or in Docker
docker-compose exec backend python -m spacy download en_core_web_sm
```

### CORS Error
- Check backend CORS settings in `app/main.py`
- Verify frontend URL in `allow_origins`
- Clear browser cache

## Maintenance

### Update Dependencies
```bash
# Backend
pip install --upgrade -r requirements.txt

# Frontend
npm update
```

### Clean Docker
```bash
# Remove unused containers
docker system prune -a

# Remove volumes
docker-compose down -v
```

## Support

For issues and questions:
1. Check logs: `docker-compose logs -f`
2. Review API docs: http://localhost:8000/docs
3. Check database: `docker-compose exec db psql -U postgres resume_analyzer`
4. Verify environment variables
5. Create GitHub issue with error details
