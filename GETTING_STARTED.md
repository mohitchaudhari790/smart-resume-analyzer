# Getting Started Guide

Welcome to the AI Resume Analyzer and Job Matching Platform! This guide will help you get up and running quickly.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [First Time Setup](#first-time-setup)
3. [Using the Platform](#using-the-platform)
4. [Common Tasks](#common-tasks)
5. [Troubleshooting](#troubleshooting)
6. [Next Steps](#next-steps)

---

## 🚀 Quick Start

### Option 1: Docker (Easiest - Recommended)

**Windows:**
```cmd
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

That's it! The platform will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Option 2: Manual Setup

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed manual installation instructions.

---

## 🎯 First Time Setup

### 1. Access the Application

Open your browser and go to: **http://localhost:3000**

### 2. Create an Account

1. Click **"Register"** on the login page
2. Fill in your details:
   - Full Name (optional)
   - Email address
   - Password (minimum 6 characters)
3. Click **"Register"**
4. You'll be redirected to the login page

### 3. Login

1. Enter your email and password
2. Click **"Login"**
3. You'll be taken to the Dashboard

---

## 💼 Using the Platform

### Dashboard Overview

After logging in, you'll see the main dashboard with three main sections:

1. **📄 Upload Resume** - Upload and analyze your resume
2. **💼 Job Listings** - Browse and post jobs
3. **🎯 AI Matches** - Find matching jobs for your resume

### Upload Your First Resume

1. Click **"Upload Resume"** from the dashboard
2. Click **"Choose File"** and select your resume (PDF or DOCX)
3. Click **"Upload & Analyze"**
4. Wait for the AI to analyze your resume
5. View extracted information:
   - Skills detected
   - Education details
   - Experience summary

**Supported Formats:**
- PDF (.pdf)
- Microsoft Word (.docx)

**Tips:**
- Use a well-formatted resume for best results
- Include clear sections for skills, education, and experience
- File size limit: 10 MB

### Browse Jobs

1. Click **"Job Listings"** from the dashboard
2. Browse available job postings
3. View job details including:
   - Job title
   - Company name
   - Location
   - Description
   - Requirements

### Post a Job (Optional)

1. Go to **"Job Listings"**
2. Click **"+ Post Job"**
3. Fill in the job details:
   - Job Title
   - Company Name
   - Description
   - Requirements
   - Location
4. Click **"Post Job"**

### Find Matching Jobs

1. Click **"AI Matches"** from the dashboard
2. Select a resume from the dropdown
3. Wait for the AI to analyze and match
4. View results sorted by match score:
   - **90-100%**: Excellent match (Green)
   - **70-89%**: Good match (Yellow)
   - **50-69%**: Fair match (Orange)
   - **Below 50%**: Poor match (Red)

---

## 📝 Common Tasks

### Task 1: Upload Multiple Resumes

You can upload different versions of your resume:

1. Go to **"Upload Resume"**
2. Upload your first resume
3. Return to dashboard
4. Upload another resume
5. All resumes are saved and can be used for matching

**Use Cases:**
- Different resume versions for different job types
- Updated resumes over time
- Resumes for different experience levels

### Task 2: Compare Match Scores

1. Upload a resume
2. Go to **"AI Matches"**
3. Select your resume
4. View all matching jobs with scores
5. Compare which jobs match best

### Task 3: Update Your Profile

Currently, profile updates are not implemented. This is a future enhancement.

### Task 4: Delete Old Resumes

Currently, resume deletion is not implemented. This is a future enhancement.

---

## 🔍 Understanding Match Scores

### How Matching Works

The AI uses advanced algorithms to match your resume with jobs:

1. **Text Extraction**: Extracts all text from your resume
2. **Vectorization**: Converts text to numerical vectors using TF-IDF
3. **Similarity**: Calculates cosine similarity between resume and job
4. **Scoring**: Converts similarity to percentage (0-100%)

### Match Score Interpretation

| Score | Meaning | Action |
|-------|---------|--------|
| 90-100% | Excellent Match | Highly recommended - Apply immediately |
| 70-89% | Good Match | Strong candidate - Review and apply |
| 50-69% | Fair Match | Consider if interested - May need upskilling |
| Below 50% | Poor Match | Not recommended - Significant skill gap |

### Factors Affecting Match Score

- **Skills**: Matching technical and soft skills
- **Experience**: Years and type of experience
- **Education**: Relevant degrees and certifications
- **Keywords**: Industry-specific terminology
- **Context**: How skills are described

---

## 🛠️ Troubleshooting

### Problem: Can't Login

**Solutions:**
1. Check email and password are correct
2. Ensure you've registered first
3. Try resetting your password (future feature)
4. Check if backend is running: http://localhost:8000/health

### Problem: Resume Upload Fails

**Solutions:**
1. Check file format (only PDF and DOCX supported)
2. Ensure file size is under 10 MB
3. Try a different file
4. Check if file is corrupted
5. View browser console for errors (F12)

### Problem: No Matching Jobs Found

**Possible Reasons:**
1. No jobs posted yet - Try posting some jobs first
2. Resume doesn't match any jobs - Try different resume
3. Skills not detected - Ensure resume has clear skills section

**Solutions:**
1. Post some sample jobs
2. Upload a more detailed resume
3. Check if jobs exist: Go to "Job Listings"

### Problem: Match Scores Are Low

**Reasons:**
1. Resume skills don't match job requirements
2. Different terminology used
3. Lack of relevant experience

**Solutions:**
1. Update resume with relevant keywords
2. Add more skills to resume
3. Look for jobs that better match your profile

### Problem: Application Not Loading

**Solutions:**
1. Check if Docker containers are running:
   ```bash
   docker-compose ps
   ```
2. Restart services:
   ```bash
   docker-compose restart
   ```
3. Check logs:
   ```bash
   docker-compose logs -f
   ```
4. Clear browser cache
5. Try a different browser

---

## 📚 Next Steps

### Learn More

- **API Documentation**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)
- **Setup Guide**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Project Summary**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

### Explore API

Visit the interactive API documentation:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Sample Data

Load sample data for testing:
```bash
docker-compose exec backend python seed_data.py
```

This creates:
- 3 sample users
- 10 sample jobs

**Sample Credentials:**
- Email: admin@example.com | Password: admin123
- Email: john@example.com | Password: john123
- Email: jane@example.com | Password: jane123

### Advanced Features

#### Using the API Directly

You can interact with the API using tools like:
- **curl** (command line)
- **Postman** (GUI)
- **Python requests** (programmatic)

Example:
```bash
# Login
curl -X POST http://localhost:8000/auth/login \
  -d "username=admin@example.com&password=admin123"

# Use the returned token for authenticated requests
```

#### Customizing the Platform

1. **Add New Skills**: Edit `backend/app/services/resume_parser.py`
2. **Modify UI**: Edit React components in `frontend/src/pages/`
3. **Change Match Algorithm**: Edit `backend/app/services/job_matcher.py`
4. **Add New Endpoints**: Create new files in `backend/app/api/`

---

## 💡 Tips for Best Results

### Resume Tips

1. **Use Standard Sections**: Skills, Education, Experience
2. **Include Keywords**: Use industry-standard terminology
3. **Be Specific**: List specific technologies and tools
4. **Quantify Experience**: Include years of experience
5. **Format Clearly**: Use bullet points and clear headings

### Job Posting Tips

1. **Detailed Descriptions**: Include comprehensive job details
2. **List Requirements**: Clearly state required skills
3. **Use Keywords**: Include relevant technical terms
4. **Be Specific**: Mention specific technologies
5. **Include Context**: Describe the role and responsibilities

### Matching Tips

1. **Upload Multiple Resumes**: Try different versions
2. **Update Regularly**: Keep resumes current
3. **Review All Matches**: Don't just focus on top scores
4. **Consider Context**: Match score isn't everything
5. **Iterate**: Update resume based on match results

---

## 🎓 Learning Resources

### Understanding the Technology

- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **spaCy**: https://spacy.io/
- **scikit-learn**: https://scikit-learn.org/

### Machine Learning Concepts

- **TF-IDF**: Term Frequency-Inverse Document Frequency
- **Cosine Similarity**: Measure of similarity between vectors
- **NLP**: Natural Language Processing
- **Feature Extraction**: Converting text to numerical features

---

## 🤝 Getting Help

### Documentation

1. Check this guide first
2. Review [README.md](README.md)
3. Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
4. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### Debugging

1. Check browser console (F12)
2. View backend logs: `docker-compose logs -f backend`
3. Check API docs: http://localhost:8000/docs
4. Test API endpoints directly

### Common Commands

```bash
# View all logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop services
docker-compose down

# Start services
docker-compose up -d

# Check service status
docker-compose ps

# Access database
docker-compose exec db psql -U postgres resume_analyzer
```

---

## ✅ Quick Reference

### URLs
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

### File Formats
- Resumes: PDF, DOCX
- Max Size: 10 MB

### Match Scores
- 90-100%: Excellent
- 70-89%: Good
- 50-69%: Fair
- <50%: Poor

### Default Ports
- Frontend: 3000
- Backend: 8000
- Database: 5432

---

## 🎉 You're Ready!

You now have everything you need to use the AI Resume Analyzer and Job Matching Platform. Start by:

1. ✅ Creating an account
2. ✅ Uploading your resume
3. ✅ Browsing jobs
4. ✅ Finding matches

Happy job hunting! 🚀
