const { body, param, query, validationResult } = require('express-validator');

/**
 * Handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            error: 'Validation failed',
            details: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next();
};

/**
 * User registration validation
 */
const validateUserRegistration = [
    body('name')
        .optional()
        .trim()
        .notEmpty().withMessage('Name is required if provided')
        .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('mobile')
        .trim()
        .notEmpty().withMessage('Mobile number is required')
        .matches(/^[0-9]{10}$/).withMessage('Mobile must be a 10-digit number'),
    body('userType')
        .trim()
        .notEmpty().withMessage('User type is required')
        .isIn(['patient', 'healthcare']).withMessage('User type must be patient or healthcare'),
    body('language')
        .optional()
        .isIn(['en', 'hi', 'te']).withMessage('Language must be en, hi, or te'),
    handleValidationErrors
];

/**
 * User login validation
 */
const validateUserLogin = [
    body('mobile')
        .trim()
        .notEmpty().withMessage('Mobile number is required')
        .matches(/^[0-9]{10}$/).withMessage('Mobile must be a 10-digit number'),
    body('password')
        .notEmpty().withMessage('Password is required'),
    handleValidationErrors
];

/**
 * Medical record creation validation
 */
const validateRecordCreation = [
    body('patientMobile')
        .trim()
        .notEmpty().withMessage('Patient mobile is required')
        .matches(/^[0-9]{10}$/).withMessage('Mobile must be a 10-digit number'),
    body('visitDate')
        .notEmpty().withMessage('Visit date is required')
        .isISO8601().withMessage('Visit date must be a valid date'),
    body('chiefComplaint')
        .trim()
        .notEmpty().withMessage('Chief complaint is required')
        .isLength({ min: 3 }).withMessage('Chief complaint must be at least 3 characters'),
    body('age')
        .optional()
        .isInt({ min: 0, max: 150 }).withMessage('Age must be a valid number'),
    body('gender')
        .optional()
        .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be Male, Female, or Other'),
    handleValidationErrors
];

/**
 * Language update validation
 */
const validateLanguageUpdate = [
    body('language')
        .trim()
        .notEmpty().withMessage('Language is required')
        .isIn(['en', 'hi', 'te']).withMessage('Language must be en, hi, or te'),
    handleValidationErrors
];

/**
 * Record ID param validation
 */
const validateRecordId = [
    param('recordId')
        .trim()
        .notEmpty().withMessage('Record ID is required'),
    handleValidationErrors
];

/**
 * Pagination query validation
 */
const validatePagination = [
    query('page')
        .optional()
        .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    handleValidationErrors
];

module.exports = {
    handleValidationErrors,
    validateUserRegistration,
    validateUserLogin,
    validateRecordCreation,
    validateLanguageUpdate,
    validateRecordId,
    validatePagination
};
