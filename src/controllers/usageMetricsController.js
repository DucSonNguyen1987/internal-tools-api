const UsageMetric = require('../models/UsageMetrics');

// GET TOUTES LES METRIQUES

exports.getMetrics = async (req, res) => {
    try {
        const metrics = await UsageMetric.find().populate('tool');
        res.json(metrics);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// GET metriques par outil (ToolId)

exports.getMetricsByTool = async (req, res) => {
    try {
        const { toolId } = req.params;
        const metrics = await UsageMetric.find({ tool: toolId }).populate('tool');
        res.json(metrics)
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


// POST Créer une nouvelle métrique

exports.createMetric = async (req, res) => {
    try {

        const metric = new UsageMetric(req.body);
        await metric.save();
        res.sjon({ message: "Métrique créée avec succès" })
        res.status(201).json(metric)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
};

// PUT MAJ une métrique

exports.updateMetric = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedMetric = await UsageMetric.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!updatedMetric) {
            return res.status(404).json({ error: "Métrique non trouvée" });
        }
        res.json({ message: "Métrique créée avec succès" });
        res.json(updatedMetric);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

//  DELETE supprimer une métrique
exports.deleteMetric = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMetric = await UsageMetric.findByIdAndDelete(id);
    if (!deletedMetric) {
      return res.status(404).json({ error: "Métrique non trouvée" });
    }
    res.json({ message: "Métrique supprimée avec succès" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// GET Récupère les stats globales

exports.getMetricsSummary = async( req , res ) => {
    try {
        const stats = await UsageMetric.aggregate([
            {
                $group : {
                    _id : null,
                    totalCost: { $sum: "$cost"},
                    avgUsers : {$avg : "activeUsers"},
                    maxUsers: {$max: "$activeUsers"},
                    minUsers : {$min: "$activeusers"},
                    totalRecords : {$sum : 1}
                }
            }
        ]);
        res.json(stats[0] || {
            totalCost: 0,
            avgUsers: 0,
            maxUsers: 0,
            minUsers: 0,
            totalRecords: 0
        });
    } catch (err) {
        res.status(500).json({error: err.message})
    }
};