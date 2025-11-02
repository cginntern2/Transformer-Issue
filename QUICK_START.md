# Quick Start Guide - Fix Connection Issues

## Current Problem
Backend and Database are showing "Unable to connect" errors.

## Step-by-Step Fix:

### 1. Make Sure MySQL is Running

Open PowerShell as Administrator and run:
```powershell
Get-Service | Where-Object {$_.Name -like "*mysql*"}
```

If MySQL service is not running, start it:
```powershell
Start-Service MySQL80
```
(Replace `MySQL80` with your MySQL service name)

### 2. Create Database Configuration

**Manually create** `server/.env` file with this content:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=transformer_issue
PORT=5000
```

**Note:** If your MySQL has a password, add it after `DB_PASSWORD=`

### 3. Create the Database

Open MySQL Workbench or MySQL Command Line and run:

```sql
CREATE DATABASE IF NOT EXISTS transformer_issue CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE transformer_issue;
```

Then execute the `database.sql` file to create all tables.

### 4. Restart Servers

Close any running server windows and restart:

**Option A: Using Batch Files (Easiest)**
- Double-click `start.bat` in the project root

**Option B: Manual Start**
- Open PowerShell in project root
- Window 1: `cd server; npm run dev`
- Window 2: `cd client; npm start`

### 5. Check Server Status

After starting, check:
- Backend window should show: "Server is running on port 5000"
- Backend window should show: "MySQL Database connected successfully"
- Frontend window should show: "Compiled successfully!"
- Browser should open to `http://localhost:3000`

### 6. If Still Not Working

Check the error messages in the backend PowerShell window. Common fixes:

- **"Access denied"** → Check MySQL password in `.env`
- **"Unknown database"** → Run `database.sql`
- **"Can't connect"** → Start MySQL service
- **Port errors** → Close other apps using ports 3000/5000

