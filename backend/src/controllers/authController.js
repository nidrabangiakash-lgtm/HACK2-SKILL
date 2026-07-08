const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const { dbHelpers } = require('../config/database');
const { generateToken } = require('../utils/jwt');

/**
 * Register user
 * @route POST /api/v1/auth/register
 * @access Public
 */
exports.register = async (req, res, next) => {
    try {
        console.log("📝 Register request received:", req.body.mobile);
        const { name, mobile, password, userType, language } = req.body;

        // Check if user exists
        const existingUser = dbHelpers.get('SELECT * FROM users WHERE mobile = ?', [mobile]);

        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'User with this mobile number already exists'
            });
        }

        // Create new user
        const id = uuidv4();
        const patientId = userType === 'patient' ? `PID${Date.now()}${Math.floor(Math.random() * 1000)}` : null;
        const hashedPassword = await bcrypt.hash(password, 10);
        const now = new Date().toISOString();

        dbHelpers.run(`
        INSERT INTO users (id, name, mobile, password, user_type, language, patient_id, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [id, name, mobile, hashedPassword, userType, language || 'en', patientId, now, now]);

        const user = dbHelpers.get('SELECT * FROM users WHERE id = ?', [id]);

        // Generate JWT token
        const token = generateToken(user.id, user.user_type);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    mobile: user.mobile,
                    userType: user.user_type,
                    patientId: user.patient_id,
                    language: user.language
                },
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Login user
 * @route POST /api/v1/auth/login
 * @access Public
 */
exports.login = async (req, res, next) => {
    try {
        console.log("🔑 Login request received:", req.body.mobile);
        const { mobile, password } = req.body;

        // Check if user exists
        const user = dbHelpers.get('SELECT * FROM users WHERE mobile = ?', [mobile]);

        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials (User not found)'
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials (Password mismatch)'
            });
        }

        // Generate JWT token
        const token = generateToken(user.id, user.user_type);

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    mobile: user.mobile,
                    userType: user.user_type,
                    patientId: user.patient_id,
                    language: user.language
                },
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get current user
 * @route GET /api/v1/auth/me
 * @access Private
 */
exports.getMe = async (req, res, next) => {
    try {
        const user = dbHelpers.get(
            'SELECT id, name, mobile, user_type, patient_id, language, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.json({
            success: true,
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    mobile: user.mobile,
                    userType: user.user_type,
                    patientId: user.patient_id,
                    language: user.language,
                    createdAt: user.created_at
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update user language preference
 * @route PATCH /api/v1/auth/language
 * @access Private
 */
exports.updateLanguage = async (req, res, next) => {
    try {
        const { language } = req.body;

        dbHelpers.run('UPDATE users SET language = ?, updated_at = ? WHERE id = ?',
            [language, new Date().toISOString(), req.user.id]);

        const user = dbHelpers.get(
            'SELECT id, name, mobile, user_type, patient_id, language FROM users WHERE id = ?',
            [req.user.id]
        );

        res.json({
            success: true,
            message: 'Language updated successfully',
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    mobile: user.mobile,
                    userType: user.user_type,
                    patientId: user.patient_id,
                    language: user.language
                }
            }
        });
    } catch (error) {
        next(error);
    }
};
