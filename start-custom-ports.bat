@echo off
echo ========================================
echo Starting with Custom Ports
echo ========================================
echo.
echo Backend will use: Port 5001
echo Frontend will use: Port 3001
echo.
echo Creating environment files...

REM Create server .env if it doesn't exist
if not exist "server\.env" (
    echo PORT=5001 > server\.env
    echo MONGODB_URI=mongodb://localhost:27017/transformer_issue >> server\.env
    echo Created server\.env
)

REM Create client .env if it doesn't exist
if not exist "client\.env" (
    echo PORT=3001 > client\.env
    echo REACT_APP_API_URL=http://localhost:5001/api >> client\.env
    echo Created client\.env
)

echo.
echo Starting servers...
echo.

REM Start backend in new window
start "Backend Server (Port 5001)" cmd /k "cd /d %~dp0server && set PORT=5001 && npm run dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
start "Frontend App (Port 3001)" cmd /k "cd /d %~dp0client && set PORT=3001 && set REACT_APP_API_URL=http://localhost:5001/api && npm start"

echo.
echo ========================================
echo Servers Starting!
echo ========================================
echo.
echo Backend API: http://localhost:5001
echo Frontend App: http://localhost:3001
echo.
echo Check the opened windows for status
echo Press any key to exit this window (servers will keep running)
pause >nul

