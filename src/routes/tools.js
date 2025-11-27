const express = require('express');
const router = express.Router();
const toolsController = require('../controllers/toolsController');

router.get('/', toolsController.getTools);
router.post('/', toolsController.createTool);
router.get('/:id', toolsController.getToolById);
router.put('/:id', toolsController.updateTool);
router.delete('/:id', toolsController.deleteTool);

router.get('/filter', toolsController.filterTools);
router.get ('/paginate', toolsController.paginateTools);

module.exports = router;