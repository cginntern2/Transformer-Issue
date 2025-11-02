# Transformer Issue Tracker

A comprehensive web application for tracking transformer raw materials across different stores. This system helps classify products into different stores and monitor transformer issue status on a daily basis.

## Features

- **Dashboard**: Overview with summary cards and system status
- **Store Management**: Create and manage stores (Starting, Intermediate, Final)
- **Raw Materials (RM) Management**: Track and manage raw materials with Excel upload support
- **Excel Upload**: Bulk import raw materials while automatically skipping duplicates
- **Real-time Statistics**: Live counts and status updates

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- React Icons
- Modern CSS with blue and white theme

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Multer for file uploads
- XLSX for Excel file processing

## Project Structure

```
transformer-issue-tracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   └── Sidebar.js
│   │   ├── pages/         # Page components
│   │   │   ├── Dashboard.js
│   │   │   ├── Stores.js
│   │   │   └── RawMaterials.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   │   ├── Store.js
│   │   ├── RawMaterial.js
│   │   └── StoreInventory.js
│   ├── routes/            # API routes
│   │   ├── stores.js
│   │   └── rawmaterials.js
│   ├── index.js
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- **Node.js** (version 14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download Community Edition](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud option)

### Quick Setup

1. **Install all dependencies** (from root directory):
   ```bash
   npm run install-all
   ```
   This installs dependencies for root, server, and client automatically.

2. **Set up MongoDB**
   - **Local MongoDB**: Make sure MongoDB service is running
   - **MongoDB Atlas**: Get connection string and create `server/.env` file:
     ```
     MONGODB_URI=your_atlas_connection_string
     PORT=5000
     ```

3. **Run the application**:
   ```bash
   npm run dev
   ```

4. **Open your browser**: `http://localhost:3000`

### Manual Installation (Alternative)

1. **Install root dependencies**:
   ```bash
   npm install
   ```

2. **Install backend dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../client
   npm install
   ```

For detailed setup instructions, see [SETUP.md](SETUP.md)

## Running the Application

### Development Mode (Both Frontend and Backend)

From the root directory:
```bash
npm run dev
```

This will start both the backend server (port 5000) and the React frontend (port 3000).

### Running Separately

**Backend only:**
```bash
cd server
npm run dev
```

**Frontend only:**
```bash
cd client
npm start
```

## Usage

### Dashboard
- View summary statistics for stores, raw materials, and products
- Check backend and database connection status

### Stores
- Click "Stores" in the sidebar to manage stores
- Add new stores with type (Starting, Intermediate, or Final Product Store)
- Edit or delete existing stores

### Raw Materials
- Click "Raw Materials" in the sidebar
- Add raw materials manually or use the "Upload Excel" button
- Manage your raw materials inventory
- Excel file format:
  - Required columns: `name` (or `Name`), `code` (or `Code`)
  - Optional columns: `category`, `description`, `unit`
  - Duplicate raw materials (same code) are automatically skipped

## API Endpoints

### Stores
- `GET /api/stores` - Get all stores
- `POST /api/stores` - Create a new store
- `PUT /api/stores/:id` - Update a store
- `DELETE /api/stores/:id` - Delete a store

### Raw Materials
- `GET /api/rawmaterials` - Get all raw materials
- `POST /api/rawmaterials` - Create a new raw material
- `POST /api/rawmaterials/upload` - Upload raw materials from Excel file
- `PUT /api/rawmaterials/:id` - Update a raw material
- `DELETE /api/rawmaterials/:id` - Delete a raw material

### Health Check
- `GET /api/health` - Check backend and database status

## Design

The application features a modern, clean design with:
- **Color Scheme**: Blue and white theme as specified
- **Layout**: Fixed sidebar navigation with main content area
- **Responsive**: Works on desktop and mobile devices
- **UI Components**: Cards, modals, and modern form inputs

## Notes

- The system is designed to track transformer raw materials across multiple stores
- Starting stores are where raw materials begin
- Final product stores contain the finished transformer products
- Intermediate stores are for work-in-progress items
- Excel upload automatically skips duplicate products based on product code

## Troubleshooting

1. **Backend not connecting**: Make sure MongoDB is running and the connection string is correct
2. **CORS errors**: Ensure the backend is running on port 5000 and CORS is enabled
3. **Excel upload fails**: Check that the file has the required columns (name and code)
4. **Sidebar counts not updating**: Refresh the page or navigate to a different page and back

## License

ISC

