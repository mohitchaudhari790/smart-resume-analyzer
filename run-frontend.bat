@echo off
echo ========================================
echo Starting Frontend Server
echo ========================================
echo.

cd frontend

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Frontend starting at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Run the frontend
call npm start
