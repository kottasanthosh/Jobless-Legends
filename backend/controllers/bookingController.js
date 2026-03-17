const Booking = require('../models/Booking');

const createBooking = async (req, res) => {
  try {
    const { workerId, date, notes } = req.body;
    
    // In a real app, user ID comes from protected middleware (req.user._id)
    // For this demo, if no logged in user, we will just use a mock client ID or require it in the body
    const clientId = req.user ? req.user._id : req.body.clientId;

    if (!clientId) {
        return res.status(400).json({ message: 'Client ID is required' });
    }

    const booking = new Booking({
      client: clientId,
      worker: workerId,
      date,
      notes
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const getBookingsForUser = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : req.params.userId;
    
    if (!userId) {
         return res.status(400).json({ message: 'User ID is required' });
    }

    const bookings = await Booking.find({ $or: [{ client: userId }, { worker: userId }] })
      .populate('worker', 'name role hourlyRate')
      .populate('client', 'name');
      
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { createBooking, getBookingsForUser };
