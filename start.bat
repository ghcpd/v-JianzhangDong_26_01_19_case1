@echo off
REM ================================================================
REM Personal Expense Tracker - Windows Startup Script
REM ================================================================
REM This script will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if needed
REM 3. Start the React development server
REM 4. Automatically open the application in your default browser
REM ================================================================

echo.
echo ========================================
echo  Personal Expense Tracker
echo  Starting Application...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run this script again.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed!
    echo Please reinstall Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Dependencies not found. Installing...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully!
    echo.
) else (
    echo [OK] Dependencies already installed
    echo.
)

REM Start the development server
echo ========================================
echo  Starting Development Server...
echo ========================================
echo.
echo The application will open automatically in your browser.
echo If it doesn't open, visit: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server when done.
echo.

REM Set environment variable to automatically open browser
set BROWSER=default

REM Start the React app
call npm start

REM If npm start fails
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Failed to start the application!
    echo Please check the error messages above.
    echo.
    pause
    exit /b 1
)
