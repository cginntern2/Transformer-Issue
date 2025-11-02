const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all spare parts
router.get('/', async (req, res) => {
  try {
    const [spareParts] = await db.query(
      'SELECT * FROM spare_parts ORDER BY created_at DESC'
    );
    res.json(spareParts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single spare part
router.get('/:id', async (req, res) => {
  try {
    const [spareParts] = await db.query(
      'SELECT * FROM spare_parts WHERE id = ?',
      [req.params.id]
    );
    if (spareParts.length === 0) {
      return res.status(404).json({ message: 'Spare part not found' });
    }
    res.json(spareParts[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new spare part
router.post('/', async (req, res) => {
  try {
    const { name, code, category, unit, description, part_number, compatible_with, is_active } = req.body;
    const [result] = await db.query(
      'INSERT INTO spare_parts (name, code, category, unit, description, part_number, compatible_with, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, code, category || null, unit || 'pcs', description || null, part_number || null, compatible_with || null, is_active !== undefined ? is_active : true]
    );
    const [newSparePart] = await db.query(
      'SELECT * FROM spare_parts WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(newSparePart[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update spare part
router.put('/:id', async (req, res) => {
  try {
    const { name, code, category, unit, description, part_number, compatible_with, is_active } = req.body;
    await db.query(
      'UPDATE spare_parts SET name = ?, code = ?, category = ?, unit = ?, description = ?, part_number = ?, compatible_with = ?, is_active = ? WHERE id = ?',
      [name, code, category || null, unit || 'pcs', description || null, part_number || null, compatible_with || null, is_active !== undefined ? is_active : true, req.params.id]
    );
    const [updatedSparePart] = await db.query(
      'SELECT * FROM spare_parts WHERE id = ?',
      [req.params.id]
    );
    if (updatedSparePart.length === 0) {
      return res.status(404).json({ message: 'Spare part not found' });
    }
    res.json(updatedSparePart[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete spare part
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM spare_parts WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Spare part not found' });
    }
    res.json({ message: 'Spare part deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

