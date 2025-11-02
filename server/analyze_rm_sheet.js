const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

try {
  console.log('Reading Excel file: c.xlsx\n');
  const workbook = xlsx.readFile(filePath);
  
  // Find RM sheet
  let rmSheetName = null;
  for (const sheetName of workbook.SheetNames) {
    if (sheetName.toLowerCase().includes('rm')) {
      rmSheetName = sheetName;
      break;
    }
  }
  
  if (!rmSheetName) {
    console.log('Available sheets:', workbook.SheetNames.join(', '));
    process.exit(1);
  }
  
  console.log(`Reading sheet: "${rmSheetName}"\n`);
  
  const worksheet = workbook.Sheets[rmSheetName];
  
  // Get range
  const range = xlsx.utils.decode_range(worksheet['!ref'] || 'A1:Z1');
  console.log(`Sheet dimensions: ${range.e.r + 1} rows x ${range.e.c + 1} columns\n`);
  
  // Convert to JSON with header row
  const data = xlsx.utils.sheet_to_json(worksheet, { 
    defval: null,
    raw: false,
    header: 1  // Get as array of arrays
  });
  
  // Find first row with actual data (skip headers)
  let headerRowIndex = 0;
  for (let i = 0; i < Math.min(10, data.length); i++) {
    if (data[i] && data[i].some(cell => cell && cell.toString().trim().length > 0)) {
      headerRowIndex = i;
      break;
    }
  }
  
  const headers = data[headerRowIndex] || [];
  
  // Filter out null/empty headers
  const meaningfulHeaders = headers
    .map((h, idx) => ({ name: h, index: idx }))
    .filter(h => h.name && h.name.toString().trim().length > 0);
  
  console.log('Column Headers (with data):');
  console.log('='.repeat(80));
  meaningfulHeaders.forEach((h, idx) => {
    console.log(`${idx + 1}. Column ${h.index}: "${h.name}"`);
  });
  console.log('='.repeat(80));
  
  // Show sample rows with meaningful data
  console.log('\nSample Data Rows (first 5 rows with data):\n');
  let rowsShown = 0;
  for (let i = headerRowIndex + 1; i < data.length && rowsShown < 5; i++) {
    const row = data[i];
    if (!row || row.every(cell => !cell || cell.toString().trim().length === 0)) {
      continue;
    }
    
    console.log(`Row ${i + 1}:`);
    meaningfulHeaders.forEach(h => {
      const value = row[h.index];
      if (value !== null && value !== undefined && value.toString().trim().length > 0) {
        console.log(`  ${h.name}: ${value}`);
      }
    });
    console.log('');
    rowsShown++;
  }
  
  // Convert with proper headers
  const jsonData = xlsx.utils.sheet_to_json(worksheet, { 
    defval: null,
    raw: false,
    range: headerRowIndex  // Start from header row
  });
  
  console.log(`\nTotal rows with data: ${jsonData.length}`);
  console.log(`\nColumn count: ${meaningfulHeaders.length}`);
  
} catch (error) {
  console.error('Error reading file:', error.message);
  process.exit(1);
}

