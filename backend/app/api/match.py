from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.models import User, Resume, Job, JobMatch
from app.schemas.schemas import JobMatchResponse
from app.api.auth import get_current_user
from app.services.job_matcher import JobMatcher

router = APIRouter(prefix="/match", tags=["Matching"])

@router.get("/jobs/{resume_id}", response_model=List[JobMatchResponse])
def match_jobs(
    resume_id: int,
    top_n: int = 10,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Get resume
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    if not resume.extracted_text:
        raise HTTPException(status_code=400, detail="Resume has no extracted text")
    
    # Get all jobs
    jobs = db.query(Job).all()
    
    if not jobs:
        return []
    
    # Convert jobs to dict format
    jobs_data = [
        {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "description": job.description,
            "requirements": job.requirements or ""
        }
        for job in jobs
    ]
    
    # Match resume to jobs
    matches = JobMatcher.get_top_matches(resume.extracted_text, jobs_data, top_n)
    
    # Save matches to database
    for match in matches:
        existing_match = db.query(JobMatch).filter(
            JobMatch.resume_id == resume_id,
            JobMatch.job_id == match['job_id']
        ).first()
        
        if existing_match:
            existing_match.match_score = match['match_score']
        else:
            job_match = JobMatch(
                resume_id=resume_id,
                job_id=match['job_id'],
                match_score=match['match_score']
            )
            db.add(job_match)
    
    db.commit()
    
    return matches

@router.get("/history/{resume_id}", response_model=List[JobMatchResponse])
def get_match_history(
    resume_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify resume belongs to user
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Get match history
    matches = db.query(JobMatch).filter(JobMatch.resume_id == resume_id).all()
    
    results = []
    for match in matches:
        job = db.query(Job).filter(Job.id == match.job_id).first()
        if job:
            results.append({
                "job_id": job.id,
                "job_title": job.title,
                "company": job.company,
                "description": job.description,
                "match_score": match.match_score
            })
    
    # Sort by match score
    results.sort(key=lambda x: x['match_score'], reverse=True)
    
    return results
