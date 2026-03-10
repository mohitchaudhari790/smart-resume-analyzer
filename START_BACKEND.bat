@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
echo.
echo Backend: http://localhost:8080
echo API Docs: http://localhost:8080/docs
echo.
echo Press Ctrl+C to stop
echo.

cd backend
venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8080
