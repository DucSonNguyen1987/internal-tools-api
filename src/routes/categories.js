const express = require('express');
const router = express.Router();
const categoriesController = require('../controllers/categoriesController');

// Routes spécifiques
router.get('/summary', categoriesController.getCategoriesSummary);
router.get('/filter', categoriesController.filterCategories);
router.get('/paginate', categoriesController.paginateCategories);

// CRUD principal
router.get('/', categoriesController.getCategories);
router.post('/', categoriesController.createCategory);
router.get('/:id', categoriesController.getCategoryById);
router.put('/:id', categoriesController.updateCategory);
router.delete('/:id', categoriesController.deleteCategory);

module.exports = router;
