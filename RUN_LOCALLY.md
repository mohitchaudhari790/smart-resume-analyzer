# Run Project Locally (Without Docker)

## Prerequisites

1. **Python 3.11+** - Download from https://www.python.org/downloads/
2. **Node.js 18+** - Download from https://nodejs.org/
3. **PostgreSQL 15+** - Download from https://www.postgresql.org/download/windows/

## Step-by-Step Setup

### 1. Install PostgreSQL

1. Download and install PostgreSQL from https://www.postgresql.org/download/windows/
2. During installation, set password as: `postgres`
3. Keep default port: `5432`
4. After installation, open **pgAdmin** or **psql**
5. Create database:
   ```sql
   CREATE DATABASE resume_analyzer;
   ```

### 2. Setup Backend

Open Command Prompt and run:

```cmd
cd "d:\ai ml mini project\backend"

REM Create virtual environment
python -m venv venv

REM Activate virtual environment
venv\Scripts\activate

REM Install dependencies
pip install -r requirements.txt

REM Download spaCy model
python -m spacy download en_core_web_sm

REM Update .env file with local database
echo DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resume_analyzer > .env
echo SECRET_KEY=09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7 >> .env
echo ALGORITHM=HS256 >> .env
echo ACCESS_TOKEN_EXPIRE_MINUTES=30 >> .env
echo REFRESH_TOKEN_EXPIRE_DAYS=7 >> .env

REM Run backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will run at: **http://localhost:8000**

### 3. Setup Frontend (New Command Prompt)

Open a NEW Command Prompt window:

```cmd
cd "d:\ai ml mini project\frontend"

REM Install dependencies
npm install

REM Run frontend
npm start
```

Frontend will run at: **http://localhost:3000**

### 4. Load Sample Data (Optional)

Open a NEW Command Prompt window:

```cmd
cd "d:\ai ml mini project\backend"
venv\Scripts\activate
python seed_data.py
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## Sample Login Credentials

After loading sample data:
- Email: `admin@example.com` | Password: `admin123`
- Email: `john@example.com` | Password: `john123`

## Troubleshooting

### PostgreSQL Connection Error
- Ensure PostgreSQL is running
- Check username/password in `.env` file
- Verify database `resume_analyzer` exists

### Port Already in Use
```cmd
REM Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

REM Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Module Not Found Error
```cmd
cd backend
venv\Scripts\activate
pip install -r requirements.txt
```

## Stop the Application

Press `Ctrl+C` in each Command Prompt window to stop the services.
