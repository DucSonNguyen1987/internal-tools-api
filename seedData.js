// seedData.js
const init = require('./src/data/init');

// Vérification des clés exportées
console.log("🔎 Clés disponibles dans init.js :", Object.keys(init));

/**
 * Adapter selon les noms réels des variables dans init.js.
 * Exemple : init.categoriesData, init.toolsData
 */
module.exports = {
  categories: init.categoriesData || [],
  tools: init.toolsData || []
};
