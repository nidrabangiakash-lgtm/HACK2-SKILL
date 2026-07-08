'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { CurrentUser, getPatientRecords } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface PatientHistoryProps {
  user: CurrentUser;
  onBack: () => void;
}

export default function PatientHistory({ user, onBack }: PatientHistoryProps) {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const records = getPatientRecords(user.mobile);
  const sortedRecords = [...records].sort((a, b) => 
    new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
  );

  return (
    <div>
      <Button
        onClick={onBack}
        variant="outline"
        className="mb-4 w-full bg-transparent"
      >
        ← {t('backButton')}
      </Button>

      <div className="space-y-2">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          {t('timeline')}
        </h2>

        {sortedRecords.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <div className="text-4xl mb-2">📚</div>
            <p className="text-gray-600">{t('noHistoryMessage')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Timeline Line */}
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-[#10B981] to-[#3B82F6]"></div>

              {/* Timeline Items */}
              <div className="space-y-3">
                {sortedRecords.map((record, index) => (
                  <div key={record.id} className="relative pl-16">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 w-9 h-9 bg-white border-4 border-[#10B981] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#10B981] rounded-full"></div>
                    </div>

                    {/* Card */}
                    <button
                      onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
                      className="w-full text-left bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-gray-800">
                            {new Date(record.visitDate).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            Chief Complaint: {record.complaint}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            Age: {record.age} • {record.gender}
                          </div>
                        </div>
                        {expandedId === record.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </div>

                      {/* Expanded Content */}
                      {expandedId === record.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                          <div>
                            <div className="text-xs font-semibold text-gray-700 mb-1">
                              Visit Details:
                            </div>
                            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                              {record.notes}
                            </div>
                          </div>

                          {record.medicines.length > 0 && (
                            <div>
                              <div className="text-xs font-semibold text-gray-700 mb-2">
                                Medicines Prescribed:
                              </div>
                              <div className="space-y-2">
                                {record.medicines.map((med, idx) => (
                                  <div key={idx} className="bg-green-50 p-2 rounded text-xs border border-green-200">
                                    <div className="font-semibold text-gray-800">{med.name}</div>
                                    <div className="text-gray-700">
                                      {med.dosage} • {med.frequency} • {med.duration}
                                    </div>
                                    <div className="text-gray-600 text-xs">
                                      Timing: {med.timing.join(', ')}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="text-xs text-gray-500 pt-2 border-t border-gray-200">
                            Doctor: {record.createdBy}
                          </div>
                        </div>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
