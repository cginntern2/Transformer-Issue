const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

try {
  console.log('Reading Excel file: c.xlsx');
  const workbook = xlsx.readFile(filePath);
  
  // List all sheet names
  console.log('\nAvailable sheets:', workbook.SheetNames);
  
  // Check if RM sheet exists
  let rmSheetName = null;
  for (const sheetName of workbook.SheetNames) {
    if (sheetName.toLowerCase().includes('rm')) {
      rmSheetName = sheetName;
      break;
    }
  }
  
  if (!rmSheetName) {
    console.log('\n⚠ No sheet with "RM" in the name found.');
    console.log('Available sheets:', workbook.SheetNames.join(', '));
    process.exit(1);
  }
  
  console.log(`\nReading sheet: "${rmSheetName}"\n`);
  
  const worksheet = workbook.Sheets[rmSheetName];
  
  // Convert to JSON
  const data = xlsx.utils.sheet_to_json(worksheet, { 
    defval: null,
    raw: false 
  });
  
  console.log(`Total rows: ${data.length}\n`);
  
  // Display column names
  if (data.length > 0) {
    console.log('Column names:');
    console.log(Object.keys(data[0]).join(', '));
    console.log('\n' + '='.repeat(80));
  }
  
  // Display first 10 rows
  console.log('\nFirst 10 rows:\n');
  data.slice(0, 10).forEach((row, index) => {
    console.log(`Row ${index + 1}:`);
    Object.entries(row).forEach(([key, value]) => {
      console.log(`  ${key}: ${value}`);
    });
    console.log('');
  });
  
  // Save full data to JSON file for easier inspection
  const outputPath = path.join(__dirname, '..', 'rm_sheet_data.json');
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  console.log(`\n✓ Full data saved to rm_sheet_data.json`);
  console.log(`✓ Total rows in sheet: ${data.length}`);
  
} catch (error) {
  console.error('Error reading file:', error.message);
  process.exit(1);
}

