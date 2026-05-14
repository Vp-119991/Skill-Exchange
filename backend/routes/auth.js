import express from 'express';
import User from '../models/user.js';

const router = express.Router();

// SIGNUP
router.post('/signup', async (req, res) => {
    try {
        console.log("Signup body:", req.body); // 🔥 DEBUG

        const exists = await User.findOne({ email: req.body.email });

        if (exists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const user = new User(req.body);
        await user.save();

        res.json({ message: "Signup success" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

// LOGIN
router.post('/login', async (req, res) => {

    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password.trim();

    const user = await User.findOne({ email, password });

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    // 🔥 IMPORTANT: FULL DATA SEND KAR
    res.json({
        name: user.name,
        email: user.email,
        phone: user.phone
    });
});



export default router;
