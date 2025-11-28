const express = require('express');
const router = express.Router();
const usageMetricsController = require('../controllers/usageMetricsController');

// CRUD principal pour les métriques d’usage
router.get('/', usageMetricsController.getUsageMetrics);
router.get('/:id', usageMetricsController.getUsageMetricById);
router.post('/', usageMetricsController.createUsageMetric);
router.put('/:id', usageMetricsController.updateUsageMetric);
router.delete('/:id', usageMetricsController.deleteUsageMetric);

module.exports = router;
