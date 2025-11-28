const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

// CRUD principal pour les utilisateurs
router.get('/', usersController.getUsers);
router.post('/', usersController.createUser);
router.get('/:id', usersController.getUserById);
router.put('/:id', usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

module.exports = router;
