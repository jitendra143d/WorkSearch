const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  skills: [String],
  languages: [String],
  basePrice: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  documentsVerified: {
    type: Boolean,
    default: false,
  },
  photo: {
    type: String,
    default: 'default_worker.jpg' // In real app, S3/Cloudinary URL
  },
  experienceYears: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

const Worker = mongoose.model('Worker', workerSchema);
module.exports = Worker;
