const jwt = require('jsonwebtoken');

/**
 * Generate JWT token
 * @param {string} userId - User's MongoDB ObjectId
 * @param {string} userType - User type (patient/healthcare)
 * @returns {string} JWT token
 */
const generateToken = (userId, userType) => {
    return jwt.sign(
        {
            userId,
            userType
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE || '7d'
        }
    );
};

/**
 * Verify JWT token
 * @param {string} token - JWT token to verify
 * @returns {object} Decoded token payload
 */
const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = {
    generateToken,
    verifyToken
};
