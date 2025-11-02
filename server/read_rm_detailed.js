const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

try {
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
  
  const worksheet = workbook.Sheets[rmSheetName];
  
  // Read as array of arrays to see structure
  const data = xlsx.utils.sheet_to_json(worksheet, { 
    defval: '',
    raw: false,
    header: 1
  });
  
  console.log(`Total rows: ${data.length}\n`);
  
  // Show first 10 rows to understand structure
  console.log('First 10 rows structure:');
  console.log('='.repeat(100));
  for (let i = 0; i < Math.min(10, data.length); i++) {
    const row = data[i];
    const nonEmpty = row
      .map((cell, idx) => ({ idx, value: cell }))
      .filter(c => c.value && c.value.toString().trim().length > 0)
      .slice(0, 15); // Show first 15 non-empty cells
    
    if (nonEmpty.length > 0) {
      console.log(`Row ${i + 1}:`);
      nonEmpty.forEach(c => {
        console.log(`  [Column ${c.idx}]: "${c.value}"`);
      });
      console.log('');
    }
  }
  
  // Try to find the header row (usually contains column names like "SL #", "Product Code", etc.)
  let headerRow = -1;
  const headerKeywords = ['SL #', 'Product Code', 'Items Name', 'Category', 'Unit', 'Opening', 'Received', 'Issued', 'Closing'];
  
  for (let i = 0; i < Math.min(20, data.length); i++) {
    const row = data[i];
    const rowText = row.join(' ').toLowerCase();
    const matches = headerKeywords.filter(k => rowText.includes(k.toLowerCase()));
    if (matches.length >= 3) {
      headerRow = i;
      console.log(`\n✓ Found header row: ${i + 1} (matches: ${matches.join(', ')})`);
      break;
    }
  }
  
  if (headerRow >= 0) {
    console.log('\nHeader Row Data:');
    console.log('='.repeat(100));
    const headers = data[headerRow];
    const headerMap = headers
      .map((h, idx) => ({ index: idx, name: h }))
      .filter(h => h.name && h.name.toString().trim().length > 0);
    
    headerMap.forEach((h, idx) => {
      console.log(`${idx + 1}. Column ${h.index}: "${h.name}"`);
    });
    
    // Show sample data rows
    console.log('\n\nSample Data Rows (rows after header):');
    console.log('='.repeat(100));
    for (let i = headerRow + 1; i < Math.min(headerRow + 6, data.length); i++) {
      const row = data[i];
      if (row && row.some(cell => cell && cell.toString().trim().length > 0)) {
        console.log(`\nRow ${i + 1}:`);
        headerMap.forEach(h => {
          const value = row[h.index];
          if (value !== null && value !== undefined && value.toString().trim()) {
            console.log(`  ${h.name}: ${value}`);
          }
        });
      }
    }
  }
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

