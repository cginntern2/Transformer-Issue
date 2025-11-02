@echo off
echo ========================================
echo Starting Transformer Issue Tracker
echo ========================================
echo.

echo Stopping any existing servers...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo.
echo Starting Backend Server (Port 5000)...
start "Backend Server" cmd /k "cd /d %~dp0server && echo === BACKEND SERVER === && echo MySQL Password: Configured && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo Starting Frontend Server (Port 3000)...
start "Frontend App" cmd /k "cd /d %~dp0client && echo === FRONTEND SERVER === && npm start"

echo.
echo ========================================
echo Servers Starting!
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend App: http://localhost:3000
echo.
echo Please wait 15-20 seconds for servers to start
echo Then open: http://localhost:3000
echo.
echo Check the opened windows for any errors
echo Press any key to close this window (servers will keep running)
pause >nul

