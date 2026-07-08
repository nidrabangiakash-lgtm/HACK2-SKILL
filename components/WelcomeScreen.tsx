'use client';

import React from "react"

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { CurrentUser } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { AlertCircle } from 'lucide-react';

interface WelcomeScreenProps {
  onSubmit: (user: CurrentUser) => void;
}

export default function WelcomeScreen({ onSubmit }: WelcomeScreenProps) {
  const { t, language, setLanguage } = useLanguage();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [userType, setUserType] = useState<'healthcare' | 'patient'>('patient');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = t('nameRequired');
    } else if (name.trim().length < 2) {
      newErrors.name = t('nameMinLength');
    }

    if (!mobile.trim()) {
      newErrors.mobile = t('mobileRequired');
    } else if (!/^\d{10}$/.test(mobile.trim())) {
      newErrors.mobile = t('invalidMobile');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const user: CurrentUser = {
      name: name.trim(),
      mobile: mobile.trim(),
      userType,
      language: language as 'en' | 'hi' | 'te',
    };

    onSubmit(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#10B981] mb-2">{t('appName')}</h1>
          <p className="text-gray-600 text-sm">{t('tagline')}</p>
        </div>

        {/* Language Selector */}
        <div className="mb-6">
          <Label htmlFor="language" className="text-sm font-medium text-gray-700 block mb-2">
            {t('selectLanguage')}
          </Label>
          <Select value={language} onValueChange={(value) => setLanguage(value as any)}>
            <SelectTrigger id="language" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="hi">हिंदी</SelectItem>
              <SelectItem value="te">తెలుగు</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-700 block mb-2">
              {t('enterName')}
            </Label>
            <Input
              id="name"
              type="text"
              placeholder={t('enterName')}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && (
              <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {errors.name}
              </div>
            )}
          </div>

          {/* Mobile */}
          <div>
            <Label htmlFor="mobile" className="text-sm font-medium text-gray-700 block mb-2">
              {t('enterMobile')}
            </Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="10 digit number"
              value={mobile}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setMobile(val.slice(0, 10));
                if (errors.mobile) setErrors({ ...errors, mobile: '' });
              }}
              maxLength={10}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] ${
                errors.mobile ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.mobile && (
              <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {errors.mobile}
              </div>
            )}
          </div>

          {/* User Type */}
          <div>
            <Label className="text-sm font-medium text-gray-700 block mb-3">
              {t('selectUserType')}
            </Label>
            <RadioGroup value={userType} onValueChange={(value) => setUserType(value as any)}>
              <div className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg mb-2 hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="healthcare" id="healthcare" />
                <Label htmlFor="healthcare" className="cursor-pointer flex-1 m-0">
                  <div className="font-medium text-gray-800">{t('healthcareWorker')}</div>
                  <div className="text-xs text-gray-500">Doctor, nurse, or health worker</div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="patient" id="patient" />
                <Label htmlFor="patient" className="cursor-pointer flex-1 m-0">
                  <div className="font-medium text-gray-800">{t('patient')}</div>
                  <div className="text-xs text-gray-500">View your medical records</div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            {t('continue')}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-600">
            {userType === 'healthcare' 
              ? 'Healthcare worker access - secure patient records'
              : 'Patient access - view your medical history'}
          </p>
        </div>
      </div>
    </div>
  );
}
