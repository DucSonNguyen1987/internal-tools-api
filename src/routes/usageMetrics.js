const express = require('express');
const router = express.Router();
const usageMetricsController = require('../controllers/usageMetricsController');

// Routes spécifiques
router.get('/summary', usageMetricsController.getUsageSummary);
router.get('/filter', usageMetricsController.filterUsageMetrics);
router.get('/paginate', usageMetricsController.paginateUsageMetrics);

// CRUD principal
router.get('/', usageMetricsController.getUsageMetrics);
router.post('/', usageMetricsController.createUsageMetric);
router.get('/:id', usageMetricsController.getUsageMetricById);
router.put('/:id', usageMetricsController.updateUsageMetric);
router.delete('/:id', usageMetricsController.deleteUsageMetric);

module.exports = router;
