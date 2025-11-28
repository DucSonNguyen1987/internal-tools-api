const categoryService = require('../services/categoryService');

// GET all categories
exports.getCategories = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await categoryService.getCategories({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET by ID or name
exports.getCategoryById = async (req, res, next) => {
  try {
    const category = await categoryService.getCategoryByIdOrName(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

// POST new category
exports.createCategory = async (req, res, next) => {
  try {
    const category = await categoryService.createCategory(req.body);
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
};

// PUT update category
exports.updateCategory = async (req, res, next) => {
  try {
    const category = await categoryService.updateCategory(req.params.id, req.body);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (err) {
    next(err);
  }
};

// DELETE category
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await categoryService.deleteCategory(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json({ message: 'Category deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// SUMMARY
exports.getCategoriesSummary = async (req, res, next) => {
  try {
    const total = await categoryService.countCategories();
    res.json({ total });
  } catch (err) {
    next(err);
  }
};

// FILTER
exports.filterCategories = async (req, res, next) => {
  try {
    const { name } = req.query;
    const category = await categoryService.getCategoryByIdOrName(name);
    res.json(category ? [category] : []);
  } catch (err) {
    next(err);
  }
};

// PAGINATE
exports.paginateCategories = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await categoryService.getCategories({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
};
