@echo off
echo ========================================
echo Database Setup
echo ========================================
echo.
echo This will:
echo 1. Create database 'resume_analyzer'
echo 2. Create all tables
echo.

cd backend
venv\Scripts\python.exe setup_database.py

echo.
pause
