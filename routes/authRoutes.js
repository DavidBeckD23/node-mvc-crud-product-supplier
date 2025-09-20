const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { requireAuth, optionalAuth } = require('../middleware/auth');

// test route
router.get('/test', (req, res) => {
    res.send('Auth route works!');
});

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required',
                error: 'MISSING_FIELDS'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters',
                error: 'INVALID_PASSWORD'
            });
        }

        // Check if user already exists
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({
                message: 'Email already in use',
                error: 'EMAIL_EXISTS'
            });
        }

        // Create new user
        const user = new User({ name, email, password });
        await user.save();

        // Set session
        req.session.userId = user._id;

        res.status(201).json({
            message: 'User created successfully',
            user: user.toJSON()
        });
    } catch (err) {
        console.error('Registration error:', err);

        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({
                message: 'Validation error',
                error: 'VALIDATION_ERROR',
                details: errors
            });
        }

        res.status(500).json({
            message: 'Server error',
            error: 'INTERNAL_ERROR'
        });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required',
                error: 'MISSING_FIELDS'
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: 'Invalid credentials',
                error: 'INVALID_CREDENTIALS'
            });
        }

        // Check password
        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            return res.status(401).json({
                message: 'Invalid credentials',
                error: 'INVALID_CREDENTIALS'
            });
        }

        // Set session
        req.session.userId = user._id;

        res.json({
            message: 'Login successful',
            user: user.toJSON()
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({
            message: 'Server error',
            error: 'INTERNAL_ERROR'
        });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).json({
                message: 'Could not log out',
                error: 'LOGOUT_ERROR'
            });
        }
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out successfully' });
    });
});

// Get current user
router.get('/me', requireAuth, (req, res) => {
    res.json({
        message: 'User authenticated',
        user: req.user.toJSON()
    });
});

// Check authentication status
router.get('/status', optionalAuth, (req, res) => {
    res.json({
        authenticated: !!req.user,
        user: req.user ? req.user.toJSON() : null
    });
});

// Get all users (for demo purposes)
router.get('/users', requireAuth, async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json({
            message: 'Users retrieved successfully',
            users: users
        });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({
            message: 'Server error',
            error: 'INTERNAL_ERROR'
        });
    }
});

module.exports = router;
