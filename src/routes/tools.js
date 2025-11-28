const express = require('express');
const router = express.Router();
const toolsController = require('../controllers/toolsController');

router.get('/', toolsController.getTools);
router.post('/', toolsController.createTool);
router.get('/:id', toolsController.getToolById);
router.put('/:id', toolsController.updateTool);
router.delete('/:id', toolsController.deleteTool);

router.get('/:id/category', toolsController.getCategoryOfTool);
router.get('/summary', toolsController.getToolsSummary);
router.get('/:id/stats', toolsController.getToolStats);

router.get('/filter', toolsController.filterTools);
router.get ('/paginate', toolsController.paginateTools);

module.exports = router;