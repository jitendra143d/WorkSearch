const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Worker = require('../models/Worker');

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to review this booking' });
    }

    if (booking.status !== 'COMPLETED') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    const reviewExists = await Review.findOne({ booking: bookingId });
    if (reviewExists) {
      return res.status(400).json({ message: 'Review already submitted for this booking' });
    }

    const review = await Review.create({
      booking: bookingId,
      customer: req.user._id,
      worker: booking.worker,
      rating: Number(rating),
      comment
    });

    // Update worker average rating and review count
    const worker = await Worker.findById(booking.worker);
    const reviews = await Review.find({ worker: booking.worker });
    
    worker.numReviews = reviews.length;
    worker.rating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
    
    await worker.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a worker
// @route   GET /api/reviews/worker/:workerId
// @access  Public
const getWorkerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ worker: req.params.workerId })
      .populate('customer', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getWorkerReviews
};
