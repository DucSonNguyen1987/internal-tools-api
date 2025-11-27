const mongoose = require('mongoose');
const app = require('./app.js');
const { port, mongoUri } = require('./config/env.js');

mongoose.connect(mongoUri)
  .then(() => {
    console.log("✅ Connexion MongoDB réussie");
    app.listen(port, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error("❌ Erreur de connexion MongoDB :", err);
  });
