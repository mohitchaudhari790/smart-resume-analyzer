from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
from app.api import auth, resume, jobs, match

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Resume Analyzer & Job Matching Platform",
    description="Production-ready platform for resume analysis and job matching using AI",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(resume.router)
app.include_router(jobs.router)
app.include_router(match.router)

@app.get("/")
def root():
    return {
        "message": "AI Resume Analyzer & Job Matching Platform API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}
