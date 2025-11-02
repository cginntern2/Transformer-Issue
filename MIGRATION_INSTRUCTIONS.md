# Database Migration Instructions

## Problem
The newly added quantity and value columns are not visible in your database tables.

## Solution
You need to run a migration script to add these columns to your existing database tables.

## Method 1: Using the Batch Script (Easiest)

1. **Double-click** `run_migration.bat` in your project folder
2. Enter your MySQL password when prompted: `#lme11@@`
3. The script will add all missing columns automatically

**Note:** If you see errors saying a column already exists, that's okay - just means that column was already there.

## Method 2: Using MySQL Command Line

1. Open Command Prompt or PowerShell
2. Navigate to your project folder:
   ```
   cd "C:\Users\CGIT\Desktop\Transformer Issue"
   ```
3. Run the migration:
   ```
   mysql -u root -p transformer_issue < migrate_database_simple.sql
   ```
4. Enter password when prompted: `#lme11@@`

## Method 3: Using MySQL Workbench or phpMyAdmin

1. Open MySQL Workbench or phpMyAdmin
2. Select the `transformer_issue` database
3. Open the SQL tab/editor
4. Copy and paste the contents of `migrate_database_simple.sql`
5. Execute the script

## What Columns Will Be Added?

The migration adds these columns to each table (`rm`, `consumable`, `spare_parts`, `reusable`):

- `sl_no` - Serial number
- `product_code` - Product code
- `items_name` - Items name
- `opening_qty` - Opening quantity
- `opening_value` - Opening value in Taka
- `received_qty` - Received quantity
- `received_value` - Received value in Taka
- `issued_qty` - Issued quantity
- `issued_value` - Issued value in Taka
- `closing_qty` - Closing quantity
- `closing_value` - Closing value in Taka
- `rate` - Rate per unit in Taka

## Verification

After running the migration, verify the columns were added by running this query in MySQL:

```sql
DESCRIBE rm;
DESCRIBE consumable;
DESCRIBE spare_parts;
DESCRIBE reusable;
```

You should see all the new columns listed.

## Troubleshooting

**Error: "Duplicate column name"**
- This means the column already exists. This is okay - just ignore it and continue.

**Error: "Unknown database 'transformer_issue'"**
- Make sure your database exists. Run `CREATE DATABASE transformer_issue;` first if needed.

**Error: "Access denied"**
- Check your MySQL password. It should be `#lme11@@` as configured in `server/.env`

## After Migration

Once the migration is complete:
1. Restart your backend server if it's running
2. Refresh your browser
3. You should now be able to see and use all the quantity and value fields in the form

