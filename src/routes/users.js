const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.get('/summary', usersController.getUsersSummary);
router.get('/filter', usersController.filterUsers);
router.get('/paginate', usersController.paginateUsers);

router.get('/', usersController.getUsers);
router.post('/', usersController.createUser);
router.get('/:id', usersController.getUserById);
router.put('/:id', usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

module.exports = router;
