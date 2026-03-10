from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    email: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class ResumeResponse(BaseModel):
    id: int
    filename: str
    skills: Optional[str]
    education: Optional[str]
    experience: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class JobCreate(BaseModel):
    title: str
    company: str
    description: str
    requirements: Optional[str] = None
    location: Optional[str] = None

class JobResponse(BaseModel):
    id: int
    title: str
    company: str
    description: str
    requirements: Optional[str]
    location: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class JobMatchResponse(BaseModel):
    job_id: int
    job_title: str
    company: str
    match_score: float
    description: str
    
    class Config:
        from_attributes = True
