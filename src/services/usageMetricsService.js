const UsageMetric = require('../models/UsageMetrics');

exports.getUsageMetrics = async ({ page = 1, limit = 10, filters = {} }) => {
  const query = {};
  if (filters.tool) query.tool = filters.tool;

  const skip = (page - 1) * limit;
  const metrics = await UsageMetric.find(query).skip(skip).limit(limit);
  const total = await UsageMetric.countDocuments(query);

  return { data: metrics, total, page, pages: Math.ceil(total / limit) };
};

exports.getUsageMetricById = async (id) => {
  return await UsageMetric.findById(id);
};

exports.createUsageMetric = async (data) => {
  const metric = new UsageMetric({ ...data, created_at: new Date() });
  return await metric.save();
};

exports.updateUsageMetric = async (id, data) => {
  return await UsageMetric.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUsageMetric = async (id) => {
  return await UsageMetric.findByIdAndDelete(id);
};

exports.getUsageSummary = async () => {
  return await UsageMetric.aggregate([
    { $group: { _id: null, totalSessions: { $sum: "$total_sessions" }, avgSessionMinutes: { $avg: "$avg_session_minutes" } } }
  ]);
};

/**
 * Résumé global des métriques (sessions totales, durée moyenne)
 */
exports.getUsageSummary = async () => {
  return await UsageMetric.aggregate([
    {
      $group: {
        _id: null,
        totalSessions: { $sum: "$total_sessions" },
        avgSessionMinutes: { $avg: "$avg_session_minutes" }
      }
    }
  ]);
};