# How to Run the Transformer Issue Tracker

## Prerequisites

Before running the application, make sure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB** (local installation or connection string)
   - Download from: https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
   - Verify installation: `mongod --version`

## Installation Steps

### Step 1: Install All Dependencies

Open PowerShell or Command Prompt in the project directory and run:

```bash
npm run install-all
```

This will install dependencies for:
- Root directory (for running both frontend and backend together)
- Server directory (backend)
- Client directory (frontend)

**Alternative (manual installation):**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2: Set Up MongoDB

**Option A: Local MongoDB**
1. Make sure MongoDB is installed and running
2. Start MongoDB service (usually runs automatically)
3. The app will connect to: `mongodb://localhost:27017/transformer_issue`

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get your connection string
3. Create a `.env` file in the `server` directory:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

**Option C: Create .env file (optional)**
If you want to customize the MongoDB connection, create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/transformer_issue
```

### Step 3: Run the Application

You have two options:

#### Option A: Run Both Frontend and Backend Together (Recommended)

From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on: `http://localhost:5000`
- Frontend app on: `http://localhost:3000`

#### Option B: Run Separately

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```

### Step 4: Open the Application

Once both servers are running, open your browser and navigate to:
```
http://localhost:3000
```

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongooseServerSelectionError"**
- Make sure MongoDB is running
- Check if MongoDB service is started: `mongod`
- Verify connection string in `server/index.js` or `.env` file

**Error: "ECONNREFUSED"**
- MongoDB might not be running
- Check if MongoDB is installed correctly
- Try restarting MongoDB service

### Port Already in Use

**Error: "Port 5000 is already in use"**
- Change the port in `server/index.js` or `.env` file
- Update `client/src/pages/*.js` files to use the new port

**Error: "Port 3000 is already in use"**
- React will automatically try the next available port (3001, 3002, etc.)
- Or kill the process using port 3000

### Dependencies Issues

**Error: "Module not found"**
```bash
# Delete node_modules and reinstall
cd server
rm -rf node_modules package-lock.json
npm install

cd ../client
rm -rf node_modules package-lock.json
npm install
```

**Error: "react-scripts: command not found"**
```bash
cd client
npm install react-scripts --save-dev
```

## Quick Start (Summary)

```bash
# 1. Install all dependencies
npm run install-all

# 2. Make sure MongoDB is running
# (Start MongoDB service or use MongoDB Atlas)

# 3. Run the application
npm run dev

# 4. Open browser
# http://localhost:3000
```

## Available Scripts

- `npm run dev` - Run both frontend and backend
- `npm run server` - Run only the backend
- `npm run client` - Run only the frontend
- `npm run install-all` - Install all dependencies

## Next Steps

Once the application is running:
1. The dashboard will show system status
2. Create stores from the "Stores" menu
3. Add raw materials manually or via Excel upload from "Raw Materials" menu
4. Track transformer raw materials across different stores

Enjoy using the Transformer Issue Tracker! 🚀

