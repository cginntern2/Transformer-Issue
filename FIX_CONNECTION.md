# Fix Backend and Database Connection Issues

## Step 1: Check MySQL Service
Open PowerShell as Administrator and run:
```powershell
Get-Service | Where-Object {$_.Name -like "*mysql*"}
```

If MySQL is not running, start it:
```powershell
Start-Service MySQL80
```
(Replace `MySQL80` with your actual MySQL service name)

## Step 2: Create Database
Open MySQL Workbench or Command Line and run:

```sql
CREATE DATABASE IF NOT EXISTS transformer_issue 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Then run the `database.sql` file to create all tables.

## Step 3: Verify .env File
The file `server/.env` should contain:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=transformer_issue
PORT=5000
```

**Important:** 
- If your MySQL root has no password, leave `DB_PASSWORD=` empty
- If it has a password, enter it after `DB_PASSWORD=`

## Step 4: Test Database Connection
Create a test file `server/test-db.js`:
```javascript
require('dotenv').config();
const mysql = require('mysql2/promise');

async function test() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'transformer_issue'
    });
    console.log('✅ Database connection successful!');
    await connection.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

test();
```

Run it: `node server/test-db.js`

## Step 5: Start Backend Server
```powershell
cd server
npm run dev
```

You should see:
- "Server is running on port 5000"
- "MySQL Database connected successfully"

If you see errors, check:
- MySQL service is running
- Database `transformer_issue` exists
- .env file has correct credentials
- Port 5000 is not in use

