# Port Configuration Guide

## Default Ports

- **Backend Server**: Port `5000`
- **Frontend App**: Port `3000`
- **MongoDB**: Port `27017`

## If Ports Are Blocked or Already in Use

### Option 1: Change Ports via Environment Variables

#### For Backend Port (Default: 5000)

Create or edit `server/.env` file:
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/transformer_issue
```

#### For Frontend Port (Default: 3000)

The React app will automatically try the next available port (3001, 3002, etc.) if 3000 is in use.

To force a specific port, create or edit `client/.env` file:
```
PORT=3001
REACT_APP_API_URL=http://localhost:5001/api
```

**Important**: If you change the backend port, you MUST update `REACT_APP_API_URL` in `client/.env` to match!

### Option 2: Use Different Ports via Command Line

#### Change Backend Port:
```bash
cd server
set PORT=5001 && npm run dev
```

Or in PowerShell:
```powershell
cd server
$env:PORT=5001; npm run dev
```

#### Change Frontend Port:
```bash
cd client
set PORT=3001 && npm start
```

Or in PowerShell:
```powershell
cd client
$env:PORT=3001; npm start
```

### Option 3: Update All API URLs in Code

If you need to use completely different ports, update the API URL in these files:

1. `client/src/pages/Dashboard.js` (line 6)
2. `client/src/pages/Stores.js` (line 6)
3. `client/src/pages/RawMaterials.js` (line 6)

Change:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

To your new port:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:YOUR_PORT/api';
```

## Quick Fix Script

Create these batch files for easy port changes:

### `start-custom-ports.bat`
```batch
@echo off
echo Starting with custom ports...
echo Backend: 5001
echo Frontend: 3001
echo.

cd server
start "Backend Server" cmd /k "set PORT=5001 && npm run dev"

timeout /t 3

cd ../client
start "Frontend App" cmd /k "set PORT=3001 && set REACT_APP_API_URL=http://localhost:5001/api && npm start"

echo.
echo Both servers starting...
echo Backend: http://localhost:5001
echo Frontend: http://localhost:3001
pause
```

## Checking If Ports Are Available

### Windows Command:
```bash
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

If ports are in use, you'll see a process ID. To free the port:
```bash
taskkill /PID <process_id> /F
```

### PowerShell:
```powershell
Get-NetTCPConnection -LocalPort 5000
Get-NetTCPConnection -LocalPort 3000
```

## Recommended Port Ranges

If you're behind a firewall or corporate network, try these ports:
- Backend: `5000-5010` or `8000-8010`
- Frontend: `3000-3010` or `8080-8090`

## Complete Example: Using Ports 5001 and 3001

1. **Create `server/.env`:**
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/transformer_issue
```

2. **Create `client/.env`:**
```
PORT=3001
REACT_APP_API_URL=http://localhost:5001/api
```

3. **Run the app:**
```bash
npm run dev
```

4. **Access at:**
- Frontend: http://localhost:3001
- Backend API: http://localhost:5001/api

## Troubleshooting

**Error: "Address already in use"**
- Port is occupied by another application
- Use `netstat` to find and kill the process, or change to a different port

**Error: "Cannot connect to backend"**
- Make sure `REACT_APP_API_URL` in `client/.env` matches the backend port
- Check if backend is actually running
- Check browser console for CORS errors

**Firewall blocking ports:**
- Add exceptions for Node.js in Windows Firewall
- Or use ports that are already allowed (like 80, 443, 8080)

