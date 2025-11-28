const User = require('../models/User');

// GET all users
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// GET user by ID
exports.getUserById = async (req, res, next) => {
  try {
    const raw = req.params.id;

    let user;
    // Cas 1 : identifiant numérique
    if (!Number.isNaN(Number(raw))) {
      user = await User.findById(Number(raw));
    } 
    // Cas 2 : identifiant textuel → recherche par name
    else {
      user = await User.findOne({ name: raw });
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'User non trouvé' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
};



// POST create user
exports.createUser = async (req, res, next) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

// PUT update user
exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: 'User non trouvé' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// DELETE user
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User non trouvé' });
    res.json({ message: 'User supprimé avec suucès' });
  } catch (err) {
    next(err);
  }
};
