const router = require('express').Router();
const { askAssistant } = require('../controllers/assistantController');
const { protect } = require('../middlewares/auth');

router.post('/', protect, askAssistant);

module.exports = router;