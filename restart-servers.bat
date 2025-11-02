@echo off
echo ========================================
echo Restarting Backend and Frontend Servers
echo ========================================
echo.

echo Stopping any existing Node processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0server && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo Starting Frontend Server...
start "Frontend App" cmd /k "cd /d %~dp0client && npm start"

echo.
echo ========================================
echo Servers are starting!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Check the opened windows for status
echo Press any key to exit...
pause >nul

