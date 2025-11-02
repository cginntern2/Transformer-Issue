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
  const data = xlsx.utils.sheet_to_json(worksheet, {
    defval: '',
    raw: false,
    header: 1
  });
  
  console.log(`Total rows in Excel: ${data.length}`);
  console.log(`Header row (5): ${JSON.stringify(data[4])}`);
  console.log(`\nAnalyzing rows 6 onwards (data rows):\n`);
  
  let totalRows = 0;
  let rowsWithProductCode = 0;
  let rowsWithItemsName = 0;
  let rowsWithBoth = 0;
  let rowsWithEmptyProductCode = 0;
  let rowsWithEmptyItemsName = 0;
  let emptyRows = 0;
  
  const sampleSkipped = [];
  
  for (let i = 5; i < data.length; i++) {
    const row = data[i];
    
    if (!row || row.length === 0 || !row.some(cell => cell && cell.toString().trim().length > 0)) {
      emptyRows++;
      continue;
    }
    
    totalRows++;
    const product_code = row[1] ? row[1].toString().trim() : '';
    const items_name = row[3] ? row[3].toString().trim() : '';
    
    if (product_code && product_code.length > 0) rowsWithProductCode++;
    if (items_name && items_name.length > 0) rowsWithItemsName++;
    if (product_code && items_name && product_code.length > 0 && items_name.length > 0) {
      rowsWithBoth++;
    } else {
      if (!product_code || product_code.length === 0) rowsWithEmptyProductCode++;
      if (!items_name || items_name.length === 0) rowsWithEmptyItemsName++;
      
      if (sampleSkipped.length < 10) {
        sampleSkipped.push({
          row: i + 1,
          product_code: product_code || '(empty)',
          items_name: items_name || '(empty)',
          rawProductCode: row[1],
          rawItemsName: row[3]
        });
      }
    }
  }
  
  console.log('Analysis Results:');
  console.log('='.repeat(80));
  console.log(`Total data rows: ${totalRows}`);
  console.log(`Empty rows (skipped): ${emptyRows}`);
  console.log(`Rows with Product Code: ${rowsWithProductCode}`);
  console.log(`Rows with Items Name: ${rowsWithItemsName}`);
  console.log(`Rows with BOTH (will be inserted): ${rowsWithBoth}`);
  console.log(`Rows missing Product Code (will be skipped): ${rowsWithEmptyProductCode}`);
  console.log(`Rows missing Items Name (will be skipped): ${rowsWithEmptyItemsName}`);
  console.log(`\nTotal rows that WILL BE SKIPPED: ${totalRows - rowsWithBoth}`);
  
  if (sampleSkipped.length > 0) {
    console.log('\nSample rows that will be skipped:');
    console.log('='.repeat(80));
    sampleSkipped.forEach((item, idx) => {
      console.log(`\nSkipped Row ${idx + 1} (Excel Row ${item.row}):`);
      console.log(`  Product Code: "${item.product_code}" (raw: ${JSON.stringify(item.rawProductCode)})`);
      console.log(`  Items Name: "${item.items_name}" (raw: ${JSON.stringify(item.rawItemsName)})`);
    });
  }
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

