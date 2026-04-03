import dotenv from "dotenv";
dotenv.config(); // MUST be first

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoutes from "./routes/users.js";
import bookingRoutes from "./routes/bookings.js";
import salonRoutes from "./routes/salons.js";

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Security headers
app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    next();
});

// ✅ Logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// ✅ Routes (AFTER middleware)
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/salons", salonRoutes);

// ✅ Test route
app.get("/", (req, res) => {
    res.send("API Running 🚀");
});

// ✅ MongoDB connection
import { MongoMemoryServer } from "mongodb-memory-server";

const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI;

        // ✅ If no Mongo URI → use Memory DB
        if (!mongoUri) {
            const mongoServer = await MongoMemoryServer.create();
            mongoUri = mongoServer.getUri();
            console.log("Using MongoDB Memory Server");
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("DB Error:", err);
        process.exit(1);
    }
};

connectDB();

// ✅ Global error handler
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ message: "Server Error" });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
