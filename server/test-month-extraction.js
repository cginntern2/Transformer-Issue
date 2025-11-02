const xlsx = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, '..', 'c.xlsx');

// Copy of the extractMonth function
function extractMonth(worksheet) {
  try {
    const cellsToCheck = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3'];
    
    for (const cellRef of cellsToCheck) {
      const cell = worksheet[cellRef];
      if (cell && cell.v) {
        const value = cell.v.toString().trim();
        
        // Try pattern 1: "Month: Sep-2025" or "Month : Sep-2025" or "MONTH: SEP-2025"
        let match = value.match(/[Mm]onth\s*:?\s*([A-Za-z]{3,9}[\s-]\d{4})/i);
        if (match && match[1]) {
          let monthPart = match[1].replace(/\s+/g, '-');
          const monthMatch = monthPart.match(/([A-Za-z]{3})[\s-](\d{4})/i);
          if (monthMatch && monthMatch[1] && monthMatch[2]) {
            return `${monthMatch[1]}-${monthMatch[2]}`;
          }
          return monthPart;
        }
        
        // Try pattern 2: Just "Sep-2025" (3 letters, dash, 4 digits)
        match = value.match(/([A-Za-z]{3}-\d{4})/);
        if (match && match[1]) {
          return match[1];
        }
        
        // Try pattern 3: "Sep 2025" or "September 2025"
        match = value.match(/([A-Za-z]{3,9})\s+(\d{4})/);
        if (match && match[1] && match[2]) {
          const monthAbbr = match[1].substring(0, 3);
          return `${monthAbbr}-${match[2]}`;
        }
        
        // Try pattern 4: Date format
        match = value.match(/([A-Za-z]{3})-\d{1,2}-\d{4}/);
        if (match && match[1]) {
          const yearMatch = value.match(/\d{4}/);
          if (yearMatch) {
            return `${match[1]}-${yearMatch[0]}`;
          }
        }
      }
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

try {
  // Test 1: Read from file (like in development)
  console.log('Test 1: Reading from file...');
  const workbook1 = xlsx.readFile(filePath);
  let rmSheetName = null;
  for (const sheetName of workbook1.SheetNames) {
    if (sheetName.toLowerCase().includes('rm')) {
      rmSheetName = sheetName;
      break;
    }
  }
  
  if (rmSheetName) {
    const worksheet1 = workbook1.Sheets[rmSheetName];
    const month1 = extractMonth(worksheet1);
    console.log(`✓ Month extracted: ${month1 || 'FAILED'}\n`);
  }
  
  // Test 2: Read from buffer (like in production upload)
  console.log('Test 2: Reading from buffer...');
  const fs = require('fs');
  const buffer = fs.readFileSync(filePath);
  const workbook2 = xlsx.read(buffer, { type: 'buffer' });
  
  rmSheetName = null;
  for (const sheetName of workbook2.SheetNames) {
    if (sheetName.toLowerCase().includes('rm')) {
      rmSheetName = sheetName;
      break;
    }
  }
  
  if (rmSheetName) {
    const worksheet2 = workbook2.Sheets[rmSheetName];
    const month2 = extractMonth(worksheet2);
    console.log(`✓ Month extracted: ${month2 || 'FAILED'}\n`);
    
    // Debug: Show what's in A3
    const cellA3 = worksheet2['A3'];
    if (cellA3) {
      console.log(`Cell A3 details:`);
      console.log(`  Value: ${cellA3.v}`);
      console.log(`  Type: ${cellA3.t}`);
      console.log(`  Raw value: ${JSON.stringify(cellA3)}`);
    }
  }
  
} catch (error) {
  console.error('Error:', error.message);
  console.error(error.stack);
}

