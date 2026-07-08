'use client';

import { useLanguage } from '@/lib/language-context';
import { MedicalRecord, getMedicalRecords } from '@/lib/storage';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface VisitTimelineProps {
  patientMobile?: string;
}

export default function VisitTimeline({ patientMobile }: VisitTimelineProps) {
  const { t } = useLanguage();
  const allRecords = getMedicalRecords();

  // Filter records for this patient if mobile is provided, otherwise show all
  const records = patientMobile
    ? allRecords.filter((r) => r.patientMobile === patientMobile)
    : allRecords;

  // Sort by date (newest first)
  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
  );

  const getRecordIcon = (record: MedicalRecord) => {
    if (record.prescriptionImage) return '📝';
    if (record.medicines && record.medicines.length > 0) return '💊';
    if (record.doctorNotes) return '🩺';
    return '📋';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (sortedRecords.length === 0) {
    return (
      <Card className="border border-border bg-card p-6 text-center">
        <p className="text-muted-foreground">{t('noHistoryMessage')}</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground mb-4">{t('visitTimeline')}</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary" />

        {/* Timeline items */}
        <div className="space-y-4">
          {sortedRecords.map((record, index) => (
            <div key={record.id} className="relative pl-16">
              {/* Timeline dot */}
              <div className="absolute left-0 top-2 w-8 h-8 bg-card border-2 border-primary rounded-full flex items-center justify-center">
                <span className="text-lg">{getRecordIcon(record)}</span>
              </div>

              {/* Timeline card */}
              <Card className="border border-border bg-card p-4 hover:border-primary transition-colors">
                {/* Date */}
                <div className="text-xs text-muted-foreground mb-2 font-medium">
                  {formatDate(record.visitDate)}
                </div>

                {/* Chief Complaint */}
                {record.chiefComplaint && (
                  <p className="text-sm font-semibold text-foreground mb-2">
                    {record.chiefComplaint}
                  </p>
                )}

                {/* Record Details */}
                <div className="space-y-2 text-sm">
                  {record.patientName && (
                    <div className="text-muted-foreground">
                      <span className="font-medium">Patient:</span> {record.patientName}
                    </div>
                  )}

                  {record.age && (
                    <div className="text-muted-foreground">
                      <span className="font-medium">Age:</span> {record.age}
                    </div>
                  )}
                </div>

                {/* Medicines Count */}
                {record.medicines && record.medicines.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-chart-3 text-chart-3">
                      {record.medicines.length} Medicines
                    </Badge>
                  </div>
                )}

                {/* Prescription */}
                {record.prescriptionImage && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-primary text-primary">
                      Prescription
                    </Badge>
                  </div>
                )}

                {/* Doctor Notes Preview */}
                {record.doctorNotes && (
                  <div className="mt-3 p-2 bg-muted rounded text-xs text-muted-foreground line-clamp-2">
                    {record.doctorNotes}
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
