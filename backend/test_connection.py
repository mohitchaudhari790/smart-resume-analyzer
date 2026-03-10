"""Test database connection"""
import sys
from app.core.database import engine

try:
    conn = engine.connect()
    print("✅ Database connection successful!")
    print(f"Connected to: {engine.url}")
    conn.close()
    sys.exit(0)
except Exception as e:
    print("❌ Database connection failed!")
    print(f"Error: {e}")
    print("\nPlease check:")
    print("1. PostgreSQL is running")
    print("2. Username and password are correct")
    print("3. Database 'resume_analyzer' exists")
    sys.exit(1)
