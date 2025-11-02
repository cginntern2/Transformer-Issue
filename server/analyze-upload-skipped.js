const xlsx = require('xlsx');
const mysql = require('mysql2/promise');
require('dotenv').config();

const cleanPassword = process.env.DB_PASSWORD ? process.env.DB_PASSWORD.replace(/^["']|["']$/g, '') : '';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: cleanPassword,
  database: process.env.DB_NAME || 'transformer_issue'
};

// Helper functions (same as in routes/rawmaterials.js)
function cleanNumericValue(value) {
  if (!value || value === null || value === undefined) return 0;
  const str = value.toString().trim();
  if (str === '-' || str === ' - ' || str === ' -' || str === '- ') {
    return 0;
  }
  const cleaned = str.replace(/,/g, '').replace(/\s/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

function cleanStringValue(value) {
  if (!value || value === null || value === undefined) return null;
  const str = value.toString().trim();
  return str.length > 0 ? str : null;
}

function extractMonth(worksheet) {
  try {
    const cellA3 = worksheet['A3'];
    if (cellA3 && cellA3.v) {
      const value = cellA3.v.toString().trim();
      const match = value.match(/Month:\s*([A-Za-z]+-\d{4})/i);
      if (match && match[1]) {
        return match[1];
      }
    }
    return null;
  } catch (error) {
    return null;
  }
}

async function analyzeSkipped() {
  let connection;
  const filePath = require('path').join(__dirname, '..', 'c.xlsx');
  
  try {
    // Read Excel file
    const workbook = xlsx.readFile(filePath);
    let rmSheetName = null;
    for (const sheetName of workbook.SheetNames) {
      if (sheetName.toLowerCase().includes('rm')) {
        rmSheetName = sheetName;
        break;
      }
    }
    
    if (!rmSheetName) {
      console.log('RM sheet not found');
      process.exit(1);
    }
    
    const worksheet = workbook.Sheets[rmSheetName];
    const month = extractMonth(worksheet);
    console.log(`Month: ${month}\n`);
    
    const data = xlsx.utils.sheet_to_json(worksheet, {
      defval: '',
      raw: false,
      header: 1
    });
    
    console.log(`Total rows in Excel: ${data.length}`);
    console.log(`Data rows (starting from row 6): ${data.length - 5}\n`);
    
    // Connect to database
    connection = await mysql.createConnection(dbConfig);
    
    const skippedRows = [];
    let processedCount = 0;
    
    // Process rows starting from row 6 (index 5)
    for (let i = 5; i < data.length; i++) {
      const row = data[i];
      
      // Skip empty rows
      if (!row || row.length === 0 || !row.some(cell => cell && cell.toString().trim().length > 0)) {
        continue;
      }
      
      processedCount++;
      
      try {
        const product_code = cleanStringValue(row[1]);
        const items_name = cleanStringValue(row[3]);
        
        // Check if row has quantity data
        const hasQuantityData = cleanNumericValue(row[5]) > 0 || cleanNumericValue(row[6]) > 0 ||
                                cleanNumericValue(row[7]) > 0 || cleanNumericValue(row[8]) > 0 ||
                                cleanNumericValue(row[9]) > 0 || cleanNumericValue(row[10]) > 0 ||
                                cleanNumericValue(row[11]) > 0 || cleanNumericValue(row[12]) > 0;
        
        // Determine final names
        const finalItemsName = items_name || product_code || (hasQuantityData ? `Item-${processedCount}` : 'Unnamed Item');
        const finalProductCode = product_code || (items_name ? `AUTO-${processedCount}` : `ITEM-${processedCount}`);
        
        // Check why this row would be skipped
        const reasons = [];
        
        // Reason 1: Missing both Product Code and Items Name AND no quantity data
        if (!product_code && !items_name && !hasQuantityData) {
          reasons.push('Missing both Product Code and Items Name, and no quantity data');
          skippedRows.push({
            excelRow: i + 1,
            reason: reasons.join('; '),
            product_code: product_code || '(empty)',
            items_name: items_name || '(empty)',
            hasQuantityData
          });
          continue;
        }
        
        // Reason 2: Duplicate Items Name + Month
        if (finalItemsName && finalItemsName !== 'Unnamed Item' && month) {
          const [existing] = await connection.query(
            'SELECT id FROM rm WHERE items_name = ? AND month = ?',
            [finalItemsName, month]
          );
          
          if (existing.length > 0) {
            reasons.push(`Duplicate: Items Name "${finalItemsName}" already exists for ${month}`);
            skippedRows.push({
              excelRow: i + 1,
              reason: reasons.join('; '),
              product_code: finalProductCode,
              items_name: finalItemsName,
              existing_id: existing[0].id
            });
            continue;
          }
        }
        
      } catch (error) {
        skippedRows.push({
          excelRow: i + 1,
          reason: `Error: ${error.message}`,
          product_code: row[1] || 'N/A',
          items_name: row[3] || 'N/A'
        });
      }
    }
    
    console.log(`\nTotal processed rows: ${processedCount}`);
    console.log(`Rows that would be skipped: ${skippedRows.length}\n`);
    
    if (skippedRows.length > 0) {
      console.log('Skipped Rows Details:');
      console.log('='.repeat(100));
      skippedRows.forEach((item, idx) => {
        console.log(`\n${idx + 1}. Excel Row ${item.excelRow}:`);
        console.log(`   Reason: ${item.reason}`);
        console.log(`   Product Code: ${item.product_code}`);
        console.log(`   Items Name: ${item.items_name}`);
        if (item.existing_id) {
          console.log(`   Existing Record ID: ${item.existing_id}`);
        }
      });
    } else {
      console.log('No rows would be skipped based on current logic.');
      console.log('This means the 5 missing rows might be due to:');
      console.log('1. Empty rows that were filtered out');
      console.log('2. Database insertion errors that occurred during upload');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

analyzeSkipped();

