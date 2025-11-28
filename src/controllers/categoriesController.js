const Category = require('../models/Category');
const Tool = require('../models/Tool');


// Get Toutes les categories

exports.getCategories = async(req,res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
        
    } catch (err){
        res.status(500).json({error: err.message});
    }
};


// GET byId

exports.getCategoryById = async (req, res, next) => {
  try {
    const raw = req.params.id;

    let category;
    if (!Number.isNaN(Number(raw))) {
      category = await Category.findById(Number(raw));
    } else {
      category = await Category.findOne({ name: raw });
    }

    if (!category) {
      return res.status(404).json({ success: false, message: 'Categorie non trouvée' });
    }

    res.json(category);
  } catch (err) {
    next(err);
  }
};




// POST nouvelle catégorie

exports.createCategory = async(req,res)=>{
    try {
        const category = new Category(req.body);
        await category.save();
        res.status(201).json(category);
        res.json({message: "Catégorie créée avec succès"});
    } catch (err){
        res.status(400).json({error: err.message});
    }
};

// PUT MAJ catégorie
exports.updateCategory = async (req,res) => {
    try {
        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true} // new => retourne le doc mis à jour
        )
        if (!updatedCategory){
            return res.status(404).json({error: "Categorie non trouvée"});
        }
         res.json({message: "Catégorie mis à jour avec succès"})
        res.json(updatedCategory);
       
    } catch (err) {
        res.status(400).json({error : err.message});
    }
};

// DELETE Supprimer une catégorie
exports.deleteCategory = async (req, res) => {
    try {
        const deledCategory = await Category.findByIdAndDelete(req.params.id);
        if (!deletedCategory){
            return res.status(404).json({error : "Categorie non trouvée"});
        }
        res.json({message: "Catégorie supprimée avec succès"})
    } catch (err){
        res.status(400).json({error : err.message});
    }
};


// GET Récupérer tous les outils d’une catégorie donnée.

exports.getToolsByCategory = async (req,res) => {
    try{
        const {id} = req.params;
        const tools = await Tool.find({category: id}).populate('category');
        res.json(tools);
    } catch(err) {
        res.status(400).json({error: err.message});
    }
};


// GET Récupère les stats de chaque catégorie

exports.getCategoryStats = async(req,res) => {
    try {
        const {id} = req.params;
        const stats = await Tool.aggragate([
            {$match : {category: new mongoose.Types.OjectId(id)}},
            {
                $group : {
                    _id: "$category",
                    totalTools : {$sum : 1},
                    activeTools : {
                        $sum : {
                            $cond : [{$eq: ["$status", "active"]}, 1,0]
                        }
                    },
                    totalCost : { $sum : "$cost"}
                }
            }
        ]);
        res.json(stats[0] || {totalTools: 0, activeTools: 0, totalCost: 0});
    } catch (err) {
        res.status(400).json({error : err.message});
    }
};
