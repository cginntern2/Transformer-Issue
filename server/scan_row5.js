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
  
  // Read as array of arrays
  const data = xlsx.utils.sheet_to_json(worksheet, { 
    defval: '',
    raw: false,
    header: 1
  });
  
  // Row 5 is index 4 (0-indexed: 0=row1, 1=row2, 2=row3, 3=row4, 4=row5)
  const row5 = data[4] || [];
  
  console.log('Row 5 - All Column Headers:');
  console.log('='.repeat(100));
  
  // Show all columns with their index and Excel column letter
  const headers = [];
  for (let i = 0; i < row5.length; i++) {
    const value = row5[i] || '';
    const colLetter = i < 26 
      ? String.fromCharCode(65 + i)  // A-Z
      : String.fromCharCode(65 + Math.floor(i/26) - 1) + String.fromCharCode(65 + (i % 26)); // AA-ZZ
    
    if (value.toString().trim().length > 0) {
      headers.push({
        index: i,
        letter: colLetter,
        name: value.toString().trim()
      });
      console.log(`Column ${i.toString().padStart(3, ' ')} (${colLetter}5): "${value.toString().trim()}"`);
    }
  }
  
  console.log('\n' + '='.repeat(100));
  console.log(`Total columns scanned: ${row5.length}`);
  console.log(`Columns with headers: ${headers.length}`);
  
  console.log('\n\nMain Column Headers (first 20 non-empty):');
  console.log('='.repeat(100));
  headers.slice(0, 20).forEach((h, idx) => {
    console.log(`${(idx + 1).toString().padStart(2, ' ')}. ${h.letter}5 (index ${h.index}): "${h.name}"`);
  });
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

