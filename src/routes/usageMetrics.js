const express = require ('express');
const router = express.Router();
const usageMetricsController = require('../controllers/usageMetricsController');

// CRUD de base
router.get('/', usageMetricsController.getMetrics);                // GET toutes les métriques
router.get('/tool/:toolId', usageMetricsController.getMetricsByTool); // GET métriques par outil
router.post('/', usageMetricsController.createMetric);             // POST créer une métrique
router.put('/:id', usageMetricsController.updateMetric);           // PUT mettre à jour une métrique
router.delete('/:id', usageMetricsController.deleteMetric);        // DELETE supprimer une métrique

router.get('/summary', usageMetricsController.getMetricsSummary);  // GET résumé des métriques


module.exports = router;