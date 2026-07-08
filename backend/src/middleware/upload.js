const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure Multer storage - LOCAL ONLY
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        // Generate unique filename
        const uniqueId = uuidv4();
        const ext = path.extname(file.originalname);
        cb(null, `prescription-${uniqueId}${ext}`);
    }
});

// File filter - only allow images and PDFs
const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'application/pdf'
    ];

    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPEG, PNG images and PDF files are allowed'), false);
    }
};

// Multer upload configuration - LOCAL STORAGE ONLY
const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter
});

/**
 * Get file URL for serving locally
 * @param {string} filename - The filename stored in uploads
 * @returns {string} Local URL path
 */
const getLocalFileUrl = (filename) => {
    if (!filename) return null;
    return `/uploads/${filename}`;
};

/**
 * Delete local file
 * @param {string} filepath - Path to file
 */
const deleteLocalFile = (filepath) => {
    try {
        if (filepath && fs.existsSync(filepath)) {
            fs.unlinkSync(filepath);
        }
    } catch (error) {
        console.error('Error deleting file:', error.message);
    }
};

/**
 * Mock OCR extraction (placeholder for prototype)
 * In a real implementation, this would use a local OCR library
 * @param {string} imagePath - Path to the prescription image
 * @returns {string} Extracted text (mock)
 */
const mockOCRExtraction = (imagePath) => {
    // This is a placeholder for demonstration
    // Real OCR would use libraries like Tesseract.js (local)
    return `[Prescription text extraction placeholder]
  Image stored at: ${imagePath}
  Note: OCR feature simulated for prototype.
  In production, use local OCR library like Tesseract.js`;
};

module.exports = {
    upload,
    getLocalFileUrl,
    deleteLocalFile,
    mockOCRExtraction
};
