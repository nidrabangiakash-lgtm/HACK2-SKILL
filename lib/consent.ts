// Consent log utilities for healthcare records

export interface ConsentRecord {
  id: string;
  patientId: string;
  recordId: string;
  consentDate: string;
  consentText: string;
  agreed: boolean;
}

const STORAGE_KEY = 'medimitra_consent_log';

export const consentUtils = {
  // Add a consent record
  addConsentRecord: (patientId: string, recordId: string, consentText: string = ''): ConsentRecord => {
    const records = consentUtils.getAllConsents();
    
    const newConsent: ConsentRecord = {
      id: `consent_${Date.now()}`,
      patientId,
      recordId,
      consentDate: new Date().toISOString(),
      consentText: consentText || 'I consent to this medical record being stored digitally',
      agreed: true,
    };

    records.push(newConsent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return newConsent;
  },

  // Get all consent records
  getAllConsents: (): ConsentRecord[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  // Get consent records for a patient
  getPatientConsents: (patientId: string): ConsentRecord[] => {
    return consentUtils.getAllConsents().filter(c => c.patientId === patientId);
  },

  // Get consent record for specific record
  getRecordConsent: (recordId: string): ConsentRecord | undefined => {
    return consentUtils.getAllConsents().find(c => c.recordId === recordId);
  },

  // Check if consent exists for a record
  hasConsent: (recordId: string): boolean => {
    const consent = consentUtils.getRecordConsent(recordId);
    return consent ? consent.agreed : false;
  },
};
