"""Create test user"""
import sys
sys.path.append('.')

from app.core.database import SessionLocal
from app.models.models import User
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

db = SessionLocal()

# Check if user exists
existing = db.query(User).filter(User.email == "test@example.com").first()
if existing:
    print("Test user already exists!")
    print("\nLogin with:")
    print("Email: test@example.com")
    print("Password: test123")
else:
    # Create test user
    user = User(
        email="test@example.com",
        hashed_password=pwd_context.hash("test123"),
        full_name="Test User"
    )
    db.add(user)
    db.commit()
    print("Test user created successfully!")
    print("\nLogin with:")
    print("Email: test@example.com")
    print("Password: test123")

db.close()
