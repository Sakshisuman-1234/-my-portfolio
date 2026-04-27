@echo off
title Portfolio Developer Tools
echo ==========================================
echo   PORTFOLIO WEBSITE - AUTO FIX & START
echo ==========================================
echo.
echo [1/3] Stopping existing processes on ports 3000 and 5000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo Killing process %%a on port 3000
    taskkill /F /PID %%a /T
)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING') do (
    echo Killing process %%a on port 5000
    taskkill /F /PID %%a /T
)

echo.
echo [2/3] Verifying dependencies...
call npm install --silent

echo.
echo [3/3] Starting Backend and Frontend...
echo ------------------------------------------
npm run dev
pause
