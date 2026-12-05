const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, index: true },
  stock: { type: Number, default: 0, min: 0 },
  image: { type: String, default: '' },
  images: { type: [String], default: [] },
  description: { type: String, default: '', maxlength: 2000 },
  whatsappConfig: {
    mode: { type: String, enum: ['company', 'custom'], default: 'company' },
    phone: { type: String, default: '' }
  },
  active: { type: Boolean, default: true },
  status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
}, { timestamps: true });

productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
