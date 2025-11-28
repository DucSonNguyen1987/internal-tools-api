const toolsService = require('../services/toolService');

// GET /api/tools
exports.getTools = async (req, res, next) => {
  try {
    const filters = {
      department: req.query.department,
      status: req.query.status,
      min_cost: req.query.min_cost,
      max_cost: req.query.max_cost,
      category: req.query.category
    };
    const options = {
      page: req.query.page,
      limit: req.query.limit,
      sort_by: req.query.sort_by,
      order: req.query.order
    };

    const { tools, total, filtered, page, limit, sort_by, order } = await toolsService.getTools(filters, options);

    const data = tools.map(tool => ({
      id: tool._id,
      name: tool.name,
      description: tool.description,
      vendor: tool.vendor,
      category: tool.category?.name,
      cost: tool.cost,
      owner_department: tool.owner_department,
      status: tool.status,
      website_url: tool.website_url,
      active_users_count: tool.active_users_count,
      total_monthly_cost: tool.cost * (tool.active_users_count || 0),
      created_at: tool.created_at,
      updated_at: tool.updated_at
    }));

    res.json({
      data,
      total,
      filtered,
      filters_applied: filters,
      pagination: { page: parseInt(page) || 1, limit: parseInt(limit) || 10 },
      sort: { sort_by, order }
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/:id
exports.getToolById = async (req, res, next) => {
  try {
    const result = await toolsService.getToolById(req.params.id);
    if (!result) return res.status(404).json({ error: "Tool not found" });

    const { tool, usageMetrics, totalMonthlyCost } = result;

    res.json({
      id: tool._id,
      name: tool.name,
      description: tool.description,
      vendor: tool.vendor,
      website_url: tool.website_url,
      category: tool.category?.name,
      cost: tool.cost,
      owner_department: tool.owner_department,
      status: tool.status,
      active_users_count: tool.active_users_count,
      total_monthly_cost: totalMonthlyCost,
      created_at: tool.created_at,
      updated_at: tool.updated_at,
      usage_metrics: {
        last_30_days: {
          total_sessions: usageMetrics.sessions,
          avg_active_users: usageMetrics.avgUsers,
          total_cost: usageMetrics.totalCost
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/tools
exports.createTool = async (req, res, next) => {
  try {
    const newTool = await toolsService.createTool(req.body);
    res.status(201).json({ message: "Tool created successfully", tool: newTool });
  } catch (err) {
    next(err);
  }
};

// PUT /api/tools/:id
exports.updateTool = async (req, res, next) => {
  try {
    const updatedTool = await toolsService.updateTool(req.params.id, req.body);
    if (!updatedTool) return res.status(404).json({ error: "Tool not found" });
    res.json({ message: "Tool updated successfully", tool: updatedTool });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tools/:id
exports.deleteTool = async (req, res, next) => {
  try {
    const deletedTool = await toolsService.deleteTool(req.params.id);
    if (!deletedTool) return res.status(404).json({ error: "Tool not found" });
    res.json({ message: "Tool deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/summary
exports.getToolsSummary = async (req, res, next) => {
  try {
    const summary = await toolsService.getToolsSummary();
    res.json(summary);
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/filter
exports.filterTools = async (req, res, next) => {
  try {
    const result = await toolsService.filterTools(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/paginate
exports.paginateTools = async (req, res, next) => {
  try {
    const result = await toolsService.paginateTools(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/:id/category
exports.getCategoryOfTool = async (req, res, next) => {
  try {
    const category = await toolsService.getCategoryOfTool(req.params.id);
    if (!category) return res.status(404).json({ error: "Category not found" });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

// GET /api/tools/:id/stats
exports.getToolStats = async (req, res, next) => {
  try {
    const stats = await toolsService.getToolStats(req.params.id);
    res.json(stats);
  } catch (err) {
    next(err);
  }
};
