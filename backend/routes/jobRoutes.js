const express = require('express');
const router = express.Router();
const { getJobs, getJobById, createJob, applyForJob } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getJobs).post(protect, createJob);
router.route('/:id').get(getJobById);
router.route('/:id/apply').post(protect, applyForJob);

module.exports = router;
