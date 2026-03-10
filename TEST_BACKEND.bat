@echo off
echo ========================================
echo   BACKEND CONNECTION TEST
echo ========================================
echo.

echo Testing backend health endpoint...
echo.

curl -s http://localhost:8080/health
if %errorlevel% equ 0 (
    echo.
    echo.
    echo ✅ Backend is RUNNING and accessible!
    echo.
    echo Now testing login endpoint...
    echo.
    curl -X POST http://localhost:8080/auth/login -F "username=test@example.com" -F "password=test123"
    echo.
    echo.
    echo ========================================
    echo If you see "access_token" above, login works!
    echo ========================================
) else (
    echo.
    echo ❌ Backend is NOT running!
    echo.
    echo Please run: START_BACKEND.bat
    echo.
)

echo.
pause
