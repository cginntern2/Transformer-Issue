@echo off
echo ========================================
echo MySQL Configuration Setup
echo ========================================
echo.
echo Please enter your MySQL credentials:
echo.

set /p MYSQL_USER="MySQL Username [root]: "
if "%MYSQL_USER%"=="" set MYSQL_USER=root

set /p MYSQL_PASSWORD="MySQL Password (required): "
if "%MYSQL_PASSWORD%"=="" (
    echo.
    echo ERROR: MySQL password is required!
    echo The test shows MySQL root user requires a password.
    echo.
    echo Please enter your MySQL root password.
    pause
    exit /b 1
)

echo.
echo Creating server\.env file...
(
echo DB_HOST=localhost
echo DB_USER=%MYSQL_USER%
echo DB_PASSWORD=%MYSQL_PASSWORD%
echo DB_NAME=transformer_issue
echo PORT=5000
) > server\.env

echo.
echo ✅ .env file created!
echo.
echo Testing connection...
cd server
node test-db.js
cd ..
echo.
pause

