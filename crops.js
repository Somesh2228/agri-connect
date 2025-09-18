const express = require('express');
const router = express.Router();

// @route   GET /api/crops
// @desc    Get all crops (public view)
// @access  Public
router.get('/', (req, res) => {
  res.json({ message: 'Get all crops - to be implemented' });
});

// @route   GET /api/crops/:cropId
// @desc    Get specific crop details
// @access  Public
router.get('/:cropId', (req, res) => {
  res.json({ message: 'Get specific crop - to be implemented' });
});

// @route   POST /api/crops
// @desc    Create new crop listing
// @access  Private (Farmer only)
router.post('/', (req, res) => {
  res.json({ message: 'Create crop listing - to be implemented' });
});

// @route   PUT /api/crops/:cropId
// @desc    Update crop listing
// @access  Private (Farmer only)
router.put('/:cropId', (req, res) => {
  res.json({ message: 'Update crop listing - to be implemented' });
});

// @route   DELETE /api/crops/:cropId
// @desc    Delete crop listing
// @access  Private (Farmer only)
router.delete('/:cropId', (req, res) => {
  res.json({ message: 'Delete crop listing - to be implemented' });
});

// @route   POST /api/crops/:cropId/images
// @desc    Upload crop images
// @access  Private (Farmer only)
router.post('/:cropId/images', (req, res) => {
  res.json({ message: 'Upload crop images - to be implemented' });
});

module.exports = router;