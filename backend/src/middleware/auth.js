const jwt = require('jsonwebtoken');
const { dbHelpers } = require('../config/database');

/**
 * Authentication middleware - verifies JWT token
 */
const authMiddleware = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.header('Authorization');

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required. Please provide a valid token.'
            });
        }

        const token = authHeader.replace('Bearer ', '');

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user in SQLite
        const user = dbHelpers.get('SELECT * FROM users WHERE id = ?', [decoded.userId]);

        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'User not found. Invalid token.'
            });
        }

        // Attach user and token to request
        req.user = {
            id: user.id,
            name: user.name,
            mobile: user.mobile,
            userType: user.user_type,
            patientId: user.patient_id,
            language: user.language
        };
        req.token = token;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                error: 'Token has expired. Please login again.'
            });
        }

        res.status(401).json({
            success: false,
            error: 'Invalid token'
        });
    }
};

/**
 * Role-based middleware - requires healthcare worker access
 */
const requireHealthcare = (req, res, next) => {
    if (req.user.userType !== 'healthcare') {
        return res.status(403).json({
            success: false,
            error: 'Access denied. Healthcare worker privileges required.'
        });
    }
    next();
};

/**
 * Role-based middleware - requires patient access
 */
const requirePatient = (req, res, next) => {
    if (req.user.userType !== 'patient') {
        return res.status(403).json({
            success: false,
            error: 'Access denied. Patient access required.'
        });
    }
    next();
};

module.exports = {
    authMiddleware,
    requireHealthcare,
    requirePatient
};
