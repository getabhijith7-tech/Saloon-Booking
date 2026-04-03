const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const User = require('../models/User');

// Create a booking
router.post('/', async (req, res) => {
  try {
    const { user, salon, date, timeSlot, services, paymentModel, totalAmount, feePaid } = req.body;
    
    // For mock purposes, if user doesn't have an ObjectId yet (from mock login)
    let userDoc;
    if (user.phone || user.email) {
        userDoc = await User.findOne(user.phone ? { phone: user.phone } : { email: user.email });
        if (!userDoc) {
            userDoc = await User.create({ 
               phone: user.phone, 
               email: user.email,
               fullName: user.fullName || 'Guest' 
            });
        }
    }
    
    const newBooking = new Booking({
      user: userDoc ? userDoc._id : user._id, 
      salon, 
      date, 
      timeSlot, 
      services, 
      paymentModel, 
      totalAmount, 
      feePaid
    });

    const savedBooking = await newBooking.save();

    // Mock payment creation
    if (paymentModel === 'AdvanceFee') {
      const payment = new Payment({
        user: savedBooking.user,
        booking: savedBooking._id,
        amount: 9,
        status: 'success',
        gatewayTransactionId: `MOCK_TXN_${Date.now()}`
      });
      await payment.save();
    }

    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user bookings
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId }).populate('salon', 'name address images');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel booking
router.put('/:id/cancel', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    // For mock logic, we'll apply a static 9.5% cancellation fee 
    // if payment was made in advance.
    let cancellationFee = 0;
    if (booking.paymentModel === 'AdvanceFee') {
       cancellationFee = booking.totalAmount * 0.095;
    }

    booking.status = 'cancelled';
    booking.cancellationFeeApplied = cancellationFee;
    await booking.save();
    
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
