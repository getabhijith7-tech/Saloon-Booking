const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  salon: { type: mongoose.Schema.Types.ObjectId, ref: 'Salon', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  timeSlot: { type: String, required: true }, // e.g., "10:00 AM"
  services: [{
    name: String,
    price: Number
  }],
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  paymentModel: { type: String, enum: ['AdvanceFee', 'PayAtSalon'], required: true },
  totalAmount: { type: Number, required: true },
  feePaid: { type: Number, default: 0 },
  cancellationFeeApplied: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
