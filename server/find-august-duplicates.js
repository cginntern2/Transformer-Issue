const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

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
  const workbook = xlsx.readFile(filePath);
  let rmSheetName = null;
  for (const sheetName of workbook.SheetNames) {
    if (sheetName.toLowerCase().includes('rm')) {
      rmSheetName = sheetName;
      break;
    }
  }
  
  const worksheet = workbook.Sheets[rmSheetName];
  const month = extractMonth(worksheet);
  
  console.log(`Excel Month: ${month}\n`);
  console.log('⚠️  Note: This script analyzes the current Excel file (c.xlsx)');
  console.log('If you uploaded a different file for August, please upload it as c.xlsx first.\n');
  
  const data = xlsx.utils.sheet_to_json(worksheet, {
    defval: '',
    raw: false,
    header: 1
  });
  
  const itemsNameMap = {};
  const duplicates = [];
  
  // Process rows starting from row 6 (index 5)
  for (let i = 5; i < data.length; i++) {
    const row = data[i];
    
    if (!row || row.length === 0) continue;
    
    const product_code = cleanStringValue(row[1]);
    const items_name = cleanStringValue(row[3]);
    const finalItemsName = items_name || product_code;
    
    if (!finalItemsName) continue;
    
    if (itemsNameMap[finalItemsName]) {
      // Duplicate found
      duplicates.push({
        excelRow: i + 1,
        items_name: finalItemsName,
        product_code: product_code || '(empty)',
        firstSeenAt: itemsNameMap[finalItemsName].excelRow,
        firstProductCode: itemsNameMap[finalItemsName].product_code || '(empty)'
      });
    } else {
      // First occurrence
      itemsNameMap[finalItemsName] = {
        excelRow: i + 1,
        product_code: product_code
      };
    }
  }
  
  console.log(`Total unique items: ${Object.keys(itemsNameMap).length}`);
  console.log(`Duplicate items found: ${duplicates.length}\n`);
  
  if (duplicates.length > 0) {
    console.log('⚠️  DUPLICATE ITEMS (will be skipped during upload):');
    console.log('='.repeat(100));
    duplicates.forEach((dup, idx) => {
      console.log(`\n${idx + 1}. "${dup.items_name}"`);
      console.log(`   First occurrence: Row ${dup.firstSeenAt} (Product Code: ${dup.firstProductCode})`);
      console.log(`   Duplicate: Row ${dup.excelRow} (Product Code: ${dup.product_code})`);
      console.log(`   → Row ${dup.excelRow} will be SKIPPED as duplicate`);
    });
    
    console.log(`\n\nSummary:`);
    console.log(`✓ First occurrences (${Object.keys(itemsNameMap).length} items) will be inserted`);
    console.log(`✗ Duplicates (${duplicates.length} items) will be skipped`);
    console.log(`\nExpected insertions: ${Object.keys(itemsNameMap).length} rows`);
    console.log(`Rows that will be skipped: ${duplicates.length} duplicate rows`);
    
    if (duplicates.length === 5) {
      console.log(`\n✓ This matches the 5 missing rows! (798 - 793 = 5)`);
    }
  } else {
    console.log('✓ No duplicates found in Excel file.');
    console.log('All rows should be inserted.');
  }
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

