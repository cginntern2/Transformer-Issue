const mysql = require('mysql2/promise');
require('dotenv').config();

const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue'
};

async function deleteAllRM() {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database...\n');
    
    // First, check how many records exist
    const [countResult] = await connection.query('SELECT COUNT(*) as count FROM rm');
    const count = countResult[0].count;
    
    console.log(`Found ${count} records in rm table.`);
    
    if (count === 0) {
      console.log('No records to delete.');
      return;
    }
    
    // Delete all records
    const [result] = await connection.query('DELETE FROM rm');
    
    console.log(`\n✓ Successfully deleted ${result.affectedRows} records from rm table.`);
    
    // Verify deletion
    const [verifyResult] = await connection.query('SELECT COUNT(*) as count FROM rm');
    console.log(`\nVerification: ${verifyResult[0].count} records remaining.`);
    
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

deleteAllRM();

