const express = require('express');
const router = express.Router();
const categoriesController = require('../controllers/categoriesController');


// CRUD de base
router.get('/', categoriesController.getCategories);          // GET toutes les catégories
router.get('/:id', categoriesController.getCategoryById);     // GET une catégorie par ID
router.post('/', categoriesController.createCategory);        // POST créer une catégorie
router.put('/:id', categoriesController.updateCategory);      // PUT mettre à jour une catégorie
router.delete('/:id', categoriesController.deleteCategory);   // DELETE supprimer une catégorie


router.get('/:id/stats', categoriesController.getCategoryStats);


module.exports = router;


