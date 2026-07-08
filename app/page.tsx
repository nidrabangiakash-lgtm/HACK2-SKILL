'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import { authUtils, AuthSession } from '@/lib/auth';
import DoctorLoginScreen from '@/components/DoctorLoginScreen';
import PatientAuthScreen from '@/components/PatientAuthScreen';
import HealthcareDashboard from '@/components/HealthcareDashboard';
import PatientDashboard from '@/components/PatientDashboard';
import PublicBloodBank from '@/components/PublicBloodBank';
import BloodStockManager from '@/components/BloodStockManager';

type Screen = 'auth-choice' | 'doctor-login' | 'patient-auth' | 'doctor-dashboard' | 'patient-dashboard' | 'public-blood-bank' | 'blood-stock-manager';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('auth-choice');
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { setLanguage } = useLanguage();

  useEffect(() => {
    // Check if user is already logged in
    const currentSession = authUtils.getCurrentSession();
    if (currentSession) {
      setSession(currentSession);
      if (currentSession.userType === 'doctor') {
        setScreen('doctor-dashboard');
      } else {
        setScreen('patient-dashboard');
      }
    }
    setIsLoading(false);
  }, []);

  const handleDoctorLoginSuccess = () => {
    const currentSession = authUtils.getCurrentSession();
    if (currentSession) {
      setSession(currentSession);
      setScreen('doctor-dashboard');
    }
  };

  const handlePatientAuthSuccess = () => {
    const currentSession = authUtils.getCurrentSession();
    if (currentSession) {
      setSession(currentSession);
      setScreen('patient-dashboard');
    }
  };

  const handleLogout = () => {
    authUtils.logout();
    setSession(null);
    setScreen('auth-choice');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Auth Choice Screen
  if (screen === 'auth-choice') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 pb-24">
        <div className="w-full max-w-md">
          {/* Branding Section */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl">❤️</span>
            </div>
            <h1 className="text-5xl font-bold text-primary mb-2">MEDIMITRA</h1>
            <p className="text-lg font-semibold text-accent mb-2">YOUR HEALTH, OUR CARE</p>
            <p className="text-muted-foreground text-sm">Digital Health Records for Rural Healthcare</p>
          </div>

          {/* Main Action Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => setScreen('doctor-login')}
              className="w-full bg-primary hover:bg-secondary text-primary-foreground font-bold py-4 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              👨‍⚕️ Doctor Login
            </button>
            <button
              onClick={() => setScreen('patient-auth')}
              className="w-full bg-accent hover:opacity-90 text-accent-foreground font-bold py-4 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              👤 Patient Access
            </button>
          </div>

          {/* Public Blood Bank Access */}
          <button
            onClick={() => setScreen('public-blood-bank')}
            className="w-full bg-card hover:bg-opacity-80 text-foreground border-2 border-destructive font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-md"
          >
            🩸 Blood Bank (Public Access)
          </button>

          {/* Staff Access */}
          <div className="mt-6 text-center">
            <details className="inline-block">
              <summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                Staff Access →
              </summary>
              <button
                onClick={() => setScreen('blood-stock-manager')}
                className="block w-full mt-2 text-xs bg-muted hover:bg-opacity-80 text-foreground px-3 py-2 rounded-lg transition-colors"
              >
                Update Blood Stock
              </button>
            </details>
          </div>
        </div>
      </div>
    );
  }

  // Doctor Login Screen
  if (screen === 'doctor-login') {
    return (
      <DoctorLoginScreen
        onLoginSuccess={handleDoctorLoginSuccess}
        onSwitchToPatient={() => setScreen('patient-auth')}
      />
    );
  }

  // Patient Auth Screen
  if (screen === 'patient-auth') {
    return (
      <PatientAuthScreen
        onAuthSuccess={handlePatientAuthSuccess}
        onSwitchToDoctor={() => setScreen('doctor-login')}
      />
    );
  }

  // Doctor Dashboard
  if (screen === 'doctor-dashboard' && session?.userType === 'doctor') {
    return <HealthcareDashboard onLogout={handleLogout} />;
  }

  // Patient Dashboard
  if (screen === 'patient-dashboard' && session?.userType === 'patient') {
    return <PatientDashboard onLogout={handleLogout} />;
  }

  // Public Blood Bank
  if (screen === 'public-blood-bank') {
    return (
      <PublicBloodBank onClose={() => setScreen('auth-choice')} />
    );
  }

  // Blood Stock Manager
  if (screen === 'blood-stock-manager') {
    return (
      <BloodStockManager onClose={() => setScreen('auth-choice')} />
    );
  }

  return null;
}
