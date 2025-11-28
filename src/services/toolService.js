const mongoose = require('mongoose');
const Tool = require('../models/Tool');
const Category = require('../models/Category');
const UsageMetric = require('../models/UsageMetric');

// Service : récupérer tous les outils avec filtres, pagination, tri
exports.getTools = async (filters, options) => {
  const query = {};

  if (filters.department) query.owner_department = filters.department;
  if (filters.status) query.status = filters.status;
  if (filters.category) query.category = filters.category;
  if (filters.min_cost || filters.max_cost) {
    query.cost = {};
    if (filters.min_cost) query.cost.$gte = parseFloat(filters.min_cost);
    if (filters.max_cost) query.cost.$lte = parseFloat(filters.max_cost);
  }

  const page = parseInt(options.page) || 1;
  const limit = parseInt(options.limit) || 10;
  const skip = (page - 1) * limit;

  const sortOrder = options.order === 'desc' ? -1 : 1;
  const sortOptions = { [options.sort_by || 'name']: sortOrder };

  const total = await Tool.countDocuments();
  const filtered = await Tool.countDocuments(query);

  const tools = await Tool.find(query)
    .populate('category')
    .skip(skip)
    .limit(limit)
    .sort(sortOptions);

  return { tools, total, filtered, page, limit, sort_by: options.sort_by, order: options.order };
};

// Service : récupérer un outil par ID
exports.getToolById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid tool ID");
  }
  const tool = await Tool.findById(id).populate('category');
  if (!tool) return null;

  const metrics = await UsageMetric.aggregate([
    { $match: { tool: new mongoose.Types.ObjectId(id) } },
    {
      $group: {
        _id: "$tool",
        totalCost: { $sum: "$cost" },
        avgUsers: { $avg: "$activeUsers" },
        sessions: { $sum: 1 }
      }
    }
  ]);

  const usageMetrics = metrics[0] || { totalCost: 0, avgUsers: 0, sessions: 0 };
  const totalMonthlyCost = tool.cost * (tool.active_users_count || 0);

  return { tool, usageMetrics, totalMonthlyCost };
};

// Service : créer un nouvel outil
exports.createTool = async (data) => {
  const { name, vendor, category_id, cost } = data;

  if (!name || name.length < 2 || name.length > 100) {
    throw new Error("Name must be between 2 and 100 characters");
  }
  if (!vendor || vendor.length > 100) {
    throw new Error("Vendor is required and must be <= 100 characters");
  }
  if (cost !== undefined && (typeof cost !== 'number' || cost < 0)) {
    throw new Error("Cost must be a positive number");
  }
  if (!mongoose.Types.ObjectId.isValid(category_id)) {
    throw new Error("Invalid category ObjectId");
  }
  const category = await Category.findById(category_id);
  if (!category) throw new Error("Category not found");

  const newTool = new Tool({
    ...data,
    category: category._id,
    cost: cost || 0,
    status: data.status || 'active',
    active_users_count: 0
  });

  await newTool.save();
  return newTool;
};

// Service : mise à jour d’un outil
exports.updateTool = async (id, updates) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid tool ID");
  }

  if (updates.cost !== undefined && (typeof updates.cost !== 'number' || updates.cost < 0)) {
    throw new Error("Cost must be a positive number");
  }
  if (updates.status && !['active', 'deprecated', 'trial'].includes(updates.status)) {
    throw new Error("Invalid status value");
  }
  if (updates.category_id) {
    if (!mongoose.Types.ObjectId.isValid(updates.category_id)) {
      throw new Error("Invalid category ObjectId");
    }
    const category = await Category.findById(updates.category_id);
    if (!category) throw new Error("Category not found");
    updates.category = category._id;
    delete updates.category_id;
  }

  updates.updated_at = new Date();

  const updatedTool = await Tool.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate('category');
  return updatedTool;
};

// Service : suppression d’un outil
exports.deleteTool = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid tool ID");
  }
  const deletedTool = await Tool.findByIdAndDelete(id);
  return deletedTool;
};
