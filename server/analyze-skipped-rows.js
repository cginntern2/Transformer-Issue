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
  
  const worksheet = workbook.Sheets[rmSheetName];
  const data = xlsx.utils.sheet_to_json(worksheet, {
    defval: '',
    raw: false,
    header: 1
  });
  
  console.log('Analyzing why rows are skipped...\n');
  
  const skippedRows = [];
  let rowNum = 6; // Start from row 6
  
  for (let i = 5; i < Math.min(100, data.length); i++) {
    const row = data[i];
    
    if (!row || row.length === 0) continue;
    
    const colB = row[1] ? String(row[1]).trim() : '';
    const colD = row[3] ? String(row[3]).trim() : '';
    
    if (!colB && !colD) {
      skippedRows.push({
        excelRow: i + 1,
        colB: colB || '(empty)',
        colD: colD || '(empty)',
        hasData: row.some((cell, idx) => idx > 0 && idx <= 13 && cell && String(cell).trim())
      });
    }
  }
  
  console.log(`Found ${skippedRows.length} rows that would be skipped (first 100 rows checked):\n`);
  skippedRows.slice(0, 20).forEach(item => {
    console.log(`Excel Row ${item.excelRow}:`);
    console.log(`  Column B (Product Code): "${item.colB}"`);
    console.log(`  Column D (Items Name): "${item.colD}"`);
    console.log(`  Has other data: ${item.hasData}`);
    console.log('');
  });
  
} catch (error) {
  console.error('Error:', error.message);
}

