'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { Users, Eye, EyeOff } from 'lucide-react';
import MedicineReminders from './MedicineReminders';
import PatientHistory from './PatientHistory';

interface CaregiverModeProps {
  patientName: string;
  patientMobile: string;
}

export default function CaregiverMode({ patientName, patientMobile }: CaregiverModeProps) {
  const { t } = useLanguage();
  const [isActive, setIsActive] = useState(false);
  const [view, setView] = useState<'reminders' | 'history'>('reminders');

  if (!isActive) {
    return (
      <Card className="border border-border bg-card p-6">
        <div className="text-center space-y-4">
          <Users className="w-12 h-12 text-primary mx-auto" />
          <h3 className="text-lg font-semibold text-foreground">{t('caregiverMode')}</h3>
          <p className="text-sm text-muted-foreground">
            {t('caregiverAccess')}
          </p>
          <Button
            onClick={() => setIsActive(true)}
            className="w-full bg-primary hover:bg-secondary text-primary-foreground"
          >
            Enable Caregiver Access
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card className="border border-border bg-card p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Caregiver Mode
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Viewing records for: {patientName}
            </p>
          </div>
          <Button
            onClick={() => setIsActive(false)}
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-muted"
          >
            Exit
          </Button>
        </div>

        {/* Notice */}
        <div className="p-3 bg-muted/50 rounded text-xs text-muted-foreground border border-border">
          <p className="font-semibold mb-1">View-Only Access</p>
          <p>You can view reminders and medical history. Editing is not allowed.</p>
        </div>
      </Card>

      {/* View Selector */}
      <div className="flex gap-2 bg-muted p-1 rounded w-fit">
        <button
          onClick={() => setView('reminders')}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            view === 'reminders'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Medicine Reminders
        </button>
        <button
          onClick={() => setView('history')}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            view === 'history'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Medical History
        </button>
      </div>

      {/* Content */}
      {view === 'reminders' && (
        <MedicineReminders readOnly={true} />
      )}

      {view === 'history' && (
        <PatientHistory />
      )}
    </div>
  );
}
