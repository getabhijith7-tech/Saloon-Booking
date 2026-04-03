import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Register user (send OTP)
router.post("/register", async (req, res) => {
    try {
        const { name, phone } = req.body;

        let user = await User.findOne({ phone });

        if (!user) {
            user = new User({ name, phone });
        }

        const otp = Math.floor(1000 + Math.random() * 9000);
        user.otp = otp;

        await user.save();

        res.json({ message: "OTP sent", otp }); // dev only
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Verify OTP
router.post("/verify", async (req, res) => {
    try {
        const { phone, otp } = req.body;

        const user = await User.findOne({ phone });

        if (!user || user.otp != otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        user.isVerified = true;
        await user.save();

        res.json({ message: "User verified" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
