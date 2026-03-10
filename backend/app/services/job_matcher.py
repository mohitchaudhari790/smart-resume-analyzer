from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict
import numpy as np

class JobMatcher:
    
    @staticmethod
    def calculate_match_score(resume_text: str, job_description: str) -> float:
        """Calculate similarity between resume and job description using TF-IDF and cosine similarity"""
        
        if not resume_text or not job_description:
            return 0.0
        
        # Create TF-IDF vectorizer
        vectorizer = TfidfVectorizer(
            stop_words='english',
            max_features=1000,
            ngram_range=(1, 2)
        )
        
        # Fit and transform documents
        documents = [resume_text, job_description]
        tfidf_matrix = vectorizer.fit_transform(documents)
        
        # Calculate cosine similarity
        similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])
        
        # Return score as percentage
        return float(similarity[0][0] * 100)
    
    @staticmethod
    def match_resume_to_jobs(resume_text: str, jobs: List[Dict]) -> List[Dict]:
        """Match a resume against multiple jobs and return sorted results"""
        
        matches = []
        
        for job in jobs:
            job_text = f"{job['title']} {job['description']} {job.get('requirements', '')}"
            score = JobMatcher.calculate_match_score(resume_text, job_text)
            
            matches.append({
                "job_id": job['id'],
                "job_title": job['title'],
                "company": job['company'],
                "description": job['description'],
                "match_score": round(score, 2)
            })
        
        # Sort by match score descending
        matches.sort(key=lambda x: x['match_score'], reverse=True)
        
        return matches
    
    @staticmethod
    def get_top_matches(resume_text: str, jobs: List[Dict], top_n: int = 10) -> List[Dict]:
        """Get top N job matches for a resume"""
        all_matches = JobMatcher.match_resume_to_jobs(resume_text, jobs)
        return all_matches[:top_n]
