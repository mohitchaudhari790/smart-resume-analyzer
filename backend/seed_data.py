"""
Database seeder script to populate sample data for testing
Run: python seed_data.py
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import SessionLocal
from app.models.models import User, Job
from app.core.security import get_password_hash

def seed_data():
    db = SessionLocal()
    
    try:
        # Check if data already exists
        existing_users = db.query(User).count()
        if existing_users > 0:
            print("Database already contains data. Skipping seed.")
            return
        
        print("Seeding database with sample data...")
        
        # Create sample users
        users = [
            User(
                email="admin@example.com",
                hashed_password=get_password_hash("admin123"),
                full_name="Admin User"
            ),
            User(
                email="john@example.com",
                hashed_password=get_password_hash("john123"),
                full_name="John Doe"
            ),
            User(
                email="jane@example.com",
                hashed_password=get_password_hash("jane123"),
                full_name="Jane Smith"
            )
        ]
        
        for user in users:
            db.add(user)
        
        db.commit()
        print(f"✓ Created {len(users)} sample users")
        
        # Create sample jobs
        jobs = [
            Job(
                user_id=1,
                title="Senior Python Developer",
                company="Tech Corp",
                description="We are seeking an experienced Python developer to join our backend team. You will work on building scalable APIs using FastAPI and manage PostgreSQL databases.",
                requirements="5+ years Python experience, FastAPI, PostgreSQL, Docker, AWS, Git",
                location="Remote"
            ),
            Job(
                user_id=1,
                title="Full Stack Developer",
                company="StartupXYZ",
                description="Join our innovative startup as a full stack developer. Work with React, Node.js, and Python to build cutting-edge web applications.",
                requirements="React, JavaScript, Python, Node.js, MongoDB, REST APIs",
                location="San Francisco, CA"
            ),
            Job(
                user_id=1,
                title="Machine Learning Engineer",
                company="AI Solutions Inc",
                description="Looking for ML engineer to develop and deploy machine learning models. Experience with TensorFlow, PyTorch, and scikit-learn required.",
                requirements="Python, TensorFlow, PyTorch, scikit-learn, pandas, numpy, ML algorithms",
                location="New York, NY"
            ),
            Job(
                user_id=1,
                title="DevOps Engineer",
                company="Cloud Systems",
                description="Manage cloud infrastructure and CI/CD pipelines. Work with AWS, Docker, Kubernetes, and Terraform.",
                requirements="AWS, Docker, Kubernetes, Terraform, Jenkins, Linux, Python",
                location="Remote"
            ),
            Job(
                user_id=1,
                title="Frontend Developer",
                company="Design Studio",
                description="Create beautiful and responsive user interfaces using React and modern CSS frameworks.",
                requirements="React, JavaScript, TypeScript, HTML, CSS, Tailwind, Redux",
                location="Austin, TX"
            ),
            Job(
                user_id=1,
                title="Data Scientist",
                company="Analytics Pro",
                description="Analyze large datasets and build predictive models. Strong statistical background required.",
                requirements="Python, R, SQL, pandas, scikit-learn, statistics, data visualization",
                location="Boston, MA"
            ),
            Job(
                user_id=1,
                title="Backend Engineer",
                company="Enterprise Solutions",
                description="Build robust backend services using Java Spring Boot and microservices architecture.",
                requirements="Java, Spring Boot, Microservices, PostgreSQL, Redis, Kafka",
                location="Seattle, WA"
            ),
            Job(
                user_id=1,
                title="Mobile Developer",
                company="App Innovations",
                description="Develop cross-platform mobile applications using React Native.",
                requirements="React Native, JavaScript, iOS, Android, Redux, REST APIs",
                location="Los Angeles, CA"
            ),
            Job(
                user_id=1,
                title="Cloud Architect",
                company="Enterprise Cloud",
                description="Design and implement cloud solutions on AWS. Lead cloud migration projects.",
                requirements="AWS, Azure, Cloud Architecture, Terraform, Docker, Kubernetes",
                location="Remote"
            ),
            Job(
                user_id=1,
                title="Security Engineer",
                company="CyberSec Corp",
                description="Implement security best practices and conduct security audits.",
                requirements="Security, Penetration Testing, Python, Network Security, OWASP",
                location="Washington, DC"
            )
        ]
        
        for job in jobs:
            db.add(job)
        
        db.commit()
        print(f"✓ Created {len(jobs)} sample jobs")
        
        print("\n✅ Database seeded successfully!")
        print("\nSample credentials:")
        print("  Email: admin@example.com | Password: admin123")
        print("  Email: john@example.com  | Password: john123")
        print("  Email: jane@example.com  | Password: jane123")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
