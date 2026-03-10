@echo off
echo ========================================
echo AI Resume Analyzer - Complete Setup
echo ========================================
echo.
echo This will:
echo 1. Run database migration (create tables)
echo 2. Load sample data
echo 3. Start the backend server
echo.
pause

echo.
echo [1/3] Running Migration...
cd backend
venv\Scripts\python.exe migrate.py

echo.
echo [2/3] Loading Sample Data...
venv\Scripts\python.exe seed_data.py

echo.
echo [3/3] Starting Backend Server...
echo.
echo Backend: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Sample Login:
echo   Email: admin@example.com
echo   Password: admin123
echo.
echo Press Ctrl+C to stop
echo.

venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
