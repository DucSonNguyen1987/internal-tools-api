const mongoose = require('mongoose');
const UsageMetric = require('../models/UsageMetric');
const Tool = require('../models/Tool');

exports.getUsageMetrics = async (filters = {}, options = {}) => {
  const query = {};
  if (filters.tool) query.tool = filters.tool;
  if (filters.date) query.date = { $gte: new Date(filters.date) };

  const page = parseInt(options.page) || 1;
  const limit = parseInt(options.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await UsageMetric.countDocuments();
  const filtered = await UsageMetric.countDocuments(query);

  const metrics = await UsageMetric.find(query)
    .populate('tool')
    .skip(skip)
    .limit(limit);

  return { metrics, total, filtered, page, limit };
};

exports.getUsageMetricById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid metric ID");
  return await UsageMetric.findById(id).populate('tool');
};

exports.createUsageMetric = async (data) => {
  if (!mongoose.Types.ObjectId.isValid(data.tool)) {
    throw new Error("Invalid tool ObjectId");
  }
  const tool = await Tool.findById(data.tool);
  if (!tool) throw new Error("Tool not found");

  const newMetric = new UsageMetric({
    tool: tool._id,
    date: data.date || new Date(),
    activeUsers: data.activeUsers || 0,
    cost: data.cost || 0
  });

  await newMetric.save();
  return newMetric;
};

exports.updateUsageMetric = async (id, updates) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid metric ID");
  return await UsageMetric.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate('tool');
};

exports.deleteUsageMetric = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid metric ID");
  return await UsageMetric.findByIdAndDelete(id);
};
