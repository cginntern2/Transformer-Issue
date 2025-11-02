@echo off
echo Creating server/.env file...
echo.
echo Please enter your MySQL configuration:
echo.

set /p DB_HOST="MySQL Host [localhost]: "
if "%DB_HOST%"=="" set DB_HOST=localhost

set /p DB_USER="MySQL User [root]: "
if "%DB_USER%"=="" set DB_USER=root

set /p DB_PASSWORD="MySQL Password (press Enter if no password): "

set /p DB_NAME="Database Name [transformer_issue]: "
if "%DB_NAME%"=="" set DB_NAME=transformer_issue

set /p PORT="Backend Port [5000]: "
if "%PORT%"=="" set PORT=5000

(
echo DB_HOST=%DB_HOST%
echo DB_USER=%DB_USER%
echo DB_PASSWORD=%DB_PASSWORD%
echo DB_NAME=%DB_NAME%
echo PORT=%PORT%
) > server\.env

echo.
echo .env file created at server\.env
echo.
pause

