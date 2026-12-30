const router = require('express').Router();
const c = require('../controllers/reviewController');
const { protect } = require('../middlewares/auth');

router.use(protect);
router.post('/', c.createReview);
router.route('/:id').put(c.updateReview).delete(c.deleteReview);

module.exports = router;