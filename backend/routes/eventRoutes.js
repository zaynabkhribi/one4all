const router = require('express').Router();
const c = require('../controllers/eventController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/').get(c.getEvents).post(protect, authorize('admin'), c.createEvent);
router
  .route('/:id')
  .get(protect, c.getEvent)
  .put(protect, authorize('admin'), c.updateEvent)
  .delete(protect, authorize('admin'), c.deleteEvent);
router.route('/:id/register').post(protect, c.joinEvent).delete(protect, c.leaveEvent);

module.exports = router;