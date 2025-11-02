const mysql = require('mysql2/promise');
const path = require('path');

// Load .env from server directory
require('dotenv').config({ path: path.join(__dirname, '.env') });

const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue'
};

async function checkDuplicates() {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database...\n');
    
    // Get all records grouped by items_name and month
    const [rows] = await connection.query(`
      SELECT 
        items_name,
        month,
        COUNT(*) as count,
        GROUP_CONCAT(id ORDER BY id) as ids,
        GROUP_CONCAT(sl_no ORDER BY id) as sl_nos
      FROM rm
      GROUP BY items_name, month
      HAVING COUNT(*) > 1
      ORDER BY count DESC
    `);
    
    if (rows.length === 0) {
      console.log('✓ No duplicate Items Name + Month combinations found in database.');
      console.log('All records have unique Items Name per month.\n');
    } else {
      console.log(`⚠️  Found ${rows.length} duplicate Items Name + Month combinations:\n`);
      rows.forEach((row, idx) => {
        console.log(`${idx + 1}. "${row.items_name}" in ${row.month}:`);
        console.log(`   Count: ${row.count} records`);
        console.log(`   IDs: ${row.ids}`);
        console.log(`   SL #s: ${row.sl_nos}\n`);
      });
    }
    
    // Count total records
    const [countResult] = await connection.query('SELECT COUNT(*) as count FROM rm');
    console.log(`\nTotal records in database: ${countResult[0].count}`);
    
    // Count by month
    const [monthCounts] = await connection.query(`
      SELECT month, COUNT(*) as count 
      FROM rm 
      GROUP BY month 
      ORDER BY month DESC
    `);
    
    console.log('\nRecords by month:');
    monthCounts.forEach(m => {
      console.log(`  ${m.month}: ${m.count} records`);
    });
    
    // Check for the 5 duplicate items from Excel
    const duplicateItems = [
      'Double Key Spacer 2X50X74mm',
      'Temperature Meter 250kva',
      'CRGO 23PH085',
      'CRGO 23JGSD080',
      'Aluminium Channel'
    ];
    
    console.log('\n\nChecking for known duplicate items from Excel:');
    console.log('='.repeat(80));
    
    for (const itemName of duplicateItems) {
      const [results] = await connection.query(
        'SELECT id, month, sl_no, product_code FROM rm WHERE items_name = ? ORDER BY month, sl_no',
        [itemName]
      );
      
      if (results.length > 0) {
        console.log(`\n"${itemName}":`);
        const byMonth = {};
        results.forEach(r => {
          if (!byMonth[r.month]) byMonth[r.month] = [];
          byMonth[r.month].push(`SL#${r.sl_no} (ID:${r.id})`);
        });
        
        Object.keys(byMonth).forEach(month => {
          console.log(`  ${month}: ${byMonth[month].length} record(s) - ${byMonth[month].join(', ')}`);
        });
      }
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.message.includes('password')) {
      console.error('\n⚠️  Database password issue. Make sure server/.env has correct DB_PASSWORD.');
    }
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

checkDuplicates();

