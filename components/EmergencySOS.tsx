'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import { authUtils } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, Phone, MapPin, AlertTriangle } from 'lucide-react';
import QRCodeDisplay from './QRCodeDisplay';

export default function EmergencySOS() {
  const { t } = useLanguage();
  const [isTriggered, setIsTriggered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const session = authUtils.getCurrentSession();
  const patient = session?.userType === 'patient' ? (session.user as any) : null;

  // Animate pulse when triggered
  useEffect(() => {
    if (!isTriggered) return;

    const interval = setInterval(() => {
      setPulseCount((prev) => (prev + 1) % 3);
    }, 500);

    return () => clearInterval(interval);
  }, [isTriggered]);

  const emergencyNumbers = [
    { title: t('ambulance'), number: '102', icon: AlertCircle },
    { title: t('police'), number: '100', icon: AlertTriangle },
    { title: t('hospitalHelpline'), number: '108', icon: Phone },
  ];

  const bloodInfo = {
    bloodGroup: patient?.bloodGroup || 'O+',
    nextDonation: '6 months',
  };

  return (
    <div className="min-h-screen bg-background py-6">
      <div className="max-w-md mx-auto px-4 space-y-6">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-destructive mb-2">
            {t('emergencySOS')}
          </h1>
          <p className="text-muted-foreground">
            {isTriggered ? 'Emergency mode activated' : 'Press and hold to activate emergency SOS'}
          </p>
        </div>

        {/* Main SOS Button */}
        <div className="flex justify-center">
          <button
            onClick={() => setIsTriggered(!isTriggered)}
            className={`
              relative w-40 h-40 rounded-full font-bold text-2xl
              transition-all duration-200 transform
              flex items-center justify-center
              ${
                isTriggered
                  ? 'bg-destructive text-destructive-foreground scale-110'
                  : 'bg-destructive hover:bg-opacity-90 text-destructive-foreground hover:scale-105'
              }
            `}
          >
            <span className="text-4xl">SOS</span>

            {/* Pulse animation */}
            {isTriggered && (
              <>
                <span
                  className={`
                    absolute inset-0 rounded-full border-4 border-destructive
                    ${pulseCount === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-150'}
                    transition-all duration-500
                  `}
                />
              </>
            )}
          </button>
        </div>

        {isTriggered && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Emergency Contacts */}
            <Card className="border border-destructive/30 bg-destructive/5 p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5 text-destructive" />
                {t('emergencyContacts')}
              </h2>

              <div className="space-y-3">
                {emergencyNumbers.map((item) => (
                  <div
                    key={item.number}
                    className="flex items-center justify-between bg-card border border-border rounded p-3"
                  >
                    <span className="text-foreground font-medium">{item.title}</span>
                    <a
                      href={`tel:${item.number}`}
                      className="text-primary font-bold text-lg hover:underline"
                    >
                      {item.number}
                    </a>
                  </div>
                ))}
              </div>
            </Card>

            {/* Patient Information */}
            <Card className="border border-border p-6 bg-card">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Patient Information
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="text-foreground font-medium">{patient?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('bloodGroup')}:</span>
                  <span className="text-foreground font-medium">{bloodInfo.bloodGroup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('patientId')}:</span>
                  <span className="text-foreground font-mono text-sm">{patient?.id}</span>
                </div>
              </div>

              {/* QR Code */}
              <div className="mt-4 p-3 bg-muted/50 rounded">
                <QRCodeDisplay patientId={patient?.id} patientName={patient?.name} />
              </div>
            </Card>

            {/* First Aid Tips */}
            <Card className="border border-border p-6 bg-card">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                {t('firstAidTips')}
              </h2>

              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">CPR Instructions:</h3>
                  <p className="text-xs">
                    Place patient on firm surface. Push hard and fast on chest at least 2 inches.
                    Maintain a rate of 100-120 compressions per minute.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-1">Choking Relief:</h3>
                  <p className="text-xs">
                    Stand behind the person. Place fist above navel. Perform quick, upward thrusts.
                    Repeat until object is dislodged.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-1">Severe Bleeding:</h3>
                  <p className="text-xs">
                    Apply direct pressure with clean cloth. Elevate the wound if possible. Keep
                    applying pressure for 10-15 minutes.
                  </p>
                </div>
              </div>
            </Card>

            {/* Deactivate Button */}
            <Button
              onClick={() => {
                setIsTriggered(false);
                setPulseCount(0);
              }}
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted"
            >
              Deactivate SOS
            </Button>
          </div>
        )}

        {!isTriggered && (
          <Card className="border border-border p-4 bg-muted/50">
            <p className="text-xs text-muted-foreground text-center">
              This is a demonstration emergency screen. In a real emergency, call your local
              emergency services immediately.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
