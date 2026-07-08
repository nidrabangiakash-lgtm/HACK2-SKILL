// Simple frontend-only authentication (hackathon prototype)

export interface Doctor {
  id: string;
  username: string;
  password: string;
  name: string;
}

export interface Patient {
  id: string;
  mobileNumber: string;
  password: string;
  name: string;
}

export interface AuthSession {
  userType: 'doctor' | 'patient';
  user: Doctor | Patient;
  sessionId: string;
  timestamp: number;
}

// Demo doctor credentials (hardcoded for hackathon)
const DEMO_DOCTOR: Doctor = {
  id: 'doc-001',
  username: 'akash@gmail.com',
  password: '123456789',
  name: 'Dr. Akash Kumar',
};

const STORAGE_KEYS = {
  SESSION: 'medimitra_session',
  PATIENTS: 'medimitra_patients',
};

export const authUtils = {
  // Doctor login
  loginDoctor: (username: string, password: string): AuthSession | null => {
    if (username === DEMO_DOCTOR.username && password === DEMO_DOCTOR.password) {
      const session: AuthSession = {
        userType: 'doctor',
        user: DEMO_DOCTOR,
        sessionId: `doctor_${Date.now()}`,
        timestamp: Date.now(),
      };
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      return session;
    }
    return null;
  },

  // Patient registration
  registerPatient: (name: string, mobileNumber: string, password: string): Patient | null => {
    const patients = authUtils.getAllPatients();
    
    // Check if patient already exists
    if (patients.some(p => p.mobileNumber === mobileNumber)) {
      return null;
    }

    const newPatient: Patient = {
      id: `pat_${Date.now()}`,
      mobileNumber,
      password,
      name,
    };

    patients.push(newPatient);
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
    return newPatient;
  },

  // Patient login
  loginPatient: (mobileNumber: string, password: string): AuthSession | null => {
    const patients = authUtils.getAllPatients();
    const patient = patients.find(p => p.mobileNumber === mobileNumber && p.password === password);
    
    if (patient) {
      const session: AuthSession = {
        userType: 'patient',
        user: patient,
        sessionId: `patient_${Date.now()}`,
        timestamp: Date.now(),
      };
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      return session;
    }
    return null;
  },

  // Get all registered patients
  getAllPatients: (): Patient[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PATIENTS);
    return stored ? JSON.parse(stored) : [];
  },

  // Get current session
  getCurrentSession: (): AuthSession | null => {
    const stored = localStorage.getItem(STORAGE_KEYS.SESSION);
    return stored ? JSON.parse(stored) : null;
  },

  // Logout
  logout: (): void => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return authUtils.getCurrentSession() !== null;
  },
};
