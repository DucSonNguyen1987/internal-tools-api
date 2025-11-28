const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    _id: { type: Number, required: true },
  name: { type: String, required: true, unique: true },
  description: String
}, { timestamps: true });

module.exports = mongoose.models.Category || mongoose.model('Category', categorySchema);