const express = require('express');
const penController = require('../controllers/penController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/trending', penController.getTrending);
router.get('/search', penController.search);
router.get('/:id', penController.getPen);

// Protected routes
router.use(protect);
router.post('/', penController.createPen);
router.patch('/:id', penController.updatePen);
router.delete('/:id', penController.deletePen);
router.post('/:id/fork', penController.forkPen);
router.post('/:id/like', penController.likePen);

module.exports = router;
