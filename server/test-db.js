require('dotenv').config();
const mysql = require('mysql2/promise');

async function test() {
  console.log('Testing MySQL connection...');
  console.log('Config:', {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ? '***' : '(empty)',
    database: process.env.DB_NAME || 'transformer_issue'
  });
  
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'transformer_issue'
    });
    console.log('\n✅ Database connection successful!');
    
    const [rows] = await connection.query('SELECT 1 as test');
    console.log('✅ Query test successful:', rows);
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database connection failed!');
    console.error('Error:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check if MySQL service is running');
    console.error('2. Verify database "transformer_issue" exists');
    console.error('3. Check username and password in server/.env');
    console.error('4. Make sure MySQL is accessible on localhost');
    process.exit(1);
  }
}

test();

