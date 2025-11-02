const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all consumables
router.get('/', async (req, res) => {
  try {
    const [consumables] = await db.query(
      'SELECT * FROM consumable ORDER BY created_at DESC'
    );
    res.json(consumables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single consumable
router.get('/:id', async (req, res) => {
  try {
    const [consumables] = await db.query(
      'SELECT * FROM consumable WHERE id = ?',
      [req.params.id]
    );
    if (consumables.length === 0) {
      return res.status(404).json({ message: 'Consumable not found' });
    }
    res.json(consumables[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new consumable
router.post('/', async (req, res) => {
  try {
    const { name, code, category, unit, description, consumption_rate, reorder_level, is_active } = req.body;
    const [result] = await db.query(
      'INSERT INTO consumable (name, code, category, unit, description, consumption_rate, reorder_level, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, code, category || null, unit || 'pcs', description || null, consumption_rate || null, reorder_level || null, is_active !== undefined ? is_active : true]
    );
    const [newConsumable] = await db.query(
      'SELECT * FROM consumable WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(newConsumable[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update consumable
router.put('/:id', async (req, res) => {
  try {
    const { name, code, category, unit, description, consumption_rate, reorder_level, is_active } = req.body;
    await db.query(
      'UPDATE consumable SET name = ?, code = ?, category = ?, unit = ?, description = ?, consumption_rate = ?, reorder_level = ?, is_active = ? WHERE id = ?',
      [name, code, category || null, unit || 'pcs', description || null, consumption_rate || null, reorder_level || null, is_active !== undefined ? is_active : true, req.params.id]
    );
    const [updatedConsumable] = await db.query(
      'SELECT * FROM consumable WHERE id = ?',
      [req.params.id]
    );
    if (updatedConsumable.length === 0) {
      return res.status(404).json({ message: 'Consumable not found' });
    }
    res.json(updatedConsumable[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete consumable
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM consumable WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Consumable not found' });
    }
    res.json({ message: 'Consumable deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

