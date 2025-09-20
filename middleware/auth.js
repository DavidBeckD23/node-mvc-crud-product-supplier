const User = require('../models/User');

// Authentication middleware
const requireAuth = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Authentication required',
                error: 'UNAUTHORIZED'
            });
        }

        const user = await User.findById(req.session.userId);
        if (!user) {
            req.session.destroy();
            return res.status(401).json({
                message: 'User not found',
                error: 'USER_NOT_FOUND'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(500).json({
            message: 'Server error',
            error: 'INTERNAL_ERROR'
        });
    }
};

// Optional auth middleware (doesn't fail if no user)
const optionalAuth = async (req, res, next) => {
    try {
        if (req.session.userId) {
            const user = await User.findById(req.session.userId);
            if (user) {
                req.user = user;
            }
        }
        next();
    } catch (error) {
        console.error('Optional auth middleware error:', error);
        next(); // Continue even if there's an error
    }
};

module.exports = { requireAuth, optionalAuth };

