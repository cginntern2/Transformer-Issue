const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Clean password - remove quotes if present
const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue',
  multipleStatements: true
};

async function addMonthColumn() {
  let connection;
  
  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected successfully!\n');

    const tables = ['rm', 'consumable', 'spare_parts', 'reusable'];
    
    for (const table of tables) {
      try {
        // Check if column already exists
        const [columns] = await connection.query(
          `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
           WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = 'month'`,
          [dbConfig.database, table]
        );
        
        if (columns.length > 0) {
          console.log(`⚠ Column 'month' already exists in ${table} table (skipping)`);
        } else {
          // Add month column
          await connection.query(
            `ALTER TABLE \`${table}\` 
             ADD COLUMN \`month\` VARCHAR(20) NULL COMMENT 'Month-Year (e.g., Sep-2025)' AFTER \`id\``
          );
          console.log(`✓ Added month column to ${table} table`);
          
          // Add index
          try {
            await connection.query(
              `ALTER TABLE \`${table}\` ADD INDEX \`idx_month\` (\`month\`)`
            );
            console.log(`✓ Added index on month column in ${table} table`);
          } catch (indexError) {
            if (indexError.code !== 'ER_DUP_KEYNAME') {
              console.log(`⚠ Could not add index on ${table}: ${indexError.message}`);
            }
          }
        }
      } catch (error) {
        if (error.code === 'ER_DUP_FIELDNAME') {
          console.log(`⚠ Column 'month' already exists in ${table} table (skipping)`);
        } else {
          console.error(`✗ Error adding column to ${table}: ${error.message}`);
        }
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log('Month column migration completed!');
    console.log('='.repeat(50));

    // Verify columns
    console.log('\nVerifying month column in rm table...');
    const [columns] = await connection.query(
      "SELECT COLUMN_NAME, DATA_TYPE, COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'rm' AND COLUMN_NAME = 'month'",
      [dbConfig.database]
    );
    
    if (columns.length > 0) {
      console.log('✓ Month column is present in rm table!');
      console.log(`  Column details: ${columns[0].COLUMN_NAME} (${columns[0].DATA_TYPE})`);
    } else {
      console.log('⚠ Month column not found in rm table');
    }
    
  } catch (error) {
    console.error('\n✗ Migration failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\nDatabase connection closed.');
    }
  }
}

addMonthColumn();

