const express = require('express');
const router = express.Router();
const { createBooking, getBookingsForUser } = require('../controllers/bookingController');
// const { protect } = require('../middleware/authMiddleware'); // Commmented out for demo simplicity unless user is fully logged in

router.post('/', createBooking);
router.get('/:userId', getBookingsForUser);

module.exports = router;
