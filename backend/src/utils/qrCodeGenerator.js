const QRCode = require('qrcode');

/**
 * Generate QR code as data URL
 * @param {string} data - Data to encode in QR code
 * @returns {Promise<string>} QR code as data URL
 */
const generateQRCode = async (data) => {
    try {
        const options = {
            errorCorrectionLevel: 'M',
            type: 'image/png',
            quality: 0.92,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            },
            width: 200
        };

        const qrCodeDataUrl = await QRCode.toDataURL(data, options);
        return qrCodeDataUrl;
    } catch (error) {
        console.error('QR Code generation error:', error);
        throw new Error('Failed to generate QR code');
    }
};

/**
 * Generate QR code data string for medical record
 * @param {string} recordId - Medical record ID
 * @param {string} patientId - Patient ID
 * @returns {string} QR code data string
 */
const generateRecordQRData = (recordId, patientId) => {
    return `MEDIMITRA:${recordId}:${patientId}`;
};

module.exports = {
    generateQRCode,
    generateRecordQRData
};
