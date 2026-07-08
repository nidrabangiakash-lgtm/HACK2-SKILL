'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getMedicalRecords } from '@/lib/storage';
import RecordDetails from './RecordDetails';
import { Search } from 'lucide-react';

interface RecordsListProps {
  onBack: () => void;
}

export default function RecordsList({ onBack }: RecordsListProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const records = getMedicalRecords();

  const filteredRecords = records.filter(r =>
    r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.patientMobile.includes(searchTerm) ||
    r.patientId.includes(searchTerm.toUpperCase())
  );

  if (selectedRecordId) {
    return (
      <RecordDetails
        recordId={selectedRecordId}
        onBack={() => setSelectedRecordId(null)}
      />
    );
  }

  return (
    <div>
      <Button
        onClick={onBack}
        variant="outline"
        className="mb-4 w-full bg-transparent"
      >
        ← {t('backButton')}
      </Button>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder={t('searchRecords')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {filteredRecords.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <div className="text-4xl mb-2">📋</div>
            <p className="text-gray-600">{t('noRecords')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRecords.map(record => (
              <button
                key={record.id}
                onClick={() => setSelectedRecordId(record.id)}
                className="w-full text-left bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">
                      {record.patientName}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      ID: {record.patientId}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(record.visitDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-[#10B981] font-semibold">
                    →
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
