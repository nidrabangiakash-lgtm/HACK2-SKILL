'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { consentUtils } from '@/lib/consent';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ConsentModalProps {
  isOpen: boolean;
  patientId: string;
  recordId: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConsentModal({
  isOpen,
  patientId,
  recordId,
  onConfirm,
  onCancel,
}: ConsentModalProps) {
  const { t } = useLanguage();
  const [agreed, setAgreed] = useState(false);

  const handleConfirm = () => {
    if (agreed) {
      // Record the consent
      consentUtils.addConsentRecord(patientId, recordId);
      setAgreed(false);
      onConfirm();
    }
  };

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="bg-card border border-border">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-foreground">
            {t('readConsent')}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            {t('consentRequired')}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="my-4 p-4 bg-muted rounded border border-border text-sm text-foreground max-h-48 overflow-y-auto">
          <p className="mb-3">
            I hereby consent to the storage and management of my medical records in digital
            format through the MEDIMITRA system. I understand that:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>My data is stored securely on this device only</li>
            <li>My information is never shared with third parties</li>
            <li>I can access my records at any time</li>
            <li>Healthcare workers can view my records to provide better care</li>
            <li>All data is handled ethically and responsibly</li>
          </ul>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <Checkbox
            id="consent-agree"
            checked={agreed}
            onCheckedChange={(checked) => setAgreed(checked as boolean)}
            className="border-border"
          />
          <label
            htmlFor="consent-agree"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            {t('consentRequired')}
          </label>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            className="border-border text-foreground hover:bg-muted"
          >
            {t('cancel')}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={!agreed}
            className="bg-primary hover:bg-secondary text-primary-foreground disabled:opacity-50"
          >
            {t('continue')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
