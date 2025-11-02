# MySQL Connection Troubleshooting

## The Backend Cannot Connect to MySQL

If you see "Unable to connect to database" error, follow these steps:

### Step 1: Check if MySQL is Running

**Windows:**
1. Open Services (Press Win+R, type `services.msc`, press Enter)
2. Look for "MySQL" or "MySQL80" service
3. Make sure it's "Running"
4. If not, right-click and select "Start"

**Or via Command Line:**
```powershell
Get-Service | Where-Object {$_.Name -like "*mysql*"}
```

### Step 2: Create MySQL Configuration File

Create a file `server/.env` with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=transformer_issue
PORT=5000
```

**Important:** Replace `your_mysql_password` with your actual MySQL root password. If you haven't set a password, leave it empty: `DB_PASSWORD=`

### Step 3: Create the Database

1. Open MySQL Command Line or MySQL Workbench
2. Run the database.sql file:
   ```sql
   source C:\Users\CGIT\Desktop\Transformer Issue\database.sql;
   ```
   
   Or in MySQL Workbench:
   - File → Open SQL Script → Select `database.sql`
   - Click Execute (⚡)

### Step 4: Verify Database Exists

```sql
SHOW DATABASES;
```

You should see `transformer_issue` in the list.

### Step 5: Test MySQL Connection

Open MySQL Command Line:
```bash
mysql -u root -p
```

If it asks for a password, enter your MySQL root password (or just press Enter if no password).

### Step 6: Restart Backend Server

After setting up MySQL:
1. Close the backend PowerShell window
2. Open a new terminal in the project directory
3. Run: `cd server && npm run dev`

### Common Issues:

**Issue: "Access denied for user 'root'@'localhost'"**
- Solution: Check your MySQL password in `server/.env`
- Or create a new MySQL user with proper permissions

**Issue: "Unknown database 'transformer_issue'"**
- Solution: Run the `database.sql` file to create the database

**Issue: "Can't connect to MySQL server"**
- Solution: Make sure MySQL service is running
- Check if MySQL is on port 3306 (default)

**Issue: "Port 5000 already in use"**
- Solution: Kill the process using port 5000 or change PORT in `server/.env`

### Quick Test:

Test the database connection directly:
```javascript
// Create a test file: server/test-db.js
const db = require('./config/database');
db.query('SELECT 1 as test')
  .then(([rows]) => console.log('Database OK:', rows))
  .catch(err => console.error('Database Error:', err));
```

Run it: `node server/test-db.js`

