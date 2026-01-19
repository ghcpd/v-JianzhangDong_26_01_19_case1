@echo off
REM =============================================================================
REM EXPENSE TRACKER - STARTUP SCRIPT
REM =============================================================================
REM 
REM This script starts the Personal Expense Tracker & Budget Dashboard application.
REM It will install dependencies (if needed) and launch the development server.
REM 
REM Requirements:
REM   - Node.js 16.x or higher (https://nodejs.org/)
REM   - npm (comes with Node.js)
REM
REM Usage:
REM   Double-click start.bat or run from command prompt
REM =============================================================================

echo.
echo ============================================
echo   Personal Expense Tracker - Startup
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is available
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo Please reinstall Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules\" (
    echo [INFO] Installing dependencies... This may take a few minutes.
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

REM Start the development server on port 3001
echo ============================================
echo   Starting Development Server on Port 3001
echo ============================================
echo.
echo The application will open in your default browser shortly.
echo If it doesn't open automatically, navigate to: http://localhost:3001
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Set environment variable to open browser automatically
set BROWSER=true

REM Set port to 3001
set PORT=3001

REM Start the React development server
call npm start

REM If we get here, the server was stopped
echo.
echo [INFO] Development server stopped.
pause
