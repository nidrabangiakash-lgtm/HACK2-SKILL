'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/language-context';
import { CurrentUser, getPatientRecords, isMedicineTaken, markMedicineTaken, markMedicinePending } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from 'lucide-react';

interface MedicineRemindersProps {
  user: CurrentUser;
  onBack: () => void;
}

interface ReminderItem {
  recordId: string;
  medicineIndex: number;
  medicine: any;
  doctorName: string;
  timing: string;
}

export default function MedicineReminders({ user, onBack }: MedicineRemindersProps) {
  const { t } = useLanguage();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [readingReminder, setReadingReminder] = useState<ReminderItem | null>(null);
  
  const records = getPatientRecords(user.mobile);

  const reminders = useMemo(() => {
    const grouped: { [key: string]: ReminderItem[] } = {
      morning: [],
      afternoon: [],
      evening: [],
      night: [],
    };

    records.forEach(record => {
      // Check if this record's date matches the selected date or is for future dates
      const recordDate = new Date(record.visitDate);
      const selectedDateObj = new Date(selectedDate);
      
      if (recordDate <= selectedDateObj) {
        record.medicines.forEach((medicine, medicineIndex) => {
          medicine.timing.forEach((timing: any) => {
            grouped[timing].push({
              recordId: record.id,
              medicineIndex,
              medicine,
              doctorName: record.createdBy,
              timing,
            });
          });
        });
      }
    });

    return grouped;
  }, [records, selectedDate]);

  const handleReadReminder = (reminder: ReminderItem) => {
    setReadingReminder(reminder);
  };

  const toggleMedicineTaken = (recordId: string, medicineIndex: number, timing: string, currently: boolean) => {
    if (currently) {
      markMedicinePending(recordId, medicineIndex, timing);
    } else {
      markMedicineTaken(recordId, medicineIndex, timing);
    }
  };

  const totalReminders = Object.values(reminders).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <div className="space-y-4">
      <Button
        onClick={onBack}
        variant="outline"
        className="w-full bg-transparent"
      >
        ← {t('backButton')}
      </Button>

      {/* Date Selector */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <label htmlFor="reminderDate" className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4" />
          {t('today')}
        </label>
        <input
          id="reminderDate"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
        />
      </div>

      {/* Summary */}
      {totalReminders > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
          <div className="text-gray-700">
            Total medicines today: <span className="font-bold text-[#3B82F6]">{totalReminders}</span>
          </div>
        </div>
      )}

      {/* Reminders by Timing */}
      {['morning', 'afternoon', 'evening', 'night'].map(timing => {
        const timingReminders = reminders[timing];
        if (timingReminders.length === 0) return null;

        const timingLabels: { [key: string]: { label: string; emoji: string; icon: string } } = {
          morning: { label: t('morningMedicines'), emoji: '🌅', icon: 'sunrise' },
          afternoon: { label: t('afternoonMedicines'), emoji: '☀️', icon: 'sun' },
          evening: { label: t('eveningMedicines'), emoji: '🌆', icon: 'sunset' },
          night: { label: t('nightMedicines'), emoji: '🌙', icon: 'moon' },
        };

        return (
          <div key={timing} className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-3">
              {timingLabels[timing].emoji} {timingLabels[timing].label}
            </h3>
            <div className="space-y-3">
              {timingReminders.map((reminder, index) => {
                const isTaken = isMedicineTaken(reminder.recordId, reminder.medicineIndex, reminder.timing);
                return (
                  <div key={index} className={`flex items-start gap-3 p-3 rounded-lg border ${
                    isTaken 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-blue-50 border-blue-200'
                  }`}>
                    <Checkbox
                      checked={isTaken}
                      onCheckedChange={() => 
                        toggleMedicineTaken(
                          reminder.recordId, 
                          reminder.medicineIndex, 
                          reminder.timing,
                          isTaken
                        )
                      }
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className={`font-semibold ${isTaken ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {reminder.medicine.name}
                      </div>
                      <div className="text-xs text-gray-600">
                        {reminder.medicine.dosage}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Prescribed by: {reminder.doctorName}
                      </div>
                    </div>
                    <button
                      onClick={() => handleReadReminder(reminder)}
                      className="px-2 py-1 text-xs bg-[#3B82F6] hover:bg-[#1D4ED8] text-white rounded transition whitespace-nowrap"
                    >
                      🔊 {t('readReminder')}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {totalReminders === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-4xl mb-2">💊</div>
          <p className="text-gray-600">{t('noReminders')}</p>
        </div>
      )}

      {/* Read Reminder Modal */}
      {readingReminder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔊 {t('readReminder')}</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 text-center">
              <div className="text-sm text-gray-700">
                <p className="font-semibold mb-2">Take {readingReminder.medicine.name}</p>
                <p className="mb-2">{readingReminder.medicine.dosage}</p>
                <p className="text-xs text-gray-600">
                  Frequency: {readingReminder.medicine.frequency}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-4">
              Simulated reminder - In a real app, this would use text-to-speech to read the reminder aloud.
            </p>
            <Button
              onClick={() => setReadingReminder(null)}
              className="w-full bg-[#3B82F6] hover:bg-[#1D4ED8] text-white"
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
