'use client';

import React from "react"

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertCircle } from 'lucide-react';
import { 
  addMedicalRecord, 
  generateRecordId, 
  generatePatientId,
  Medicine
} from '@/lib/storage';

interface AddRecordFormProps {
  doctor: string;
  onSave: () => void;
  onCancel: () => void;
}

export default function AddRecordForm({ doctor, onSave, onCancel }: AddRecordFormProps) {
  const { t } = useLanguage();
  const [patientName, setPatientName] = useState('');
  const [patientMobile, setPatientMobile] = useState('');
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [complaint, setComplaint] = useState('');
  const [notes, setNotes] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [prescriptionImage, setPrescriptionImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [successMessage, setSuccessMessage] = useState('');

  const [newMedicine, setNewMedicine] = useState<Medicine>({
    name: '',
    dosage: '',
    frequency: 'once',
    duration: '',
    timing: [],
  });

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!patientName.trim()) newErrors.patientName = t('nameRequired');
    if (!patientMobile.trim()) newErrors.patientMobile = t('mobileRequired');
    else if (!/^\d{10}$/.test(patientMobile.trim())) newErrors.patientMobile = t('invalidMobile');
    if (!visitDate) newErrors.visitDate = 'Visit date is required';
    if (!age) newErrors.age = 'Age is required';
    if (!gender) newErrors.gender = 'Gender is required';
    if (medicines.length === 0) newErrors.medicines = 'Please add at least one medicine';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddMedicine = () => {
    if (!newMedicine.name.trim() || !newMedicine.dosage.trim() || newMedicine.timing.length === 0) {
      alert('Please fill all medicine details and select timing');
      return;
    }

    setMedicines([...medicines, { ...newMedicine }]);
    setNewMedicine({
      name: '',
      dosage: '',
      frequency: 'once',
      duration: '',
      timing: [],
    });
  };

  const handleRemoveMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const toggleTiming = (timing: 'morning' | 'afternoon' | 'evening' | 'night') => {
    setNewMedicine(prev => {
      const newTiming = prev.timing.includes(timing)
        ? prev.timing.filter(t => t !== timing)
        : [...prev.timing, timing];
      return { ...prev, timing: newTiming };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPrescriptionImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const record = {
      id: generateRecordId(),
      patientName: patientName.trim(),
      patientMobile: patientMobile.trim(),
      patientId: generatePatientId(),
      visitDate,
      age: parseInt(age),
      gender: gender as 'male' | 'female' | 'other',
      complaint: complaint.trim(),
      notes: notes.trim(),
      medicines,
      prescriptionImage: prescriptionImage || undefined,
      createdBy: doctor,
      createdAt: new Date().toISOString(),
    };

    addMedicalRecord(record);
    setSuccessMessage(t('recordSaved'));
    setTimeout(() => onSave(), 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 p-3 rounded-lg text-sm">
          {successMessage}
        </div>
      )}

      {/* Prescription Image Upload */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <Label className="text-sm font-semibold text-gray-700 block mb-2">
          {t('uploadPrescription')}
        </Label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#10B981] file:text-white hover:file:bg-[#059669]"
        />
        <p className="text-xs text-gray-500 mt-2">{t('prescriptionNote')}</p>
        {prescriptionImage && (
          <div className="mt-3 relative">
            <img 
              src={prescriptionImage || "/placeholder.svg"} 
              alt="Prescription preview" 
              className="w-full h-40 object-cover rounded-lg"
            />
          </div>
        )}
      </div>

      {/* Patient Information */}
      <div className="space-y-4 bg-white rounded-lg p-4 border border-gray-200">
        <h3 className="font-semibold text-gray-800">{t('patientInfo')}</h3>

        <div>
          <Label htmlFor="patientName" className="text-sm font-medium block mb-1">
            {t('patientName')}
          </Label>
          <Input
            id="patientName"
            type="text"
            value={patientName}
            onChange={(e) => {
              setPatientName(e.target.value);
              if (errors.patientName) setErrors({ ...errors, patientName: '' });
            }}
            className={errors.patientName ? 'border-red-500' : ''}
            placeholder={t('patientName')}
          />
          {errors.patientName && (
            <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.patientName}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="patientMobile" className="text-sm font-medium block mb-1">
            {t('patientMobile')}
          </Label>
          <Input
            id="patientMobile"
            type="tel"
            value={patientMobile}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, '');
              setPatientMobile(val.slice(0, 10));
              if (errors.patientMobile) setErrors({ ...errors, patientMobile: '' });
            }}
            maxLength={10}
            className={errors.patientMobile ? 'border-red-500' : ''}
            placeholder="10 digit"
          />
          {errors.patientMobile && (
            <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.patientMobile}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="visitDate" className="text-sm font-medium block mb-1">
            {t('visitDate')}
          </Label>
          <Input
            id="visitDate"
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className={errors.visitDate ? 'border-red-500' : ''}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="age" className="text-sm font-medium block mb-1">
              {t('age')}
            </Label>
            <Input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={errors.age ? 'border-red-500' : ''}
              placeholder="25"
            />
            {errors.age && (
              <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
                <AlertCircle className="w-3 h-3" /> {errors.age}
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="gender" className="text-sm font-medium block mb-1">
              {t('gender')}
            </Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger id="gender">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">{t('male')}</SelectItem>
                <SelectItem value="female">{t('female')}</SelectItem>
                <SelectItem value="other">{t('other')}</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && (
              <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
                <AlertCircle className="w-3 h-3" /> {errors.gender}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Medical Details */}
      <div className="space-y-4 bg-white rounded-lg p-4 border border-gray-200">
        <h3 className="font-semibold text-gray-800">Medical Details</h3>

        <div>
          <Label htmlFor="complaint" className="text-sm font-medium block mb-1">
            {t('chiefComplaint')}
          </Label>
          <Textarea
            id="complaint"
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            placeholder="Fever, cough, etc."
            className="min-h-20"
          />
        </div>

        <div>
          <Label htmlFor="notes" className="text-sm font-medium block mb-1">
            {t('doctorNotes')}
          </Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Prescribed antibiotics..."
            className="min-h-20"
          />
        </div>
      </div>

      {/* Medicines */}
      <div className="space-y-4 bg-white rounded-lg p-4 border border-gray-200">
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">{t('addMedicine')}</h3>

          <div className="space-y-3 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <Label className="text-xs font-medium block mb-1">{t('medicineName')}</Label>
              <Input
                type="text"
                value={newMedicine.name}
                onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                placeholder="Amoxicillin"
                className="text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-medium block mb-1">{t('dosage')}</Label>
              <Input
                type="text"
                value={newMedicine.dosage}
                onChange={(e) => setNewMedicine({ ...newMedicine, dosage: e.target.value })}
                placeholder="500mg"
                className="text-sm"
              />
            </div>

            <div>
              <Label className="text-xs font-medium block mb-1">{t('frequency')}</Label>
              <Select value={newMedicine.frequency} onValueChange={(value) => setNewMedicine({ ...newMedicine, frequency: value as any })}>
                <SelectTrigger className="text-sm h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">{t('once')}</SelectItem>
                  <SelectItem value="twice">{t('twice')}</SelectItem>
                  <SelectItem value="thrice">{t('thrice')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-medium block mb-2">{t('selectTime')}</Label>
              <div className="grid grid-cols-2 gap-2">
                {['morning', 'afternoon', 'evening', 'night'].map(timing => (
                  <div key={timing} className="flex items-center space-x-2">
                    <Checkbox
                      id={`timing-${timing}`}
                      checked={newMedicine.timing.includes(timing as any)}
                      onCheckedChange={() => toggleTiming(timing as any)}
                    />
                    <label htmlFor={`timing-${timing}`} className="text-xs capitalize cursor-pointer">
                      {t(timing)}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium block mb-1">{t('duration')}</Label>
              <Input
                type="text"
                value={newMedicine.duration}
                onChange={(e) => setNewMedicine({ ...newMedicine, duration: e.target.value })}
                placeholder="7 days"
                className="text-sm"
              />
            </div>

            <Button
              type="button"
              onClick={handleAddMedicine}
              className="w-full bg-[#10B981] hover:bg-[#059669] text-white text-sm h-8"
            >
              {t('addMedicine')}
            </Button>
          </div>

          {/* Added Medicines List */}
          {medicines.length > 0 && (
            <div className="space-y-2">
              {medicines.map((med, index) => (
                <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-gray-800">{med.name}</div>
                      <div className="text-xs text-gray-600">
                        {med.dosage} • {med.frequency} • {med.duration}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        {med.timing.join(', ')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveMedicine(index)}
                      className="text-red-600 hover:text-red-800 font-semibold text-xs"
                    >
                      {t('removeMedicine')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {errors.medicines && (
            <div className="flex items-center gap-1 text-red-600 text-xs mt-2">
              <AlertCircle className="w-3 h-3" /> {errors.medicines}
            </div>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <Button
          type="button"
          onClick={onCancel}
          variant="outline"
          className="flex-1 bg-transparent"
        >
          {t('cancel')}
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-[#10B981] hover:bg-[#059669] text-white"
        >
          {t('saveRecord')}
        </Button>
      </div>
    </form>
  );
}
