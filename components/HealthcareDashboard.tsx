'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { getMedicalRecords } from '@/lib/storage';
import { authUtils } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import DoctorHeader from './DoctorHeader';
import AddRecordForm from './AddRecordForm';
import RecordsList from './RecordsList';
import Emergency from './Emergency';

type View = 'dashboard' | 'add-record' | 'records-list' | 'emergency';

interface HealthcareDashboardProps {
  onLogout: () => void;
}

export default function HealthcareDashboard({ onLogout }: HealthcareDashboardProps) {
  const { t } = useLanguage();
  const [view, setView] = useState<View>('dashboard');
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const session = authUtils.getCurrentSession();
  const doctor = session?.userType === 'doctor' ? (session.user as any) : null;
  const records = getMedicalRecords();
  const todayRecords = records.filter(r => {
    const recordDate = new Date(r.createdAt).toDateString();
    const today = new Date().toDateString();
    return recordDate === today;
  });
  const user = session?.user; // Declare the user variable

  return (
    <div className="min-h-screen bg-background">
      <DoctorHeader onLogout={onLogout} />
      
      <div className="max-w-md mx-auto px-4 py-6 pb-20">
        {view === 'dashboard' && (
          <div>
            {/* Welcome Message */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                {t('helloDoctor')} {doctor?.name}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Welcome back to your dashboard
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-card rounded-2xl p-5 border border-border shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-muted-foreground text-xs font-bold mb-2 uppercase tracking-wide">
                  {t('totalRecords')}
                </div>
                <div className="text-4xl font-bold text-chart-3">
                  {records.length}
                </div>
              </div>
              <div className="bg-card rounded-2xl p-5 border border-border shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-muted-foreground text-xs font-bold mb-2 uppercase tracking-wide">
                  {t('todayEntries')}
                </div>
                <div className="text-4xl font-bold text-chart-1">
                  {todayRecords.length}
                </div>
              </div>
            </div>

            {/* Action Cards */}
            <div className="space-y-4">
              <button
                onClick={() => setView('add-record')}
                className="w-full bg-gradient-to-r from-chart-3 to-green-600 hover:shadow-lg text-white font-bold py-4 px-5 rounded-2xl transition-all duration-200 text-left flex items-center justify-between shadow-md hover:scale-105 transform"
              >
                <div>
                  <div className="text-2xl mb-1">📝</div>
                  <div className="text-sm font-semibold">{t('addNewRecord')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>
              
              <button
                onClick={() => setView('records-list')}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-primary-foreground font-bold py-4 px-5 rounded-2xl transition-all duration-200 text-left flex items-center justify-between shadow-md hover:scale-105 transform"
              >
                <div>
                  <div className="text-2xl mb-1">📋</div>
                  <div className="text-sm font-semibold">{t('viewAllRecords')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>
              
              <button
                onClick={() => setView('emergency')}
                className="w-full bg-destructive hover:shadow-lg text-destructive-foreground font-bold py-4 px-5 rounded-2xl transition-all duration-200 text-left flex items-center justify-between shadow-md hover:scale-105 transform"
              >
                <div>
                  <div className="text-2xl mb-1">🆘</div>
                  <div className="text-sm font-semibold">{t('emergencyInfo')}</div>
                </div>
                <span className="text-2xl">→</span>
              </button>
            </div>
          </div>
        )}

        {view === 'add-record' && (
          <AddRecordForm 
            doctor={user?.name}
            onSave={() => {
              setView('records-list');
            }}
            onCancel={() => setView('dashboard')}
          />
        )}

        {view === 'records-list' && (
          <RecordsList onBack={() => setView('dashboard')} />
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
