const usageMetricsService = require('../services/usageMetricsService');

// GET all usage metrics
exports.getUsageMetrics = async (req, res, next) => {
  try {
    const { page, limit, tool } = req.query;
    const filters = { tool };
    const result = await usageMetricsService.getUsageMetrics({ page, limit, filters });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET by ID
exports.getUsageMetricById = async (req, res, next) => {
  try {
    const metric = await usageMetricsService.getUsageMetricById(req.params.id);
    if (!metric) return res.status(404).json({ error: 'Usage metric not found' });
    res.json(metric);
  } catch (err) {
    next(err);
  }
};

// POST new usage metric
exports.createUsageMetric = async (req, res, next) => {
  try {
    const metric = await usageMetricsService.createUsageMetric(req.body);
    res.status(201).json(metric);
  } catch (err) {
    next(err);
  }
};

// PUT update usage metric
exports.updateUsageMetric = async (req, res, next) => {
  try {
    const metric = await usageMetricsService.updateUsageMetric(req.params.id, req.body);
    if (!metric) return res.status(404).json({ error: 'Usage metric not found' });
    res.json(metric);
  } catch (err) {
    next(err);
  }
};

// DELETE usage metric
exports.deleteUsageMetric = async (req, res, next) => {
  try {
    const metric = await usageMetricsService.deleteUsageMetric(req.params.id);
    if (!metric) return res.status(404).json({ error: 'Usage metric not found' });
    res.json({ message: 'Usage metric deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// SUMMARY
exports.getUsageSummary = async (req, res, next) => {
  try {
    const summary = await usageMetricsService.getUsageSummary();
    res.json(summary[0] || { totalSessions: 0, avgSessionMinutes: 0 });
  } catch (err) {
    next(err);
  }
};

// FILTER
exports.filterUsageMetrics = async (req, res, next) => {
  try {
    const { tool } = req.query;
    const filters = { tool };
    const result = await usageMetricsService.getUsageMetrics({ filters });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// PAGINATE
exports.paginateUsageMetrics = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await usageMetricsService.getUsageMetrics({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
};
