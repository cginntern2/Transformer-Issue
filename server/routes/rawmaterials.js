const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const db = require('../config/database');

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Get all raw materials
router.get('/', async (req, res) => {
  try {
    const [rawMaterials] = await db.query(
      'SELECT * FROM rm ORDER BY month DESC, sl_no ASC'
    );
    res.json(rawMaterials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single raw material
router.get('/:id', async (req, res) => {
  try {
    const [rawMaterials] = await db.query(
      'SELECT * FROM rm WHERE id = ?',
      [req.params.id]
    );
    if (rawMaterials.length === 0) {
      return res.status(404).json({ message: 'Raw material not found' });
    }
    res.json(rawMaterials[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new raw material
router.post('/', async (req, res) => {
  try {
    const { 
      month, product_code, category, items_name, unit,
      opening_qty, opening_value, received_qty, received_value,
      issued_qty, issued_value, closing_qty, closing_value, rate,
      is_active 
    } = req.body;
    
    // Validate month is provided
    if (!month) {
      return res.status(400).json({ message: 'Month is required' });
    }
    
    // Auto-generate serial number based on count for that month
    const [countResult] = await db.query(
      'SELECT COUNT(*) as count FROM rm WHERE month = ?',
      [month]
    );
    const nextSlNo = (countResult[0].count || 0) + 1;
    
    const [result] = await db.query(
      `INSERT INTO rm (
        month, sl_no, product_code, category, items_name, unit,
        opening_qty, opening_value, received_qty, received_value,
        issued_qty, issued_value, closing_qty, closing_value, rate,
        is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        month, nextSlNo, product_code, category || null, items_name, unit || 'pcs',
        opening_qty || 0, opening_value || 0, received_qty || 0, received_value || 0,
        issued_qty || 0, issued_value || 0, closing_qty || 0, closing_value || 0, rate || 0,
        is_active !== undefined ? is_active : true
      ]
    );
    const [newRM] = await db.query(
      'SELECT * FROM rm WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(newRM[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Helper function to clean numeric value (remove commas, handle " - ", null, etc.)
function cleanNumericValue(value) {
  if (!value || value === null || value === undefined) return 0;
  
  const str = value.toString().trim();
  
  // Handle " - " or "-" as zero
  if (str === '-' || str === ' - ' || str === ' -' || str === '- ') {
    return 0;
  }
  
  // Remove commas and spaces, then parse
  const cleaned = str.replace(/,/g, '').replace(/\s/g, '');
  const num = parseFloat(cleaned);
  
  return isNaN(num) ? 0 : num;
}

// Helper function to clean string value
function cleanStringValue(value) {
  if (!value || value === null || value === undefined) return null;
  const str = value.toString().trim();
  return str.length > 0 ? str : null;
}

// Extract month from various possible cells (format: "Month: Sep-2025" or "Sep-2025")
function extractMonth(worksheet) {
  try {
    // Try multiple cells (A1, A2, A3, A4, B1, B2, B3)
    const cellsToCheck = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3'];
    
    for (const cellRef of cellsToCheck) {
      const cell = worksheet[cellRef];
      if (cell && cell.v) {
        const value = cell.v.toString().trim();
        
        // Try pattern 1: "Month: Sep-2025" or "Month : Sep-2025" or "MONTH: SEP-2025"
        // Make it more flexible - handle any whitespace and case variations
        let match = value.match(/[Mm]onth\s*:?\s*([A-Za-z]{3,9}[\s-]\d{4})/i);
        if (match && match[1]) {
          // Normalize the format (handle "Sep 2025", "Sep-2025", "September-2025", etc.)
          let monthPart = match[1].replace(/\s+/g, '-'); // Replace spaces with dash
          // Extract just first 3 letters of month if longer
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
        
        // Try pattern 3: "Sep 2025" or "September 2025" - convert to "Sep-2025"
        match = value.match(/([A-Za-z]{3,9})\s+(\d{4})/);
        if (match && match[1] && match[2]) {
          const monthAbbr = match[1].substring(0, 3);
          return `${monthAbbr}-${match[2]}`;
        }
        
        // Try pattern 4: Date format like "01-Sep-2025" or "Sep-01-2025"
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

// Upload Excel file and add raw materials from RM sheet
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    
    // Find RM sheet
    let rmSheetName = null;
    for (const sheetName of workbook.SheetNames) {
      if (sheetName.toLowerCase().includes('rm')) {
        rmSheetName = sheetName;
        break;
      }
    }
    
    if (!rmSheetName) {
      return res.status(400).json({ message: 'RM sheet not found in Excel file' });
    }

        const worksheet = workbook.Sheets[rmSheetName];
        
        // Extract month from worksheet
        let month = extractMonth(worksheet);
        
        // If extraction fails, try to get month from request body (manual input)
        if (!month && req.body.month) {
          month = req.body.month.trim();
        }
        
        if (!month) {
          // Provide more helpful error message with what was found
          const cellA3 = worksheet['A3'];
          const cellA3Value = cellA3 && cellA3.v ? String(cellA3.v).trim() : '(empty)';
          return res.status(400).json({ 
            message: 'Could not extract month from Excel file.',
            details: `Cell A3 contains: "${cellA3Value}"`,
            expectedFormat: 'Expected format: "Month: Sep-2025" or "Sep-2025"',
            suggestion: 'Please ensure cell A3 (or A1/A2) contains the month in format "Month: MMM-YYYY" or "MMM-YYYY" (e.g., "Month: Aug-2025" or "Aug-2025")'
          });
        }

    // Read as array of arrays to have full control
    const data = xlsx.utils.sheet_to_json(worksheet, {
      defval: '',
      raw: false,
      header: 1  // Array of arrays
    });

    // Row 5 is header (index 4), data starts from row 6 (index 5)
    if (data.length < 6) {
      return res.status(400).json({ message: 'Excel file does not have enough rows' });
    }

    let added = 0;
    let skipped = 0;
    const errors = [];

    // Get count of existing records for this month to start auto-generating sl_no
    const [countResult] = await db.query(
      'SELECT COUNT(*) as count FROM rm WHERE month = ?',
      [month]
    );
    let currentSlNo = (countResult[0].count || 0) + 1;

    // Process rows starting from row 6 (index 5)
    for (let i = 5; i < data.length; i++) {
      const row = data[i];
      
      // Check if row is truly empty (no data in any cell from B to N)
      let hasAnyData = false;
      for (let col = 1; col <= 13; col++) {
        const cellValue = row[col];
        if (cellValue !== null && cellValue !== undefined && cellValue !== '') {
          const str = String(cellValue).trim();
          if (str.length > 0 && str !== '-' && str !== ' - ') {
            hasAnyData = true;
            break;
          }
        }
      }
      
      // Skip only if row is completely blank (no data in columns B-N)
      if (!hasAnyData) {
        continue; // Skip truly blank rows without counting
      }

      try {
        // Map columns B-N (indexes 1-13) to database fields
        const product_code = cleanStringValue(row[1]);  // B (index 1)
        const items_name = cleanStringValue(row[3]);    // D (index 3)
        const category = cleanStringValue(row[2]);       // C (index 2)
        const unit = cleanStringValue(row[4]) || null;   // E (index 4)
        
        // Check if row has any meaningful data (quantities or values)
        const hasQuantityData = cleanNumericValue(row[5]) > 0 || cleanNumericValue(row[6]) > 0 ||
                                cleanNumericValue(row[7]) > 0 || cleanNumericValue(row[8]) > 0 ||
                                cleanNumericValue(row[9]) > 0 || cleanNumericValue(row[10]) > 0 ||
                                cleanNumericValue(row[11]) > 0 || cleanNumericValue(row[12]) > 0;
        
        // If both Product Code and Items Name are missing but has any data, create placeholder names
        // If Items Name is missing but Product Code exists, use Product Code as Items Name
        // If Product Code is missing but Items Name exists, generate auto Product Code
        // If both are missing, create auto-generated names
        const finalItemsName = items_name || product_code || 
                               (category ? `Item-${category}-${currentSlNo}` : `Item-${currentSlNo}`);
        const finalProductCode = product_code || 
                                 (items_name ? `AUTO-${currentSlNo}` : `ITEM-${currentSlNo}`);

        // Extract all values
        const opening_qty = cleanNumericValue(row[5]);        // F (index 5)
        const opening_value = cleanNumericValue(row[6]);     // G (index 6)
        const received_qty = cleanNumericValue(row[7]);      // H (index 7)
        const received_value = cleanNumericValue(row[8]);    // I (index 8)
        const issued_qty = cleanNumericValue(row[9]);        // J (index 9)
        const issued_value = cleanNumericValue(row[10]);     // K (index 10)
        const closing_qty = cleanNumericValue(row[11]);     // L (index 11)
        const closing_value = cleanNumericValue(row[12]);    // M (index 12)
        const rate = cleanNumericValue(row[13]);             // N (index 13)

        // For duplicates: Use Product Code + Items Name + Month as unique constraint
        // This allows same Items Name with different Product Codes in same month
        // Check if this exact combination exists
        const [existing] = await db.query(
          'SELECT id FROM rm WHERE product_code = ? AND items_name = ? AND month = ?',
          [finalProductCode, finalItemsName, month]
        );
        
        if (existing.length > 0) {
          skipped++;
          errors.push({
            row: i + 1,
            error: `Duplicate: Product Code "${finalProductCode}" and Items Name "${finalItemsName}" already exists for ${month}`,
            product_code: finalProductCode,
            items_name: finalItemsName
          });
          continue;
        }

        // Insert with auto-generated sl_no
        await db.query(
          `INSERT INTO rm (
            month, sl_no, product_code, category, items_name, unit,
            opening_qty, opening_value, received_qty, received_value,
            issued_qty, issued_value, closing_qty, closing_value, rate,
            is_active
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            month, currentSlNo, finalProductCode, category, finalItemsName, unit,
            opening_qty, opening_value, received_qty, received_value,
            issued_qty, issued_value, closing_qty, closing_value, rate,
            true
          ]
        );
        
        added++;
        currentSlNo++;
      } catch (error) {
        errors.push({ 
          row: i + 1, 
          error: error.message,
          product_code: row[1] || 'N/A'
        });
        skipped++;
      }
    }

    res.json({
      message: 'File processed successfully',
      month: month,
      added,
      skipped,
      skippedReasons: {
        missingFields: errors.filter(e => e.error.includes('Missing')).length,
        duplicates: errors.filter(e => e.error.includes('Duplicate')).length,
        errors: errors.filter(e => !e.error.includes('Missing') && !e.error.includes('Duplicate')).length
      },
      errors: errors.length > 0 ? errors.slice(0, 50) : undefined // Show first 50 errors for debugging
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update raw material
router.put('/:id', async (req, res) => {
  try {
    const { 
      month, sl_no, product_code, category, items_name, unit,
      opening_qty, opening_value, received_qty, received_value,
      issued_qty, issued_value, closing_qty, closing_value, rate,
      is_active 
    } = req.body;
    
    await db.query(
      `UPDATE rm SET 
        month = ?, sl_no = ?, product_code = ?, category = ?, items_name = ?, unit = ?,
        opening_qty = ?, opening_value = ?, received_qty = ?, received_value = ?,
        issued_qty = ?, issued_value = ?, closing_qty = ?, closing_value = ?, rate = ?,
        is_active = ? 
      WHERE id = ?`,
      [
        month || null, sl_no || null, product_code, category || null, items_name, unit || 'pcs',
        opening_qty || 0, opening_value || 0, received_qty || 0, received_value || 0,
        issued_qty || 0, issued_value || 0, closing_qty || 0, closing_value || 0, rate || 0,
        is_active !== undefined ? is_active : true, req.params.id
      ]
    );
    const [updatedRM] = await db.query(
      'SELECT * FROM rm WHERE id = ?',
      [req.params.id]
    );
    if (updatedRM.length === 0) {
      return res.status(404).json({ message: 'Raw material not found' });
    }
    res.json(updatedRM[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete raw material
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM rm WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Raw material not found' });
    }
    res.json({ message: 'Raw material deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
