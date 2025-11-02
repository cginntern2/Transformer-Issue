@echo off
echo =====================================================
echo Database Migration: Adding Quantity and Value Columns
echo =====================================================
echo.
echo This script will add the following columns to your tables:
echo - sl_no, product_code, items_name
echo - opening_qty, opening_value
echo - received_qty, received_value
echo - issued_qty, issued_value
echo - closing_qty, closing_value
echo - rate
echo.
echo Note: If columns already exist, you may see errors which can be ignored.
echo.
pause

echo.
echo Please enter your MySQL password when prompted:
echo.

mysql -u root -p transformer_issue < migrate_database_simple.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo =====================================================
    echo Migration completed successfully!
    echo =====================================================
) else (
    echo.
    echo =====================================================
    echo Migration completed (some columns may have already existed)
    echo Please verify the columns in your database
    echo =====================================================
)

pause

