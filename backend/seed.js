const mongoose = require('mongoose');
const Salon = require('./models/Salon');
const { connectDB } = require('./db');

const mockSalons = [
  {
    name: "Classic Cuts Kochi",
    city: "Kochi",
    address: "MG Road, Ernakulam, Kochi",
    location: { lat: 9.9723, lng: 76.2828 },
    rating: 4.8,
    services: [
      { name: "Men's Haircut", price: 250, duration: 30 },
      { name: "Beard Trim", price: 150, duration: 20 },
      { name: "Facial", price: 500, duration: 45 }
    ],
    images: ["https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop"]
  },
  {
    name: "Style Studio Kakkanad",
    city: "Kochi",
    address: "InfoPark Road, Kakkanad, Kochi",
    location: { lat: 10.0159, lng: 76.3419 },
    rating: 4.6,
    services: [
      { name: "Men's Haircut", price: 300, duration: 30 },
      { name: "Hair Dye", price: 600, duration: 60 }
    ],
    images: ["https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop"]
  },
  {
    name: "The Royal Barber",
    city: "Kochi",
    address: "Edappally, Kochi",
    location: { lat: 10.0261, lng: 76.3125 },
    rating: 4.9,
    services: [
      { name: "Premium Haircut", price: 400, duration: 40 },
      { name: "Beard Styling", price: 200, duration: 30 },
      { name: "Head Massage", price: 300, duration: 20 }
    ],
    images: ["https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop"]
  }
];

const runSeed = async () => {
  await connectDB();
  console.log('MongoDB connected for seeding');
  await Salon.deleteMany({}); // clear existing
  console.log('Existing salons cleared');
  await Salon.insertMany(mockSalons);
  console.log('Mock salons inserted successfully');
  process.exit(0);
};

runSeed();
