const { v4: uuidv4 } = require('uuid');
const { dbHelpers } = require('../config/database');
const { getLocalFileUrl, mockOCRExtraction } = require('../middleware/upload');
const { generateQRCode, generateRecordQRData } = require('../utils/qrCodeGenerator');

/**
 * Create medical record
 * @route POST /api/v1/records
 * @access Private (Healthcare workers only)
 */
exports.createRecord = async (req, res, next) => {
    try {
        const {
            patientMobile,
            patientName,
            visitDate,
            age,
            gender,
            chiefComplaint,
            doctorNotes,
            medicines
        } = req.body;

        // Find or create patient
        let patient = dbHelpers.get('SELECT * FROM users WHERE mobile = ?', [patientMobile]);

        if (!patient) {
            const patientId = uuidv4();
            const patientPid = `PID${Date.now()}${Math.floor(Math.random() * 1000)}`;
            const now = new Date().toISOString();

            dbHelpers.run(`
        INSERT INTO users (id, name, mobile, user_type, patient_id, created_at, updated_at)
        VALUES (?, ?, ?, 'patient', ?, ?, ?)
      `, [patientId, patientName || 'Unknown Patient', patientMobile, patientPid, now, now]);

            patient = dbHelpers.get('SELECT * FROM users WHERE id = ?', [patientId]);
        }

        // Handle local file upload
        let prescriptionImagePath = null;
        let extractedText = null;
        if (req.file) {
            prescriptionImagePath = req.file.filename;
            extractedText = mockOCRExtraction(req.file.path);
        }

        // Create record
        const recordId = `MED${Date.now()}${Math.floor(Math.random() * 10000)}`;
        const id = uuidv4();
        const now = new Date().toISOString();

        // Generate QR code
        const qrData = generateRecordQRData(recordId, patient.patient_id);
        const qrCode = await generateQRCode(qrData);

        dbHelpers.run(`
      INSERT INTO medical_records 
      (id, record_id, patient_id, patient_name, patient_mobile, patient_age, patient_gender, 
       visit_date, chief_complaint, doctor_notes, prescription_image_path, extracted_text,
       created_by, created_by_name, qr_code, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
            id, recordId, patient.id, patient.name, patientMobile, age || null, gender || null,
            visitDate, chiefComplaint, doctorNotes || null, prescriptionImagePath, extractedText,
            req.user.id, req.user.name, qrCode, now, now
        ]);

        // Parse and insert medicines
        let medicinesArray = [];
        if (medicines) {
            medicinesArray = typeof medicines === 'string' ? JSON.parse(medicines) : medicines;

            for (const med of medicinesArray) {
                dbHelpers.run(`
          INSERT INTO medicines (id, record_id, name, dosage, frequency, duration, timing, start_date)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [
                    uuidv4(), id, med.name, med.dosage, med.frequency, med.duration,
                    JSON.stringify(med.timing || []), med.startDate || now
                ]);
            }
        }

        // Fetch created record
        const record = dbHelpers.get('SELECT * FROM medical_records WHERE id = ?', [id]);
        const meds = dbHelpers.all('SELECT * FROM medicines WHERE record_id = ?', [id]);

        res.status(201).json({
            success: true,
            message: 'Medical record created successfully',
            data: {
                record: {
                    ...record,
                    prescriptionImageUrl: getLocalFileUrl(record.prescription_image_path),
                    medicines: meds.map(m => ({ ...m, timing: JSON.parse(m.timing || '[]') }))
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all records (for healthcare workers)
 * @route GET /api/v1/records
 * @access Private (Healthcare workers only)
 */
exports.getAllRecords = async (req, res, next) => {
    try {
        const { search, page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        let records;
        let total;

        if (search) {
            const searchParam = `%${search}%`;
            records = dbHelpers.all(`
        SELECT * FROM medical_records 
        WHERE is_active = 1 AND (patient_name LIKE ? OR patient_mobile LIKE ? OR record_id LIKE ?)
        ORDER BY created_at DESC LIMIT ? OFFSET ?
      `, [searchParam, searchParam, searchParam, parseInt(limit), offset]);

            const countResult = dbHelpers.get(`
        SELECT COUNT(*) as total FROM medical_records 
        WHERE is_active = 1 AND (patient_name LIKE ? OR patient_mobile LIKE ? OR record_id LIKE ?)
      `, [searchParam, searchParam, searchParam]);
            total = countResult.total;
        } else {
            records = dbHelpers.all(`
        SELECT * FROM medical_records WHERE is_active = 1 ORDER BY created_at DESC LIMIT ? OFFSET ?
      `, [parseInt(limit), offset]);

            const countResult = dbHelpers.get('SELECT COUNT(*) as total FROM medical_records WHERE is_active = 1');
            total = countResult.total;
        }

        // Get medicines for each record
        const recordsWithMeds = records.map(record => {
            const meds = dbHelpers.all('SELECT * FROM medicines WHERE record_id = ?', [record.id]);
            return {
                ...record,
                prescriptionImageUrl: getLocalFileUrl(record.prescription_image_path),
                medicines: meds.map(m => ({ ...m, timing: JSON.parse(m.timing || '[]') }))
            };
        });

        res.json({
            success: true,
            data: {
                records: recordsWithMeds,
                pagination: {
                    total,
                    page: parseInt(page),
                    pages: Math.ceil(total / limit),
                    limit: parseInt(limit)
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get single record by recordId
 * @route GET /api/v1/records/:recordId
 * @access Private
 */
exports.getRecord = async (req, res, next) => {
    try {
        const { recordId } = req.params;

        const record = dbHelpers.get('SELECT * FROM medical_records WHERE record_id = ?', [recordId]);

        if (!record) {
            return res.status(404).json({
                success: false,
                error: 'Medical record not found'
            });
        }

        const medicines = dbHelpers.all('SELECT * FROM medicines WHERE record_id = ?', [record.id]);
        const patient = dbHelpers.get('SELECT id, name, mobile, patient_id FROM users WHERE id = ?', [record.patient_id]);

        res.json({
            success: true,
            data: {
                record: {
                    ...record,
                    prescriptionImageUrl: getLocalFileUrl(record.prescription_image_path),
                    medicines: medicines.map(m => ({ ...m, timing: JSON.parse(m.timing || '[]') })),
                    patient
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get patient's medical history
 * @route GET /api/v1/records/patient/history
 * @access Private (Patients only)
 */
exports.getPatientHistory = async (req, res, next) => {
    try {
        const records = dbHelpers.all(`
      SELECT * FROM medical_records 
      WHERE patient_id = ? AND is_active = 1 
      ORDER BY visit_date DESC
    `, [req.user.id]);

        const recordsWithMeds = records.map(record => {
            const meds = dbHelpers.all('SELECT * FROM medicines WHERE record_id = ?', [record.id]);
            return {
                ...record,
                prescriptionImageUrl: getLocalFileUrl(record.prescription_image_path),
                medicines: meds.map(m => ({ ...m, timing: JSON.parse(m.timing || '[]') }))
            };
        });

        res.json({
            success: true,
            data: { records: recordsWithMeds }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete medical record (soft delete)
 * @route DELETE /api/v1/records/:recordId
 * @access Private (Healthcare workers only)
 */
exports.deleteRecord = async (req, res, next) => {
    try {
        const { recordId } = req.params;

        const result = dbHelpers.run(
            'UPDATE medical_records SET is_active = 0, updated_at = ? WHERE record_id = ?',
            [new Date().toISOString(), recordId]
        );

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                error: 'Medical record not found'
            });
        }

        res.json({
            success: true,
            message: 'Medical record deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
