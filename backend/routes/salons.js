const express = require('express');
const router = express.Router();
const Salon = require('../models/Salon');

// Get all salons (optionally filter by city)
router.get('/', async (req, res) => {
  try {
    const { city } = req.query;
    const filter = city ? { city } : {};
    const salons = await Salon.find(filter);
    res.json(salons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get salon details
router.get('/:id', async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) return res.status(404).json({ message: 'Salon not found' });
    res.json(salon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
