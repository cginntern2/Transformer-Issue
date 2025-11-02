const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool for better performance
// Clean password - remove quotes if present
const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
});

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('MySQL Database connected successfully');
    connection.release();
  })
  .catch(err => {
    console.error('MySQL Database connection error:', err.message);
  });

module.exports = pool;

