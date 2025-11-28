const usageMetricService = require('../services/usageMetricService');

// GET /api/metrics
exports.getUsageMetrics = async (req, res, next) => {
  try {
    const filters = { tool: req.query.tool, date: req.query.date };
    const options = { page: req.query.page, limit: req.query.limit };
    const { metrics, total, filtered, page, limit } = await usageMetricService.getUsageMetrics(filters, options);

    res.json({ data: metrics, total, filtered, pagination: { page, limit } });
  } catch (err) {
    next(err);
  }
};

// GET /api/metrics/:id
exports.getUsageMetricById = async (req, res, next) => {
  try {
    const metric = await usageMetricService.getUsageMetricById(req.params.id);
    if (!metric) return res.status(404).json({ error: "Usage metric not found" });
    res.json(metric);
  } catch (err) {
    next(err);
  }
};

// POST /api/metrics
exports.createUsageMetric = async (req, res, next) => {
  try {
    const newMetric = await usageMetricService.createUsageMetric(req.body);
    res.status(201).json({ message: "Usage metric created successfully", metric: newMetric });
  } catch (err) {
    next(err);
  }
};

// PUT /api/metrics/:id
exports.updateUsageMetric = async (req, res, next) => {
  try {
    const updatedMetric = await usageMetricService.updateUsageMetric(req.params.id, req.body);
    if (!updatedMetric) return res.status(404).json({ error: "Usage metric not found" });
    res.json({ message: "Usage metric updated successfully", metric: updatedMetric });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/metrics/:id
exports.deleteUsageMetric = async (req, res, next) => {
  try {
    const deletedMetric = await usageMetricService.deleteUsageMetric(req.params.id);
    if (!deletedMetric) return res.status(404).json({ error: "Usage metric not found" });
    res.json({ message: "Usage metric deleted successfully" });
  } catch (err) {
    next(err);
  }
};
