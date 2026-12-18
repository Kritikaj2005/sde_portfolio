@echo off
title Kritika Jain Portfolio - Live Auto-Reload Dev Server
echo ================================================================
echo  ⚡ Starting Live Auto-Reload Development Server for Portfolio
echo  ★ Every change you make in code will automatically reload the site!
echo ================================================================
echo.

cd /d "%~dp0"

REM Check if Node.js is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [!] Node.js/npm was not found on your system PATH.
    echo [i] Opening standalone index.html directly...
    start index.html
    pause
    exit /b
)

REM Check if dependencies are installed
if not exist "node_modules\" (
    echo [i] Installing dependencies (one-time setup)...
    call npm install
)

echo [✓] Launching Vite with Instant Hot Module Reload (HMR)...
echo [i] Your browser will open automatically at http://localhost:3000
echo.
call npm run dev

pause
