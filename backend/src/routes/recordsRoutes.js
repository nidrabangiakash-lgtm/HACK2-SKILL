const express = require('express');
const router = express.Router();
const { authMiddleware, requireHealthcare } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { validateRecordCreation, validateRecordId, validatePagination } = require('../utils/validators');
const recordsController = require('../controllers/recordsController');

// Create medical record (healthcare workers only)
// POST /api/v1/records
router.post(
    '/',
    authMiddleware,
    requireHealthcare,
    upload.single('prescriptionImage'),
    validateRecordCreation,
    recordsController.createRecord
);

// Get all records (healthcare workers only)
// GET /api/v1/records
router.get(
    '/',
    authMiddleware,
    requireHealthcare,
    validatePagination,
    recordsController.getAllRecords
);

// Get patient's medical history (patients only)
// GET /api/v1/records/patient/history
router.get(
    '/patient/history',
    authMiddleware,
    recordsController.getPatientHistory
);

// Get single record by recordId
// GET /api/v1/records/:recordId
router.get(
    '/:recordId',
    authMiddleware,
    validateRecordId,
    recordsController.getRecord
);

// Delete medical record (healthcare workers only)
// DELETE /api/v1/records/:recordId
router.delete(
    '/:recordId',
    authMiddleware,
    requireHealthcare,
    validateRecordId,
    recordsController.deleteRecord
);

module.exports = router;
