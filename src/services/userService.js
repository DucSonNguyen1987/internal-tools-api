const User = require('../models/User');

exports.getUsers = async ({ page = 1, limit = 10, filters = {} }) => {
  const query = {};
  if (filters.department) query.department = filters.department;
  if (filters.status) query.status = filters.status;

  const skip = (page - 1) * limit;
  const users = await User.find(query).skip(skip).limit(limit);
  const total = await User.countDocuments(query);

  return { data: users, total, page, pages: Math.ceil(total / limit) };
};

exports.getUserByIdOrName = async (idOrName) => {
  if (!Number.isNaN(Number(idOrName))) return await User.findById(Number(idOrName));
  return await User.findOne({ name: idOrName });
};

exports.createUser = async (data) => {
  const user = new User({ ...data, created_at: new Date(), updated_at: new Date() });
  return await user.save();
};

exports.updateUser = async (idOrName, data) => {
  const update = { ...data, updated_at: new Date() };
  if (!Number.isNaN(Number(idOrName))) return await User.findByIdAndUpdate(Number(idOrName), update, { new: true });
  return await User.findOneAndUpdate({ name: idOrName }, update, { new: true });
};

exports.deleteUser = async (idOrName) => {
  if (!Number.isNaN(Number(idOrName))) return await User.findByIdAndDelete(Number(idOrName));
  return await User.findOneAndDelete({ name: idOrName });
};

/**
 * Compter les utilisateurs par statut
 */
exports.countUsersByStatus = async (status) => {
  return await User.countDocuments({ status });
};