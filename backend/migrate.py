"""
Database Migration Script
Creates all tables in the database
"""

from app.core.database import engine, Base
from app.models.models import User, Resume, Job, JobMatch

def run_migration():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ All tables created successfully!")
    print("\nTables created:")
    print("  - users")
    print("  - resumes")
    print("  - jobs")
    print("  - job_matches")

if __name__ == "__main__":
    run_migration()
