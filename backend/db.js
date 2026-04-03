const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  try {
    const defaultUri = 'mongodb://127.0.0.1:27017/haircut_booking';
    
    // Try connecting to local mongo
    try {
      await mongoose.connect(defaultUri, { serverSelectionTimeoutMS: 2000 });
      console.log('MongoDB connected successfully (Local Instance)');
      return;
    } catch (localErr) {
      console.log('Local MongoDB not running. Handled locally.');
    }

    // Fallback to Memory Server for easy development
    mongoServer = await MongoMemoryServer.create();
    const memoryUri = mongoServer.getUri();
    await mongoose.connect(memoryUri);
    console.log(`MongoDB Memory Server connected! Data will reset on restart.`);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = { connectDB };
