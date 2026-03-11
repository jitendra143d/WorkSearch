const express = require('express');
const router = express.Router();
const { registerWorkerProfile, getWorkers, getWorkerById } = require('../controllers/workerController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getWorkers).post(protect, registerWorkerProfile);
router.route('/:id').get(getWorkerById);

module.exports = router;
