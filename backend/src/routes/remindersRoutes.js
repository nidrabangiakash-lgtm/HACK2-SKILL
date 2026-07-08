const express = require('express');
const router = express.Router();
const { authMiddleware, requirePatient } = require('../middleware/auth');
const remindersController = require('../controllers/remindersController');

// Get today's reminders
// GET /api/v1/reminders/today
router.get(
    '/today',
    authMiddleware,
    requirePatient,
    remindersController.getTodayReminders
);

// Create reminder
// POST /api/v1/reminders
router.post(
    '/',
    authMiddleware,
    requirePatient,
    remindersController.createReminder
);

// Mark reminder as taken
// PATCH /api/v1/reminders/:reminderId/taken
router.patch(
    '/:reminderId/taken',
    authMiddleware,
    requirePatient,
    remindersController.markReminderTaken
);

module.exports = router;
