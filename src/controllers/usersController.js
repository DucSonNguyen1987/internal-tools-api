const userService = require('../services/userService');

// GET all users
exports.getUsers = async (req, res, next) => {
  try {
    const { page, limit, department, status } = req.query;
    const filters = { department, status };
    const result = await userService.getUsers({ page, limit, filters });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET by ID or name
exports.getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserByIdOrName(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// POST new user
exports.createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

// PUT update user
exports.updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// DELETE user
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await userService.deleteUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// SUMMARY
exports.getUsersSummary = async (req, res, next) => {
  try {
    const activeUsers = await userService.countUsersByStatus('active');
    const inactiveUsers = await userService.countUsersByStatus('inactive');
    res.json({ activeUsers, inactiveUsers });
  } catch (err) {
    next(err);
  }
};


// FILTER
exports.filterUsers = async (req, res, next) => {
  try {
    const { department, status } = req.query;
    const filters = { department, status };
    const result = await userService.getUsers({ filters });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// PAGINATE
exports.paginateUsers = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await userService.getUsers({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
};
