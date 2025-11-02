const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config();

const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue'
};

async function checkData() {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database\n');
    
    const [rows] = await connection.query(
      'SELECT id, sl_no, month, product_code, items_name, opening_qty, opening_value, received_qty, received_value, issued_qty, issued_value, closing_qty, closing_value, rate FROM rm LIMIT 10'
    );
    
    console.log('First 10 rows from rm table:');
    console.log('='.repeat(100));
    
    if (rows.length === 0) {
      console.log('No data found in rm table');
    } else {
      rows.forEach((row, idx) => {
        console.log(`\nRow ${idx + 1}:`);
        console.log(`  ID: ${row.id}`);
        console.log(`  SL #: ${row.sl_no}`);
        console.log(`  Month: ${row.month}`);
        console.log(`  Product Code: ${row.product_code}`);
        console.log(`  Items Name: ${row.items_name}`);
        console.log(`  Opening Qty: ${row.opening_qty} (type: ${typeof row.opening_qty})`);
        console.log(`  Opening Value: ${row.opening_value} (type: ${typeof row.opening_value})`);
        console.log(`  Received Qty: ${row.received_qty} (type: ${typeof row.received_qty})`);
        console.log(`  Received Value: ${row.received_value} (type: ${typeof row.received_value})`);
        console.log(`  Issued Qty: ${row.issued_qty} (type: ${typeof row.issued_qty})`);
        console.log(`  Issued Value: ${row.issued_value} (type: ${typeof row.issued_value})`);
        console.log(`  Closing Qty: ${row.closing_qty} (type: ${typeof row.closing_qty})`);
        console.log(`  Closing Value: ${row.closing_value} (type: ${typeof row.closing_value})`);
        console.log(`  Rate: ${row.rate} (type: ${typeof row.rate})`);
      });
    }
    
    console.log(`\nTotal rows in rm table: ${rows.length}`);
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

checkData();

