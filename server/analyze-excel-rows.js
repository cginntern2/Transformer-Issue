const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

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
  console.log(`Month: ${month || 'Not found'}\n`);
  
  const data = xlsx.utils.sheet_to_json(worksheet, {
    defval: '',
    raw: false,
    header: 1
  });
  
  console.log(`Total rows in Excel: ${data.length}`);
  console.log(`Data rows (starting from row 6): ${data.length - 5}\n`);
  
  const skippedRows = [];
  const validRows = [];
  let emptyRows = 0;
  let processedCount = 0;
  
  // Process rows starting from row 6 (index 5)
  for (let i = 5; i < data.length; i++) {
    const row = data[i];
    
    // Skip empty rows
    if (!row || row.length === 0 || !row.some(cell => cell && cell.toString().trim().length > 0)) {
      emptyRows++;
      continue;
    }
    
    processedCount++;
    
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
    
    // This row would be valid for insertion
    validRows.push({
      excelRow: i + 1,
      product_code: finalProductCode,
      items_name: finalItemsName,
      hasQuantityData
    });
  }
  
  console.log(`\nAnalysis Results:`);
  console.log('='.repeat(100));
  console.log(`Total rows processed (excluding empty): ${processedCount}`);
  console.log(`Empty rows skipped: ${emptyRows}`);
  console.log(`Valid rows (would be inserted): ${validRows.length}`);
  console.log(`Rows that would be skipped: ${skippedRows.length}`);
  console.log(`\nExpected to insert: ${validRows.length}`);
  console.log(`Actual inserted: 793`);
  console.log(`Difference: ${validRows.length - 793} rows missing\n`);
  
  if (skippedRows.length > 0) {
    console.log('\nRows that would be skipped (first 20):');
    console.log('='.repeat(100));
    skippedRows.slice(0, 20).forEach((item, idx) => {
      console.log(`${idx + 1}. Excel Row ${item.excelRow}: ${item.reason}`);
      console.log(`   Product Code: ${item.product_code}, Items Name: ${item.items_name}`);
    });
  }
  
  if (validRows.length !== 793) {
    console.log('\n⚠️  Discrepancy detected!');
    console.log(`Expected ${validRows.length} rows to be inserted, but only 793 were inserted.`);
    console.log(`This could be due to:`);
    console.log(`1. Duplicate Items Name + Month combinations (same item in same month)`);
    console.log(`2. Database insertion errors that occurred during upload`);
    console.log(`3. The upload was interrupted or failed partially`);
    console.log(`\nTo find duplicates, check if the same items_name appears multiple times in the same month.`);
  }
  
  // Check for potential duplicates in valid rows
  const itemsNameMap = {};
  const potentialDuplicates = [];
  
  validRows.forEach(row => {
    if (itemsNameMap[row.items_name]) {
      potentialDuplicates.push({
        excelRow: row.excelRow,
        items_name: row.items_name,
        firstSeenAt: itemsNameMap[row.items_name]
      });
    } else {
      itemsNameMap[row.items_name] = row.excelRow;
    }
  });
  
  if (potentialDuplicates.length > 0) {
    console.log(`\n⚠️  Found ${potentialDuplicates.length} potential duplicate Items Names in Excel file:`);
    potentialDuplicates.slice(0, 20).forEach((dup, idx) => {
      console.log(`${idx + 1}. Row ${dup.excelRow}: "${dup.items_name}" (first seen at row ${dup.firstSeenAt})`);
    });
    console.log(`\nThese duplicates would cause rows to be skipped during upload.`);
  }
  
} catch (error) {
  console.error('Error:', error.message);
  console.error(error.stack);
  process.exit(1);
}

