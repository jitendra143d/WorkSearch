const Worker = require('../models/Worker');
const User = require('../models/User');

// @desc    Register worker profile
// @route   POST /api/workers
// @access  Private
const registerWorkerProfile = async (req, res) => {
  try {
    const { category, skills, languages, basePrice, location, address, experienceYears } = req.body;

    const workerExists = await Worker.findOne({ userId: req.user._id });

    if (workerExists) {
      return res.status(400).json({ message: 'Worker profile already exists' });
    }

    // Update user role and location if provided
    const user = await User.findById(req.user._id);
    user.role = 'WORKER';
    if (location) user.location = location;
    if (address) user.address = address;
    await user.save();

    const worker = await Worker.create({
      userId: req.user._id,
      category,
      skills,
      languages,
      basePrice,
      experienceYears
    });

    res.status(201).json(worker);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all workers (with filters for search/category)
// @route   GET /api/workers
// @access  Public
const getWorkers = async (req, res) => {
  try {
    const { category, lat, lng, maxDistance = 10000 } = req.query; // maxDistance in meters
    let query = {};

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // If searching by location, we need to find users first, then workers based on user ids
    if (lat && lng) {
      const usersNearBy = await User.find({
        location: {
          $near: {
            $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
            $maxDistance: parseInt(maxDistance)
          }
        },
        role: 'WORKER'
      }).select('_id location address name');

      const userIds = usersNearBy.map(u => u._id);
      query.userId = { $in: userIds };
      
      const workers = await Worker.find(query).populate('userId', 'name phone location address');
      return res.json(workers);
    }

    const workers = await Worker.find(query).populate('userId', 'name phone location address');
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get worker by ID
// @route   GET /api/workers/:id
// @access  Public
const getWorkerById = async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id).populate('userId', 'name phone location address');

    if (worker) {
      res.json(worker);
    } else {
      res.status(404).json({ message: 'Worker not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerWorkerProfile,
  getWorkers,
  getWorkerById
};
