const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

try {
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
  
  console.log('Checking cells for month information:\n');
  
  // Check A1, A2, A3, A4, B1, B2, B3, C1, C2, C3
  const cellsToCheck = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
  
  cellsToCheck.forEach(cellRef => {
    const cell = worksheet[cellRef];
    if (cell && cell.v) {
      const value = String(cell.v).trim();
      console.log(`${cellRef}: "${value}"`);
    } else {
      console.log(`${cellRef}: (empty)`);
    }
  });
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

