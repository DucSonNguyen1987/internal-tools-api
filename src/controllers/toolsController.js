const Tool = require('../models/Tool');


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

exports.getToolById = async (req,res) => {
  try {
  const tool = await Tool.findById(req.params.id);
  if(!tool){
    return res.status(404).json ({error: "Outil non trouvé"});
  }
  res.json(tool);
} catch (err){
res.status(400).json({error: err.message});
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



