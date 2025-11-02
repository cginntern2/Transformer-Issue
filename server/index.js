const express = require('express');
const cors = require('cors');
const db = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/stores', require('./routes/stores'));
app.use('/api/rawmaterials', require('./routes/rawmaterials'));
app.use('/api/consumable', require('./routes/consumable'));
app.use('/api/spareparts', require('./routes/spareparts'));
app.use('/api/reusable', require('./routes/reusable'));

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 as connected');
    res.json({ 
      status: 'Backend Connected',
      message: 'API server is responding correctly',
      database: rows[0] ? 'Connected' : 'Disconnected'
    });
  } catch (error) {
    res.json({ 
      status: 'Backend Connected',
      message: 'API server is responding correctly',
      database: 'Disconnected',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

