const router = require('express').Router();
const c = require('../controllers/workshopController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect);
router.route('/').get(c.getWorkshops).post(authorize('admin'), c.createWorkshop);
router.route('/:id').put(authorize('admin'), c.updateWorkshop).delete(authorize('admin'), c.deleteWorkshop);

module.exports = router;