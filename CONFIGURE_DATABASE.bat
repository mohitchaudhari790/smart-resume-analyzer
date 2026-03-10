@echo off
echo ========================================
echo Database Configuration Setup
echo ========================================
echo.
echo Please enter your PostgreSQL credentials:
echo.

set /p DB_USER="PostgreSQL Username (default: postgres): "
if "%DB_USER%"=="" set DB_USER=postgres

set /p DB_PASS="PostgreSQL Password: "
if "%DB_PASS%"=="" (
    echo Error: Password cannot be empty
    pause
    exit /b 1
)

set /p DB_NAME="Database Name (default: resume_analyzer): "
if "%DB_NAME%"=="" set DB_NAME=resume_analyzer

echo.
echo Creating .env file with your credentials...
echo DATABASE_URL=postgresql://%DB_USER%:%DB_PASS%@localhost:5432/%DB_NAME% > backend\.env
echo SECRET_KEY=09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7 >> backend\.env
echo ALGORITHM=HS256 >> backend\.env
echo ACCESS_TOKEN_EXPIRE_MINUTES=30 >> backend\.env
echo REFRESH_TOKEN_EXPIRE_DAYS=7 >> backend\.env

echo.
echo ✅ Configuration saved!
echo.
echo Testing database connection...
cd backend
venv\Scripts\python.exe -c "from app.core.database import engine; engine.connect(); print('✅ Connection successful!')"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Running Migration...
    echo ========================================
    venv\Scripts\python.exe migrate.py
    echo.
    echo ========================================
    echo ✅ Setup Complete!
    echo ========================================
) else (
    echo.
    echo ❌ Connection failed. Please check your credentials.
)

echo.
pause
