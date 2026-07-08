'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { getPatientRecords } from '@/lib/storage';
import { authUtils } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import PatientHeader from './PatientHeader';
import PatientHistory from './PatientHistory';
import MedicineReminders from './MedicineReminders';
import Emergency from './Emergency';

type View = 'dashboard' | 'history' | 'reminders' | 'emergency';

interface PatientDashboardProps {
  onLogout: () => void;
}

export default function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const { t } = useLanguage();
  const [view, setView] = useState<View>('dashboard');
  const session = authUtils.getCurrentSession();
  const user = session?.userType === 'patient' ? (session.user as any) : null;
  const patientRecords = user ? getPatientRecords(user.mobileNumber) : [];
  const patient = user; // Declare the patient variable

  return (
    <div className="min-h-screen bg-background">
      <PatientHeader onLogout={onLogout} />

      <div className="max-w-md mx-auto px-4 py-6 pb-20">
        {view === 'dashboard' && (
          <div>
            {/* Welcome Message */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                {t('helloPatient')} {patient?.name}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Your health in your hands
              </p>
            </div>

            {/* Patient ID Display */}
            {patient && (
              <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg p-4 mb-8">
                <div className="text-xs opacity-80 mb-1">{t('patientId')}</div>
                <div className="text-lg font-bold">{patient.id}</div>
              </div>
            )}

            {/* Quick Cards */}
            <div className="space-y-3">
              <button
                onClick={() => setView('history')}
                className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold py-4 rounded-lg transition duration-200 text-left pl-4 flex items-center justify-between pr-4"
              >
                <div>
                  <div className="text-lg">📖</div>
                  <div className="text-sm font-semibold">{t('myMedicalHistory')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>

              <button
                onClick={() => setView('reminders')}
                className="w-full bg-[#3B82F6] hover:bg-[#1D4ED8] text-white font-semibold py-4 rounded-lg transition duration-200 text-left pl-4 flex items-center justify-between pr-4"
              >
                <div>
                  <div className="text-lg">💊</div>
                  <div className="text-sm font-semibold">{t('medicineReminders')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>

              <button
                onClick={() => setView('emergency')}
                className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white font-semibold py-4 rounded-lg transition duration-200 text-left pl-4 flex items-center justify-between pr-4"
              >
                <div>
                  <div className="text-lg">🆘</div>
                  <div className="text-sm font-semibold">{t('emergencyInfo')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>
            </div>

            {/* Records Summary */}
            {patientRecords.length > 0 && (
              <div className="mt-8 bg-white rounded-lg p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Recent Activity</h3>
                <div className="text-sm text-gray-600">
                  <div>Total medical visits: <span className="font-bold text-gray-800">{patientRecords.length}</span></div>
                  <div className="mt-2">
                    Latest visit: <span className="font-bold text-gray-800">
                      {new Date(patientRecords[patientRecords.length - 1].visitDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'history' && (
          <PatientHistory user={user} onBack={() => setView('dashboard')} />
        )}

        {view === 'reminders' && (
          <MedicineReminders user={user} onBack={() => setView('dashboard')} />
        )}

        {view === 'emergency' && (
          <div>
            <Button
              onClick={() => setView('dashboard')}
              variant="outline"
              className="mb-4 w-full"
            >
              ← {t('backButton')}
            </Button>
            <Emergency />
          </div>
        )}
      </div>
    </div>
  );
}
