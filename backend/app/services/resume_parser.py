import re
from typing import Dict
import PyPDF2
from docx import Document
import spacy

# Load spaCy model (download with: python -m spacy download en_core_web_sm)
try:
    nlp = spacy.load("en_core_web_sm")
except:
    nlp = None

class ResumeParser:
    
    @staticmethod
    def extract_text_from_pdf(file_path: str) -> str:
        text = ""
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text += page.extract_text()
        return text
    
    @staticmethod
    def extract_text_from_docx(file_path: str) -> str:
        doc = Document(file_path)
        return "\n".join([paragraph.text for paragraph in doc.paragraphs])
    
    @staticmethod
    def extract_text(file_path: str) -> str:
        if file_path.endswith('.pdf'):
            return ResumeParser.extract_text_from_pdf(file_path)
        elif file_path.endswith('.docx'):
            return ResumeParser.extract_text_from_docx(file_path)
        return ""
    
    @staticmethod
    def extract_skills(text: str) -> str:
        skills_keywords = [
            'python', 'java', 'javascript', 'react', 'angular', 'vue', 'node',
            'sql', 'mongodb', 'postgresql', 'mysql', 'aws', 'azure', 'gcp',
            'docker', 'kubernetes', 'git', 'machine learning', 'deep learning',
            'tensorflow', 'pytorch', 'scikit-learn', 'pandas', 'numpy',
            'fastapi', 'django', 'flask', 'spring', 'html', 'css', 'typescript'
        ]
        
        text_lower = text.lower()
        found_skills = [skill for skill in skills_keywords if skill in text_lower]
        return ", ".join(found_skills)
    
    @staticmethod
    def extract_education(text: str) -> str:
        education_keywords = ['bachelor', 'master', 'phd', 'degree', 'university', 'college', 'b.tech', 'm.tech', 'mba', 'b.sc', 'm.sc']
        lines = text.split('\n')
        education_lines = [line for line in lines if any(keyword in line.lower() for keyword in education_keywords)]
        return " | ".join(education_lines[:3])
    
    @staticmethod
    def extract_experience(text: str) -> str:
        experience_patterns = [
            r'\d+\+?\s*years?\s*(?:of\s*)?experience',
            r'experience[:\s]+\d+\+?\s*years?',
            r'worked\s+(?:as|at)',
            r'(?:software|senior|junior)\s+(?:engineer|developer|analyst)'
        ]
        
        matches = []
        for pattern in experience_patterns:
            found = re.findall(pattern, text, re.IGNORECASE)
            matches.extend(found)
        
        return " | ".join(matches[:5]) if matches else "Experience details found in resume"
    
    @staticmethod
    def analyze_resume(file_path: str) -> Dict[str, str]:
        text = ResumeParser.extract_text(file_path)
        
        return {
            "text": text,
            "skills": ResumeParser.extract_skills(text),
            "education": ResumeParser.extract_education(text),
            "experience": ResumeParser.extract_experience(text)
        }
