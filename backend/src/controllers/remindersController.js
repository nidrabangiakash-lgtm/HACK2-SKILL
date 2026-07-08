const { v4: uuidv4 } = require('uuid');
const { dbHelpers } = require('../config/database');

/**
 * Get today's reminders for a patient
 * @route GET /api/v1/reminders/today
 * @access Private (Patients only)
 */
exports.getTodayReminders = async (req, res, next) => {
    try {
        const { date } = req.query;

        // Use provided date or today
        const targetDate = date ? new Date(date) : new Date();
        targetDate.setHours(0, 0, 0, 0);
        const targetDateStr = targetDate.toISOString().split('T')[0];

        // Get patient's active medical records with medicines
        const records = dbHelpers.all(`
      SELECT mr.record_id, m.* 
      FROM medical_records mr
      JOIN medicines m ON m.record_id = mr.id
      WHERE mr.patient_id = ? AND mr.is_active = 1
    `, [req.user.id]);

        // Build reminders from active medicines
        const reminders = {
            morning: [],
            afternoon: [],
            evening: [],
            night: []
        };

        for (const record of records) {
            const startDate = new Date(record.start_date);
            startDate.setHours(0, 0, 0, 0);

            // Parse duration to calculate end date
            const durationDays = parseDuration(record.duration);
            const endDate = new Date(startDate);
            endDate.setDate(endDate.getDate() + durationDays);

            // Check if medicine is still active
            if (targetDate >= startDate && targetDate <= endDate) {
                const timingArray = JSON.parse(record.timing || '[]');

                for (const timing of timingArray) {
                    if (reminders[timing]) {
                        reminders[timing].push({
                            recordId: record.record_id,
                            medicineName: record.name,
                            dosage: record.dosage,
                            frequency: record.frequency,
                            timing,
                            status: 'pending'
                        });
                    }
                }
            }
        }

        res.json({
            success: true,
            data: {
                date: targetDateStr,
                reminders
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Mark reminder as taken
 * @route PATCH /api/v1/reminders/:reminderId/taken
 * @access Private (Patients only)
 */
exports.markReminderTaken = async (req, res, next) => {
    try {
        const { reminderId } = req.params;
        const { takenAt } = req.body;

        const result = dbHelpers.run(`
      UPDATE reminders 
      SET status = 'taken', taken_at = ? 
      WHERE id = ? AND patient_id = ?
    `, [takenAt || new Date().toISOString(), reminderId, req.user.id]);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                error: 'Reminder not found'
            });
        }

        const reminder = dbHelpers.get('SELECT * FROM reminders WHERE id = ?', [reminderId]);

        res.json({
            success: true,
            message: 'Reminder marked as taken',
            data: { reminder }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Create reminder for a medicine
 * @route POST /api/v1/reminders
 * @access Private (Patients only)
 */
exports.createReminder = async (req, res, next) => {
    try {
        const { recordId, medicineName, dosage, timing, scheduledFor } = req.body;

        // Find the medical record
        const record = dbHelpers.get(`
      SELECT * FROM medical_records 
      WHERE record_id = ? AND patient_id = ?
    `, [recordId, req.user.id]);

        if (!record) {
            return res.status(404).json({
                success: false,
                error: 'Medical record not found'
            });
        }

        const id = uuidv4();
        const now = new Date().toISOString();

        dbHelpers.run(`
      INSERT INTO reminders (id, patient_id, record_id, medicine_name, medicine_dosage, timing, scheduled_for, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [id, req.user.id, record.id, medicineName, dosage, timing, scheduledFor, now]);

        const reminder = dbHelpers.get('SELECT * FROM reminders WHERE id = ?', [id]);

        res.status(201).json({
            success: true,
            message: 'Reminder created',
            data: { reminder }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Parse duration string to days
 */
function parseDuration(duration) {
    if (!duration) return 7;
    const lower = duration.toLowerCase();
    const num = parseInt(lower.match(/\d+/)?.[0] || '7');
    if (lower.includes('week')) return num * 7;
    if (lower.includes('month')) return num * 30;
    return num;
}
