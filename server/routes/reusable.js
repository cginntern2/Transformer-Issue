const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all reusable items
router.get('/', async (req, res) => {
  try {
    const [reusables] = await db.query(
      'SELECT * FROM reusable ORDER BY created_at DESC'
    );
    res.json(reusables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single reusable item
router.get('/:id', async (req, res) => {
  try {
    const [reusables] = await db.query(
      'SELECT * FROM reusable WHERE id = ?',
      [req.params.id]
    );
    if (reusables.length === 0) {
      return res.status(404).json({ message: 'Reusable item not found' });
    }
    res.json(reusables[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new reusable item
router.post('/', async (req, res) => {
  try {
    const { name, code, category, unit, description, reuse_count, max_reuse_count, condition_status, is_active } = req.body;
    const [result] = await db.query(
      'INSERT INTO reusable (name, code, category, unit, description, reuse_count, max_reuse_count, condition_status, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, code, category || null, unit || 'pcs', description || null, reuse_count || 0, max_reuse_count || null, condition_status || 'good', is_active !== undefined ? is_active : true]
    );
    const [newReusable] = await db.query(
      'SELECT * FROM reusable WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(newReusable[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update reusable item
router.put('/:id', async (req, res) => {
  try {
    const { name, code, category, unit, description, reuse_count, max_reuse_count, condition_status, is_active } = req.body;
    await db.query(
      'UPDATE reusable SET name = ?, code = ?, category = ?, unit = ?, description = ?, reuse_count = ?, max_reuse_count = ?, condition_status = ?, is_active = ? WHERE id = ?',
      [name, code, category || null, unit || 'pcs', description || null, reuse_count || 0, max_reuse_count || null, condition_status || 'good', is_active !== undefined ? is_active : true, req.params.id]
    );
    const [updatedReusable] = await db.query(
      'SELECT * FROM reusable WHERE id = ?',
      [req.params.id]
    );
    if (updatedReusable.length === 0) {
      return res.status(404).json({ message: 'Reusable item not found' });
    }
    res.json(updatedReusable[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete reusable item
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM reusable WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Reusable item not found' });
    }
    res.json({ message: 'Reusable item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

