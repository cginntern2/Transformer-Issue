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
  multipleStatements: true // Allow multiple SQL statements
};

async function runMigration() {
  let connection;
  
  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected successfully!\n');

    // Read the migration SQL file
    const sqlFile = path.join(__dirname, '..', 'migrate_database_simple.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');
    
    // Split by semicolon to handle individual ALTER statements
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && s !== 'USE `transformer_issue`;');

    console.log(`Found ${statements.length} SQL statements to execute...\n`);

    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      // Skip empty statements and comments
      if (!statement || statement.startsWith('--') || statement === 'USE `transformer_issue`') {
        continue;
      }

      try {
        await connection.query(statement);
        successCount++;
        
        // Extract table name from ALTER TABLE statement for feedback
        const match = statement.match(/ALTER TABLE `(\w+)`/i);
        const tableName = match ? match[1] : 'unknown';
        const colMatch = statement.match(/ADD COLUMN `(\w+)`/i);
        const colName = colMatch ? colMatch[1] : 'unknown';
        
        console.log(`✓ Added ${colName} to ${tableName}`);
      } catch (error) {
        // If column already exists, that's okay - just skip it
        if (error.code === 'ER_DUP_FIELDNAME') {
          const match = statement.match(/ALTER TABLE `(\w+)`/i);
          const tableName = match ? match[1] : 'unknown';
          const colMatch = statement.match(/ADD COLUMN `(\w+)`/i);
          const colName = colMatch ? colMatch[1] : 'unknown';
          console.log(`⚠ Column ${colName} already exists in ${tableName} (skipping)`);
        } else {
          errorCount++;
          errors.push({ statement: statement.substring(0, 50) + '...', error: error.message });
          console.log(`✗ Error: ${error.message}`);
        }
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log('Migration Summary:');
    console.log(`✓ Successful: ${successCount}`);
    console.log(`⚠ Skipped (already exists): ${statements.length - successCount - errorCount}`);
    if (errorCount > 0) {
      console.log(`✗ Errors: ${errorCount}`);
      errors.forEach(err => {
        console.log(`  - ${err.error}`);
      });
    }
    console.log('='.repeat(50));

    // Verify columns were added
    console.log('\nVerifying columns in rm table...');
    const [columns] = await connection.query(
      "SELECT COLUMN_NAME, DATA_TYPE, COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'rm' ORDER BY ORDINAL_POSITION",
      [dbConfig.database]
    );
    
    console.log('\nColumns in rm table:');
    columns.forEach(col => {
      console.log(`  - ${col.COLUMN_NAME} (${col.DATA_TYPE})`);
    });

    const requiredColumns = ['sl_no', 'product_code', 'items_name', 'opening_qty', 'opening_value', 
                             'received_qty', 'received_value', 'issued_qty', 'issued_value', 
                             'closing_qty', 'closing_value', 'rate'];
    
    const existingColumns = columns.map(c => c.COLUMN_NAME);
    const missingColumns = requiredColumns.filter(col => !existingColumns.includes(col));
    
    if (missingColumns.length === 0) {
      console.log('\n✓ All required columns are present in rm table!');
    } else {
      console.log('\n⚠ Missing columns:', missingColumns.join(', '));
    }

    console.log('\n✓ Migration completed!');
    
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

runMigration();

