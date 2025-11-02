const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all stores
router.get('/', async (req, res) => {
  try {
    const [stores] = await db.query(
      'SELECT * FROM stores ORDER BY created_at DESC'
    );
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single store
router.get('/:id', async (req, res) => {
  try {
    const [stores] = await db.query(
      'SELECT * FROM stores WHERE id = ?',
      [req.params.id]
    );
    if (stores.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }
    res.json(stores[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new store
router.post('/', async (req, res) => {
  try {
    const { display_name, location_type, description, store_type, is_active } = req.body;
    const [result] = await db.query(
      'INSERT INTO stores (display_name, location_type, description, store_type, is_active) VALUES (?, ?, ?, ?, ?)',
      [display_name, location_type || null, description || null, store_type || 'intermediate', is_active !== undefined ? is_active : true]
    );
    const [newStore] = await db.query(
      'SELECT * FROM stores WHERE id = ?',
      [result.insertId]
    );
    res.status(201).json(newStore[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update store
router.put('/:id', async (req, res) => {
  try {
    const { display_name, location_type, description, store_type, is_active } = req.body;
    await db.query(
      'UPDATE stores SET display_name = ?, location_type = ?, description = ?, store_type = ?, is_active = ? WHERE id = ?',
      [display_name, location_type || null, description || null, store_type || 'intermediate', is_active !== undefined ? is_active : true, req.params.id]
    );
    const [updatedStore] = await db.query(
      'SELECT * FROM stores WHERE id = ?',
      [req.params.id]
    );
    if (updatedStore.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }
    res.json(updatedStore[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete store
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM stores WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }
    res.json({ message: 'Store deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
