@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
echo.

cd backend

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate

REM Check if dependencies are installed
if not exist "venv\Lib\site-packages\fastapi\" (
    echo Installing dependencies...
    pip install -r requirements.txt
    python -m spacy download en_core_web_sm
)

REM Create uploads directory
if not exist "uploads\resumes\" mkdir uploads\resumes

echo.
echo Backend starting at http://localhost:8000
echo API Docs at http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo.

REM Run the backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
