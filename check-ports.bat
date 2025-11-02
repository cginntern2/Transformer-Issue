@echo off
echo ========================================
echo Checking Port Availability
echo ========================================
echo.

echo Checking port 5000 (default backend)...
netstat -ano | findstr :5000 >nul
if %errorlevel% == 0 (
    echo [X] Port 5000 is IN USE
    netstat -ano | findstr :5000
) else (
    echo [OK] Port 5000 is AVAILABLE
)

echo.
echo Checking port 3000 (default frontend)...
netstat -ano | findstr :3000 >nul
if %errorlevel% == 0 (
    echo [X] Port 3000 is IN USE
    netstat -ano | findstr :3000
) else (
    echo [OK] Port 3000 is AVAILABLE
)

echo.
echo Checking port 5001 (alternative backend)...
netstat -ano | findstr :5001 >nul
if %errorlevel% == 0 (
    echo [X] Port 5001 is IN USE
) else (
    echo [OK] Port 5001 is AVAILABLE
)

echo.
echo Checking port 3001 (alternative frontend)...
netstat -ano | findstr :3001 >nul
if %errorlevel% == 0 (
    echo [X] Port 3001 is IN USE
) else (
    echo [OK] Port 3001 is AVAILABLE
)

echo.
echo ========================================
pause

