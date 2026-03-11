const Booking = require('../models/Booking');
const Worker = require('../models/Worker');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { workerId, scheduledAt, location, address, notes } = req.body;

    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }

    if (!worker.isAvailable) {
      return res.status(400).json({ message: 'Worker is currently not available' });
    }

    const booking = await Booking.create({
      customer: req.user._id,
      worker: workerId,
      scheduledAt,
      location,
      address,
      price: worker.basePrice,
      notes
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bookings for a user (Customer or Worker)
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'WORKER') {
      const worker = await Worker.findOne({ userId: req.user._id });
      if (worker) {
        query.worker = worker._id;
      }
    } else {
      query.customer = req.user._id;
    }

    const bookings = await Booking.find(query)
      .populate('customer', 'name phone')
      .populate({
        path: 'worker',
        populate: { path: 'userId', select: 'name phone' }
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status (Accept/Reject/Complete)
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Verify ownership
    if (req.user.role === 'WORKER') {
      const worker = await Worker.findOne({ userId: req.user._id });
      if (booking.worker.toString() !== worker._id.toString()) {
         return res.status(401).json({ message: 'Not authorized for this booking' });
      }
    } else if (booking.customer.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(401).json({ message: 'Not authorized for this booking' });
    }

    booking.status = status;
    await booking.save();
    
    // In real app, trigger WhatsApp/SMS notification here

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  updateBookingStatus
};
