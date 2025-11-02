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
    console.log('RM sheet not found');
    process.exit(1);
  }
  
  const worksheet = workbook.Sheets[rmSheetName];
  
  // Excel uses 1-based row numbers, but xlsx uses A1 notation
  // Row 3 = A3 in Excel = cell at row 2 (0-indexed), column 0
  
  // Read as array to get row 3 (index 2)
  const data = xlsx.utils.sheet_to_json(worksheet, { 
    defval: '',
    raw: false,
    header: 1  // Array of arrays
  });
  
  // Row 3 is index 2 in the array
  const row3 = data[2] || []; // Row 3 (0-indexed: 0=row1, 1=row2, 2=row3)
  
  // Column A is index 0
  const a3 = row3[0] || '';
  
  console.log('Cell A3 content:');
  console.log('='.repeat(80));
  console.log(`"${a3}"`);
  console.log('='.repeat(80));
  
  // Also show the full row 3 to see all columns
  console.log('\nFull Row 3 content (first 20 columns):');
  console.log('='.repeat(80));
  for (let i = 0; i < Math.min(20, row3.length); i++) {
    const colLetter = String.fromCharCode(65 + i); // A=65, B=66, etc.
    const value = row3[i] || '';
    if (value.toString().trim().length > 0 || i === 0) {
      console.log(`${colLetter}3: "${value}"`);
    }
  }
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

