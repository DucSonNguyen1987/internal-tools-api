const Tool = require('../models/Tool');

/**
 * Récupère tous les outils avec filtres, pagination et tri
*/

exports.getTools = async ({page = 1, limit =10, sortBy = 'name',order = 'asc', filters = {} }) => {
    const query = {};

    // Filtres dynamiques
    if(filters.category) query.category = filters.category;
    if(filters.status) query.status = filters.status;
    if(fitler.owner_department) query.owner_department = filters.owner_department;
    if(filters.min_cost || filters.max_cost){
        query.monthly_cost = {}
        if(filters.min_cost) query.monthly_cost.$gte = parseFloat(filters.min_cost);
                if(filters.max_cost) query.monthly_cost.$gte = parseFloat(filters.max_cost);
    }

    // Pagination
    const skip = (page-1) * limit;

    // Tri
    const sortOrder = order === 'asc' ? 1 : -1;

    const tools = await Tool.find(query)
    .skip(skip)
    .limit(Number(limit))
    .sort({[sortBy]: sortOrder})

    const total = await Tool.countDocuments({});
    const filtered = await Tool.countDocuments(query);

    return {
        data: tools,
        total,
        filtered,
        filters_applied : filters,
        pagination: {
            page : Number(page),
            limit: Number(limit),
            pages: Math.ceil(filtered/limit)
        }
    }
};


/**
 * Récupère un outil par ID numérique ou non
 */

exports.getToolByIdOrName = async (idOrName) => {
  let tool;
  if (!Number.isNaN(Number(idOrName))) {
    tool = await Tool.findById(Number(idOrName));
  } else {
    tool = await Tool.findOne({ name: idOrName });
  }

  if (!tool) return null;

  // Calcul du coût total pour cet outil
  const totalMonthlyCost = tool.monthly_cost * tool.active_users_count;
  return { ...tool.toObject(), total_monthly_cost: totalMonthlyCost };
};

/**
 * Créer un nouvel outil
 */
exports.createTool = async (toolData) => {
  const tool = new Tool({
    ...toolData,
    status: toolData.status || 'active',
    active_users_count: toolData.active_users_count || 0,
    created_at: new Date(),
    updated_at: new Date()
  });
  return await tool.save();
};

/**
 * Mettre à jour un outil par ID ou nom
 */
exports.updateTool = async (idOrName, updateData) => {
  let tool;
  if (!Number.isNaN(Number(idOrName))) {
    tool = await Tool.findByIdAndUpdate(Number(idOrName), { ...updateData, updated_at: new Date() }, { new: true });
  } else {
    tool = await Tool.findOneAndUpdate({ name: idOrName }, { ...updateData, updated_at: new Date() }, { new: true });
  }
  return tool;
};

/**
 * Supprimer un outil par ID ou nom
 */
exports.deleteTool = async (idOrName) => {
  let tool;
  if (!Number.isNaN(Number(idOrName))) {
    tool = await Tool.findByIdAndDelete(Number(idOrName));
  } else {
    tool = await Tool.findOneAndDelete({ name: idOrName });
  }
  return tool;
};

/**
 * Calculer le coût mensuel total des outils actifs
 */
exports.getTotalMonthlyCost = async () => {
  const result = await Tool.aggregate([
    { $match: { status: 'active' } },
    {
      $group: {
        _id: null,
        totalCost: { $sum: { $multiply: ["$monthly_cost", "$active_users_count"] } }
      }
    }
  ]);

  return result.length > 0 ? result[0].totalCost : 0;
};