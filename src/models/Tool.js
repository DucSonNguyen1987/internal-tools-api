const mongoose = require('mongoose');

const toolSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  vendor: String,
  cost: { type: Number, required: true, min: 0 },
  department: { type: String, enum: ['Communication', 'Development', 'Design', 'Sales', 'Marketing', 'Documentation'] },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  activeUsers: { type: Number, default: 0 }
}, { timestamps: true });


module.exports = mongoose.model('Tool', toolSchema);
