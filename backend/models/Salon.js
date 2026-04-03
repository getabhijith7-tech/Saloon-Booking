const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }, // in minutes
});

const salonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: true },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  rating: { type: Number, default: 0 },
  services: [serviceSchema],
  images: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Salon', salonSchema);
