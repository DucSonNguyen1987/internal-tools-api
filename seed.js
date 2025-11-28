const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();

const init = require('./src/data/init');
const { Category, Tool, User } = init;

// Charger les fichiers JSON
const categoriesData = JSON.parse(fs.readFileSync('./src/data/categoriesData.json', 'utf-8'));
const toolsData = JSON.parse(fs.readFileSync('./src/data/toolsData.json', 'utf-8'));
const usersData = JSON.parse(fs.readFileSync('./src/data/usersData.json', 'utf-8'));

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Nettoyer les collections
    await Category.deleteMany({});
    await Tool.deleteMany({});
    await User.deleteMany({});

    // Insérer les catégories
    const categoriesMap = {};
    for (const cat of categoriesData) {
      const category = new Category(cat);
      await category.save();
      categoriesMap[cat._id] = category._id; // map par _id
      categoriesMap[cat.name] = category._id; // map par name (utile si tools utilisent category_id ou name)
    }

    // Insérer les outils
    for (const toolData of toolsData) {
      const tool = new Tool({
        ...toolData,
        category: categoriesMap[toolData.category_id] || categoriesMap[toolData.category]
      });
      await tool.save();
    }

    // Insérer les utilisateurs
    for (const userData of usersData) {
      const user = new User(userData);
      await user.save();
    }

    console.log("✅ Données insérées avec succès (Categories + Tools + Users)");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Erreur lors du seed :", err);
    mongoose.connection.close();
  }
}

seed();
