const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();

const Category = require('./src/models/Category');
const Tool = require('./src/models/Tool');
const User = require('./src/models/User');
const UsageMetric = require('./src/models/UsageMetrics');

// Charger les fichiers JSON
const categoriesData = JSON.parse(fs.readFileSync('./src/data/categoriesData.json', 'utf-8'));
let toolsData = JSON.parse(fs.readFileSync('./src/data/toolsData.json', 'utf-8'));
const usersData = JSON.parse(fs.readFileSync('./src/data/usersData.json', 'utf-8')); // 👈 nouveau
const usageMetricsData = JSON.parse(fs.readFileSync('./src/data/usageMetricsData.json', 'utf-8'));


async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Nettoyer les collections
    await Category.deleteMany({});
    await Tool.deleteMany({});
    await User.deleteMany({});
    console.log("🧹 Collections vidées");

    // STEP 1 : Insérer les catégories
    const categoriesMap = {};
    for (const cat of categoriesData) {
      const category = new Category(cat);
      await category.save();
      categoriesMap[cat.name] = category._id;
      console.log(`✅ Catégorie insérée : ${cat.name} (ObjectId: ${category._id})`);
    }

    // STEP 2 : Mapper les ObjectId des catégories dans toolsData.json
    toolsData = toolsData.map(tool => {
      const { category_name, monthly_cost, ...rest } = tool;
      return {
        ...rest,
        category: categoriesMap[category_name],
        cost: monthly_cost && !isNaN(parseFloat(monthly_cost)) ? parseFloat(monthly_cost) : 0
      };
    });

    // STEP 3 : Insérer ou mettre à jour les outils
const toolsMap = {}; // 👈 déclaration ici
for (const toolData of toolsData) {
  const tool = await Tool.findOneAndUpdate(
    { name: toolData.name },
    { $set: toolData },
    { upsert: true, new: true }
  );
  toolsMap[tool.name] = tool._id; // 👈 mapping nom → ObjectId
  console.log(`✅ Outil inséré/mis à jour : ${tool.name}`);
}

    // STEP 4 : Insérer ou mettre à jour les utilisateurs (upsert)
    for (const userData of usersData) {
      await User.updateOne(
        { email: userData.email }, // critère unique
        { $set: userData },
        { upsert: true }
      );
      console.log(`✅ Utilisateur inséré/mis à jour : ${userData.name}`);
    }
    

// STEP 5 : Insérer ou mettre à jour les métriques d’usage
for (const metricData of usageMetricsData) {
  const toolId = toolsMap[metricData.tool_name];

  if (!toolId) {
    console.warn(`⚠️ Outil introuvable pour métrique : ${metricData.tool_name}`);
    continue;
  }

  await UsageMetric.updateOne(
    { tool: toolId, date: metricData.date }, // critère unique : outil + date
    {
      $set: {
        activeUsers: metricData.activeUsers,
        cost: metricData.cost
      }
    },
    { upsert: true }
  );
  console.log(`✅ Métrique insérée/mise à jour : ${metricData.tool_name} (${metricData.date})`);
}



    console.log("🌱 Seed terminé avec succès !");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Erreur lors du seed :", err);
    mongoose.connection.close();
  }
}

seed();
