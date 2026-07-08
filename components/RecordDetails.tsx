'use client';

import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';
import { getMedicalRecordById } from '@/lib/storage';

interface RecordDetailsProps {
  recordId: string;
  onBack: () => void;
}

export default function RecordDetails({ recordId, onBack }: RecordDetailsProps) {
  const { t } = useLanguage();
  const record = getMedicalRecordById(recordId);

  if (!record) {
    return (
      <div>
        <Button onClick={onBack} variant="outline" className="mb-4 w-full bg-transparent">
          ← {t('backButton')}
        </Button>
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-600">Record not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button onClick={onBack} variant="outline" className="w-full bg-transparent">
        ← {t('backButton')}
      </Button>

      {/* Patient Info */}
      <div className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-lg p-4">
        <h2 className="text-lg font-bold mb-3">{t('patientInfo')}</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Name:</span>
            <span className="font-semibold">{record.patientName}</span>
          </div>
          <div className="flex justify-between">
            <span>Age:</span>
            <span className="font-semibold">{record.age}</span>
          </div>
          <div className="flex justify-between">
            <span>{t('gender')}:</span>
            <span className="font-semibold capitalize">{record.gender}</span>
          </div>
          <div className="flex justify-between">
            <span>{t('patientId')}:</span>
            <span className="font-semibold">{record.patientId}</span>
          </div>
          <div className="flex justify-between">
            <span>Mobile:</span>
            <span className="font-semibold">{record.patientMobile}</span>
          </div>
        </div>
      </div>

      {/* Visit Details */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-3">{t('visitDetails')}</h3>
        <div className="space-y-3 text-sm">
          <div>
            <div className="text-gray-600 font-medium mb-1">Visit Date:</div>
            <div>{new Date(record.visitDate).toLocaleDateString()}</div>
          </div>
          <div>
            <div className="text-gray-600 font-medium mb-1">{t('chiefComplaint')}:</div>
            <div>{record.complaint}</div>
          </div>
          <div>
            <div className="text-gray-600 font-medium mb-1">{t('doctorNotes')}:</div>
            <div>{record.notes}</div>
          </div>
          <div className="text-xs text-gray-500 pt-2 border-t border-gray-200">
            By: {record.createdBy} on {new Date(record.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Medicines */}
      {record.medicines.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">{t('medicinesList')}</h3>
          <div className="space-y-3">
            {record.medicines.map((medicine, index) => (
              <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="font-semibold text-gray-800">{medicine.name}</div>
                <div className="text-sm text-gray-700 mt-1">
                  <div>Dosage: {medicine.dosage}</div>
                  <div>Frequency: {medicine.frequency}</div>
                  <div>Duration: {medicine.duration}</div>
                  <div>Timing: {medicine.timing.join(', ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Prescription Image */}
      {record.prescriptionImage && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">{t('uploadPrescription')}</h3>
          <img
            src={record.prescriptionImage || "/placeholder.svg"}
            alt="Prescription"
            className="w-full h-auto rounded-lg"
          />
        </div>
      )}

      {/* QR Code (Simulated) */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <h3 className="font-semibold text-gray-800 mb-3">Patient QR Code</h3>
        <div className="inline-block bg-gray-100 p-4 rounded-lg border-4 border-dashed border-gray-300">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center rounded text-gray-400 text-xs text-center">
            QR Code
            <br />
            {record.patientId}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">Placeholder - Simulated QR Code</p>
      </div>
    </div>
  );
}
