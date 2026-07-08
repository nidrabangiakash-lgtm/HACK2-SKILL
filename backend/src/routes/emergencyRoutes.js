const express = require('express');
const router = express.Router();
const { authMiddleware, requireHealthcare } = require('../middleware/auth');
const emergencyController = require('../controllers/emergencyController');

// Get emergency contacts (public)
// GET /api/v1/emergency/contacts
router.get('/contacts', emergencyController.getEmergencyContacts);

// Get blood bank information (public)
// GET /api/v1/emergency/bloodbank
router.get('/bloodbank', emergencyController.getBloodBanks);

// Add emergency contact (healthcare workers only)
// POST /api/v1/emergency/contacts
router.post(
    '/contacts',
    authMiddleware,
    requireHealthcare,
    emergencyController.addEmergencyContact
);

module.exports = router;
