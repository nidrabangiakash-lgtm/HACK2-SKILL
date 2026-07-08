// User Session Storage
export interface CurrentUser {
  name: string;
  mobile: string;
  userType: 'healthcare' | 'patient';
  language: 'en' | 'hi' | 'te';
}

// Medical Records Storage
export interface Medicine {
  name: string;
  dosage: string;
  frequency: 'once' | 'twice' | 'thrice';
  duration: string;
  timing: Array<'morning' | 'afternoon' | 'evening' | 'night'>;
}

export interface MedicalRecord {
  id: string;
  patientName: string;
  patientMobile: string;
  patientId: string;
  visitDate: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  complaint: string;
  notes: string;
  medicines: Medicine[];
  prescriptionImage?: string;
  createdBy: string;
  createdAt: string;
}

// Reminder State Storage
export interface ReminderState {
  [recordId: string]: {
    [medicineIndex: number]: {
      [timing: string]: boolean;
    };
  };
}

// Current User Functions
export function saveCurrentUser(user: CurrentUser) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

export function getCurrentUser(): CurrentUser | null {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

export function clearCurrentUser() {
  localStorage.removeItem('currentUser');
}

// Medical Records Functions
export function saveMedicalRecords(records: MedicalRecord[]) {
  localStorage.setItem('medicalRecords', JSON.stringify(records));
}

export function getMedicalRecords(): MedicalRecord[] {
  const records = localStorage.getItem('medicalRecords');
  return records ? JSON.parse(records) : [];
}

export function addMedicalRecord(record: MedicalRecord) {
  const records = getMedicalRecords();
  records.push(record);
  saveMedicalRecords(records);
  return record;
}

export function getMedicalRecordById(id: string): MedicalRecord | null {
  const records = getMedicalRecords();
  return records.find(r => r.id === id) || null;
}

export function getPatientRecords(patientMobile: string): MedicalRecord[] {
  const records = getMedicalRecords();
  return records.filter(r => r.patientMobile === patientMobile);
}

export function deleteMedicalRecord(id: string) {
  const records = getMedicalRecords();
  const filtered = records.filter(r => r.id !== id);
  saveMedicalRecords(filtered);
}

// Reminder State Functions
export function saveReminderState(state: ReminderState) {
  localStorage.setItem('reminderState', JSON.stringify(state));
}

export function getReminderState(): ReminderState {
  const state = localStorage.getItem('reminderState');
  return state ? JSON.parse(state) : {};
}

export function markMedicineTaken(recordId: string, medicineIndex: number, timing: string) {
  const state = getReminderState();
  if (!state[recordId]) {
    state[recordId] = {};
  }
  if (!state[recordId][medicineIndex]) {
    state[recordId][medicineIndex] = {};
  }
  state[recordId][medicineIndex][timing] = true;
  saveReminderState(state);
}

export function markMedicinePending(recordId: string, medicineIndex: number, timing: string) {
  const state = getReminderState();
  if (state[recordId] && state[recordId][medicineIndex]) {
    state[recordId][medicineIndex][timing] = false;
  }
  saveReminderState(state);
}

export function isMedicineTaken(recordId: string, medicineIndex: number, timing: string): boolean {
  const state = getReminderState();
  return state[recordId]?.[medicineIndex]?.[timing] ?? false;
}

// Generate unique ID
export function generateRecordId(): string {
  return `MED${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
}

// Generate patient ID
export function generatePatientId(): string {
  return `PID${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
}
