const express = require('express');
const router = express.Router();
const { getWorkers, getWorkerById, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getWorkers);
router.route('/profile').put(protect, updateProfile);
router.route('/:id').get(getWorkerById);

module.exports = router;
