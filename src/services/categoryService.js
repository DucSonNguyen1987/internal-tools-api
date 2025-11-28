const mongoose = require('mongoose');
const Category = require('../models/Category');

// Service : récupérer toutes les catégories
exports.getCategories = async () => {
  return await Category.find();
};

// Service : récupérer une catégorie par ID
exports.getCategoryById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid category ID");
  return await Category.findById(id);
};

// Service : créer une catégorie
exports.createCategory = async (data) => {
  if (!data.name) throw new Error("Category name is required");

  const existing = await Category.findOne({ name: data.name });
  if (existing) throw new Error("Category already exists");

  const newCategory = new Category(data);
  await newCategory.save();
  return newCategory;
};

// Service : mise à jour catégorie
exports.updateCategory = async (id, updates) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid category ID");
  return await Category.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
};

// Service : suppression catégorie
exports.deleteCategory = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid category ID");
  return await Category.findByIdAndDelete(id);
};
