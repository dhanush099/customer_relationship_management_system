// app/controllers/auth.controller.js
const User = require('../models/User.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// --- Registration Logic ---
exports.register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        // 1. Hash the password
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        // 2. Create the user
        const newUser = new User({
            username,
            password_hash,
            role: role || 'user'
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully.' });
    } catch (error) {
        if (error.code === 11000) { // MongoDB duplicate key error
            return res.status(400).json({ message: 'Username already exists.' });
        }
        res.status(500).json({ message: 'Error registering user.', error: error.message });
    }
};

// --- Login Logic ---
exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        // 1. Find the user
        const user = await User.findOne({ username });
        console.log('1. User found:', !!user); // Should be 'true'
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        // 2. Compare passwords
        console.log('2. Comparing passwords...');
        const isMatch = await bcrypt.compare(password, user.password_hash);
        console.log('3. Password match status:', isMatch); // <-- The key line
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        console.log('4. Login successful! Generating token.');
        

        // 3. Generate JWT
        // Payload includes non-sensitive info for quick access
        const payload = { 
            id: user._id, 
            username: user.username,
            role: user.role
        };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (error) {
        res.status(500).json({ message: 'Server error during login.' });
    }
};