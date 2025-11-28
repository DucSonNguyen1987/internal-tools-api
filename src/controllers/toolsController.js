const Tool = require('../models/Tool');
const UsageMetrics = require('../models/UsageMetrics');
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

// GET byId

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
      return res.status(404).json({ success: false, message: 'Tool non trouvé' });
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
    res.json({message: "Outil créé avec succès"});
    res.status(201).json(tool);
    
  } catch(err) {
    res.status(400).json({error : err.message});
  }
};

// PUT MAJ outil
exports.updateTool = async (req,res) => {
  try {
    const updatedTool = await Tool.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new: true, runValidators:true} // new => retourne le doc mis à jour
    );
    if (!updatedTool){
      return res.status(404).json({error : "Outil non trouvé"});
    }
        res.json({message: "Outil mis à jour avec succès"});

    res.sjon(updatedTool);
  } catch (err){
    res.status(400).json ({error: err.message});
  }
};

// DELETE Supprimer un outil
exports.deleteTool = async (req, res) => {
  try {
    const deletedTool = await Tool.findByIdAndDelete(req.params.id);
    if (!deletedTool) {
      return res.status(404).json({error: "Outil non trouvé"});
    }
    res.sjon({message: "Outil supprimé avec succès"});
  } catch (err) {
    res.status(400).json({error: err.message})
  }
};

// GET Filtres par statut ou département

exports.filterTools = async (req, res) => {
  try {
    const query = {};
    if (req.query.status) query.status = req.query.status;
    if(req.query.department) query.department = req.query.deparment;

    const tools = await Tool.find(query);
    res.json(tools);
  } catch (err) {
    res.status(400).json({error : err.message});
  }
};

// GET Pagination => retourne les résultats par page
exports.paginateTools = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page-1) * limit ;

    const tools = await Tool.find().skip(skip).limit(limit);
    res.json(tools);
  } catch(err){
    res.status(400).json({error : err.message});
  }
};


// GET Récupérer la catégorie d’un outil.

exports.getCategoryOfTool = async (req,res) => {
  try {
    const {id} = req.params;
    const tool = await Tool.findById(id).populate('category');
    if (!tool){
      return res.status(404).json({error: "Outil non trouvé"});
    }
    res.json(tool.category);
  } catch (err) {
    res.status(400).json({error : err.message});
  }
};


// GET Résumé des outils
exports.getToolsSummary = async (req,res) => {
  try {
    const activeTools = await Tool.countDocuments({status : 'active'});
    const inactiveTools = await Tool.countDocuments({status: 'inactive'});
    
    const totalCost = await Tool.aggregate ([
      {$group: {_id: null, sum : {$sum : "$cost"}}}
    ]);

    res.json({
      activeTools,
      inactiveTools,
      totalCost : totalCost[0]?.sum || 0
    });
  } catch (err) {
    res.status(500).json({error: err.message})
  }
};

// GET coût total et moyenne des utilisateurs actifs pour un outil donné.

exports.getToolStats = async (req, res) => {
    try {
        const {id} = req.params;
        const stats = await UsageMetric.aggregate([
          {$match : {tool : new mongoose.Types.ObjectId(id)}},
          {
            $group : {
              _id: "$tool",
              totalCost : { $sum : "$cost"},
              avgUsers : { $avg : "$activeUsers"}
            }
          }
        ]);
        res.json(stats[0] || {totalCost : 0, avgUsers: 0});
    } catch (err) {
      res.status(400).json({error: err.message})
    }
};









