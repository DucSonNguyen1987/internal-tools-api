const mongoose = require('mongoose');

const usageMetricSchema = new mongoose.Schema({
  tool: { type: mongoose.Schema.Types.ObjectId, ref: 'Tool', required: true },
  date: { type: Date, default: Date.now },
  activeUsers: { type: Number, default: 0 },
  cost: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.models.UsageMetric || mongoose.model('UsageMetric', usageMetricSchema);