const router = require('express').Router();
const c = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect); // toutes les routes utilisateurs sont privées

router.route('/me').get(c.getMyProfile).put(c.updateMyProfile);
router.get('/', authorize('admin'), c.getMembers);
router.route('/:id').put(authorize('admin'), c.updateMember).delete(authorize('admin'), c.deleteMember);

module.exports = router;