const mysql = require('mysql2/promise');
require('dotenv').config();

const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue'
};

async function testAPI() {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Testing API query...\n');
    
    const [rawMaterials] = await connection.query(
      'SELECT * FROM rm ORDER BY month DESC, sl_no ASC LIMIT 5'
    );
    
    console.log('API Response (first 5 rows):');
    console.log('='.repeat(100));
    
    rawMaterials.forEach((rm, idx) => {
      console.log(`\nRow ${idx + 1}:`);
      console.log(JSON.stringify({
        id: rm.id,
        month: rm.month,
        sl_no: rm.sl_no,
        product_code: rm.product_code,
        items_name: rm.items_name,
        opening_qty: rm.opening_qty,
        opening_value: rm.opening_value,
        received_qty: rm.received_qty,
        received_value: rm.received_value,
        issued_qty: rm.issued_qty,
        issued_value: rm.issued_value,
        closing_qty: rm.closing_qty,
        closing_value: rm.closing_value,
        rate: rm.rate
      }, null, 2));
    });
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

testAPI();

