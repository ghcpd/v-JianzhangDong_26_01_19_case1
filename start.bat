@echo off
setlocal
cd /d %~dp0

if not exist node_modules (
  echo Installing dependencies one-time...
  call npm install
)

echo Launching Expense Tracker on http://localhost:5173
start "" http://localhost:5173
call npm run dev -- --host --port 5173
