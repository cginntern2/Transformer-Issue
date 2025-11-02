# MySQL Database Setup Guide

## Database Created: `transformer_issue`

The database schema includes 5 main tables plus 1 inventory tracking table:

1. **stores** - Store locations (from CEL T Stores.xlsx)
2. **rm** - Raw Materials
3. **consumable** - Consumable items
4. **spare_parts** - Spare parts
5. **reusable** - Reusable items
6. **store_inventory** - Inventory tracking across stores (optional)

## Setup Steps

### Step 1: Install MySQL
- Download MySQL: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP/WAMP which includes MySQL
- Make sure MySQL service is running

### Step 2: Create Database
Run the SQL file to create the database and tables:

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p < database.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your MySQL server
3. File → Open SQL Script → Select `database.sql`
4. Click the Execute button (⚡)

**Option C: Using phpMyAdmin (XAMPP/WAMP)**
1. Open phpMyAdmin (usually http://localhost/phpmyadmin)
2. Click on "SQL" tab
3. Copy and paste the entire contents of `database.sql`
4. Click "Go"

### Step 3: Configure Backend Connection

Create `server/.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=transformer_issue
PORT=5000
```

### Step 4: Install MySQL Driver

The backend now uses `mysql2` instead of MongoDB. Install dependencies:

```bash
cd server
npm install
```

### Step 5: Test Connection

Start the backend server:

```bash
cd server
npm run dev
```

You should see: "MySQL Database connected successfully"

## Database Structure

### Stores Table
- `id` (Primary Key)
- `display_name` (Unique) - Store name from Excel
- `location_type` - Type of location
- `description` - Additional info
- `store_type` - starting/intermediate/final
- `is_active` - Boolean flag
- `created_at`, `updated_at` - Timestamps

### RM (Raw Materials) Table
- `id` (Primary Key)
- `name` - Material name
- `code` (Unique) - Material code
- `category` - Classification
- `unit` - Measurement unit
- `description` - Additional info
- `specifications` - Technical specs
- `is_active` - Boolean flag
- `created_at`, `updated_at` - Timestamps

### Consumable Table
- Similar structure to RM
- Additional: `consumption_rate`, `reorder_level`

### Spare Parts Table
- Similar structure to RM
- Additional: `part_number`, `compatible_with`

### Reusable Table
- Similar structure to RM
- Additional: `reuse_count`, `max_reuse_count`, `condition_status`

### Store Inventory Table
- Links items to stores
- Tracks quantities and dates
- Supports all 4 item types (rm, consumable, spare_parts, reusable)

## Sample Data

The `database.sql` file includes sample store data from `CEL T Stores.xlsx`:
- 27 stores pre-populated
- Stores include: CEL/Delivery, CEL/CCA/Store, CEL/Final Assembly/Store, etc.

## API Endpoints

All endpoints now work with MySQL:

- `GET /api/stores` - Get all stores
- `POST /api/stores` - Create store
- `GET /api/rawmaterials` - Get all raw materials
- `POST /api/rawmaterials` - Create raw material
- `POST /api/rawmaterials/upload` - Upload Excel file
- `GET /api/consumable` - Get all consumables
- `POST /api/consumable` - Create consumable
- `GET /api/spareparts` - Get all spare parts
- `POST /api/spareparts` - Create spare part
- `GET /api/reusable` - Get all reusable items
- `POST /api/reusable` - Create reusable item

## Troubleshooting

**Error: "Access denied for user"**
- Check MySQL username and password in `server/.env`
- Verify MySQL service is running

**Error: "Unknown database 'transformer_issue'"**
- Make sure you've run `database.sql` to create the database

**Error: "Table doesn't exist"**
- Verify all tables were created by running the SQL script

**Connection Refused**
- Check if MySQL service is running
- Verify MySQL port (usually 3306) is not blocked

## Next Steps

Once the database is set up:
1. The stores are already populated from the Excel file
2. You can add raw materials via the web interface or Excel upload
3. Other tables (consumable, spare_parts, reusable) are ready for data when you provide the Excel files

