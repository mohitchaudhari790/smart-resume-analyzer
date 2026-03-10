"""Create database and run migration"""
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

# Database credentials
DB_USER = "postgres"
DB_PASS = "postgre"
DB_NAME = "resume_analyzer"

print("=" * 50)
print("Creating Database and Running Migration")
print("=" * 50)

# Step 1: Create database
print("\n[1/2] Creating database...")
try:
    conn = psycopg2.connect(
        user=DB_USER,
        password=DB_PASS,
        host="localhost",
        port="5432",
        database="postgres"  # Connect to default database
    )
    conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
    cursor = conn.cursor()
    
    # Check if database exists
    cursor.execute(f"SELECT 1 FROM pg_database WHERE datname='{DB_NAME}'")
    exists = cursor.fetchone()
    
    if exists:
        print(f"   Database '{DB_NAME}' already exists")
    else:
        cursor.execute(f"CREATE DATABASE {DB_NAME}")
        print(f"   Database '{DB_NAME}' created successfully!")
    
    cursor.close()
    conn.close()
except Exception as e:
    print(f"   Error: {e}")
    exit(1)

# Step 2: Create tables
print("\n[2/2] Creating tables...")
try:
    from app.core.database import engine, Base
    from app.models.models import User, Resume, Job, JobMatch
    
    Base.metadata.create_all(bind=engine)
    print("   Tables created successfully!")
    print("\n   Tables:")
    print("   - users")
    print("   - resumes")
    print("   - jobs")
    print("   - job_matches")
except Exception as e:
    print(f"   Error: {e}")
    exit(1)

print("\n" + "=" * 50)
print("Setup Complete!")
print("=" * 50)
print("\nYou can now start the backend:")
print("  START_BACKEND.bat")
