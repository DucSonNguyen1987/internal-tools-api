const mongoose = require('mongoose');
const Tool = require('../models/Tool');
const UsageMetric = require('../models/UsageMetrics');

// GET all tools
exports.getTools = async (req, res) => {
  try {
    const tools = await Tool.find();
    res.json(tools);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET by ID or name
exports.getToolById = async (req, res, next) => {
  try {
    const raw = req.params.id;

    let tool;
    if (!Number.isNaN(Number(raw))) {
      tool = await Tool.findById(Number(raw));
    } else {
      tool = await Tool.findOne({ name: raw });
    }

    if (!tool) {
      return res.status(404).json({ success: false, message: 'Outil non trouvé' });
    }

    res.json(tool);
  } catch (err) {
    next(err);
  }
};

// POST nouveau tool
exports.createTool = async (req, res) => {
  try {
    const tool = new Tool(req.body);
    await tool.save();
    res.status(201).json({ message: "Outil créé avec succès", tool });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT mise à jour outil
exports.updateTool = async (req, res) => {
  try {
    const updatedTool = await Tool.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updated_at: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedTool) {
      return res.status(404).json({ error: "Outil non trouvé" });
    }

    res.json({ message: "Outil mis à jour avec succès", tool: updatedTool });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE supprimer un outil
exports.deleteTool = async (req, res) => {
  try {
    const deletedTool = await Tool.findByIdAndDelete(req.params.id);
    if (!deletedTool) {
      return res.status(404).json({ error: "Outil non trouvé" });
    }
    res.json({ message: "Outil supprimé avec succès" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET filtres par statut ou département
exports.filterTools = async (req, res) => {
  try {
    const query = {};
    if (req.query.status) query.status = req.query.status;
    if (req.query.department) query.owner_department = req.query.department;

    const tools = await Tool.find(query);
    res.json(tools);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET pagination
exports.paginateTools = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const tools = await Tool.find().skip(skip).limit(limit);
    res.json(tools);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET récupérer la catégorie d’un outil
exports.getCategoryOfTool = async (req, res) => {
  try {
    const { id } = req.params;
    const tool = await Tool.findById(id).populate('category');
    if (!tool) {
      return res.status(404).json({ error: "Outil non trouvé" });
    }
    res.json(tool.category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET résumé des outils
exports.getToolsSummary = async (req, res) => {
  try {
    const activeTools = await Tool.countDocuments({ status: 'active' });
    const inactiveTools = await Tool.countDocuments({ status: 'inactive' });

    const totalCost = await Tool.aggregate([
      { $group: { _id: null, sum: { $sum: "$monthly_cost" } } }
    ]);

    res.json({
      activeTools,
      inactiveTools,
      totalCost: totalCost[0]?.sum || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET coût total et moyenne des utilisateurs actifs pour un outil donné
exports.getToolStats = async (req, res) => {
  try {
    const { id } = req.params;
    const stats = await UsageMetric.aggregate([
      { $match: { tool: new mongoose.Types.ObjectId(id) } },
      {
        $group: {
          _id: "$tool",
          totalCost: { $sum: "$cost" },
          avgUsers: { $avg: "$activeUsers" }
        }
      }
    ]);
    res.json(stats[0] || { totalCost: 0, avgUsers: 0 });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
