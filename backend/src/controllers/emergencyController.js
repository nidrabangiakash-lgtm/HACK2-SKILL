const { v4: uuidv4 } = require('uuid');
const { dbHelpers } = require('../config/database');

/**
 * Get emergency contacts (ambulance, police, hospital)
 * @route GET /api/v1/emergency/contacts
 * @access Public
 */
exports.getEmergencyContacts = async (req, res, next) => {
    try {
        const contacts = dbHelpers.all(`
      SELECT id, type, name, phone_number, location 
      FROM emergency_contacts 
      WHERE type IN ('ambulance', 'police', 'hospital') AND is_active = 1
    `);

        // Group by type
        const grouped = {
            ambulance: contacts.filter(c => c.type === 'ambulance'),
            police: contacts.filter(c => c.type === 'police'),
            hospital: contacts.filter(c => c.type === 'hospital')
        };

        res.json({
            success: true,
            data: {
                contacts,
                grouped
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get blood bank information
 * @route GET /api/v1/emergency/bloodbank
 * @access Public
 */
exports.getBloodBanks = async (req, res, next) => {
    try {
        const { bloodGroup, location, availability } = req.query;

        let sql = 'SELECT * FROM emergency_contacts WHERE type = ? AND is_active = 1';
        const params = ['bloodbank'];

        if (bloodGroup) {
            sql += ' AND blood_group = ?';
            params.push(bloodGroup);
        }

        if (location) {
            sql += ' AND location LIKE ?';
            params.push(`%${location}%`);
        }

        if (availability) {
            sql += ' AND availability = ?';
            params.push(availability);
        }

        const bloodBanks = dbHelpers.all(sql, params);

        res.json({
            success: true,
            data: { bloodBanks }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Add emergency contact
 * @route POST /api/v1/emergency/contacts
 * @access Private (Healthcare workers)
 */
exports.addEmergencyContact = async (req, res, next) => {
    try {
        const { type, name, phoneNumber, location, bloodGroup, availability } = req.body;

        const id = uuidv4();
        const now = new Date().toISOString();

        dbHelpers.run(`
      INSERT INTO emergency_contacts (id, type, name, phone_number, location, blood_group, availability, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [id, type, name, phoneNumber, location || null, bloodGroup || null, availability || null, now]);

        const contact = dbHelpers.get('SELECT * FROM emergency_contacts WHERE id = ?', [id]);

        res.status(201).json({
            success: true,
            message: 'Emergency contact added',
            data: { contact }
        });
    } catch (error) {
        next(error);
    }
};
