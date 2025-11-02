const mongoose = require('mongoose');

const storeInventorySchema = new mongoose.Schema({
  store: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  rawMaterial: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RawMaterial',
    default: null
  },
  quantity: {
    type: Number,
    required: true,
    default: 0
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['available', 'low', 'out_of_stock'],
    default: 'available'
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate entries
storeInventorySchema.index({ store: 1, product: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('StoreInventory', storeInventorySchema);

