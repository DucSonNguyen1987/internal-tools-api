const Category = require('../models/Category');

exports.getCategories = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;
  const categories = await Category.find().skip(skip).limit(limit);
  const total = await Category.countDocuments();
  return { data: categories, total, page, pages: Math.ceil(total / limit) };
};

exports.getCategoryByIdOrName = async (idOrName) => {
  if (!Number.isNaN(Number(idOrName))) return await Category.findById(Number(idOrName));
  return await Category.findOne({ name: idOrName });
};

exports.createCategory = async (data) => {
  const category = new Category({ ...data });
  return await category.save();
};

exports.updateCategory = async (idOrName, data) => {
  if (!Number.isNaN(Number(idOrName))) return await Category.findByIdAndUpdate(Number(idOrName), data, { new: true });
  return await Category.findOneAndUpdate({ name: idOrName }, data, { new: true });
};

exports.deleteCategory = async (idOrName) => {
  if (!Number.isNaN(Number(idOrName))) return await Category.findByIdAndDelete(Number(idOrName));
  return await Category.findOneAndDelete({ name: idOrName });
};

/**
 * Compter le nombre total de catégories
 */
exports.countCategories = async () => {
  return await Category.countDocuments();
};