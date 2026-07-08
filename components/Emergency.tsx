'use client';

import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';
import { Phone, AlertTriangle } from 'lucide-react';

export default function Emergency() {
  const { t } = useLanguage();

  const emergencyContacts = [
    { name: t('ambulance'), number: '108', icon: '🚑' },
    { name: t('police'), number: '100', icon: '🚔' },
    { name: t('hospitalHelpline'), number: '1075', icon: '🏥' },
  ];

  const bloodBankData = [
    { group: 'A+', availability: 'available', units: 12 },
    { group: 'A-', availability: 'low', units: 3 },
    { group: 'B+', availability: 'available', units: 8 },
    { group: 'B-', availability: 'notAvailable', units: 0 },
    { group: 'O+', availability: 'available', units: 20 },
    { group: 'O-', availability: 'low', units: 2 },
    { group: 'AB+', availability: 'available', units: 6 },
    { group: 'AB-', availability: 'notAvailable', units: 0 },
  ];

  const getAvailabilityBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">{t('available')}</span>;
      case 'low':
        return <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-semibold">{t('low')}</span>;
      case 'notAvailable':
        return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-semibold">{t('notAvailable')}</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Emergency Contacts */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          {t('emergencyContacts')}
        </h3>
        <div className="space-y-3">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{contact.icon}</span>
                <div>
                  <div className="font-semibold text-gray-800">{contact.name}</div>
                  <div className="text-red-700 font-mono font-bold">{contact.number}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  // Simulated call action - in real app would use tel: protocol
                  alert(`Calling ${contact.name}: ${contact.number}`);
                }}
                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                <Phone className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Blood Bank Information */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-4">🩸 {t('bloodBankInfo')}</h3>
        <div className="text-xs text-gray-600 mb-3 p-2 bg-blue-50 rounded border border-blue-200">
          Static demo data - contact your hospital for real blood bank availability
        </div>
        <div className="grid grid-cols-2 gap-3">
          {bloodBankData.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3">
              <div className="text-lg font-bold text-gray-800 mb-2">{item.group}</div>
              <div className="flex flex-col gap-2">
                {getAvailabilityBadge(item.availability)}
                <div className="text-xs text-gray-600">
                  Units: {item.units}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-600 border border-gray-200">
          <div className="font-semibold mb-1">Contact Blood Bank:</div>
          <div>📞 +91-XXXX-XXXX-XXXX</div>
          <div>📍 City Hospital, Main Road</div>
        </div>
      </div>

      {/* First Aid Tips */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-3">⛑️ {t('firstAidTips')}</h3>
        <div className="space-y-3">
          <div className="border-l-4 border-orange-500 pl-3 py-2">
            <div className="font-semibold text-gray-800 text-sm">CPR - Basic Steps</div>
            <div className="text-xs text-gray-600 mt-1">
              1. Check responsiveness • 2. Call emergency services • 3. Start chest compressions • 4. Provide rescue breaths
            </div>
          </div>
          <div className="border-l-4 border-orange-500 pl-3 py-2">
            <div className="font-semibold text-gray-800 text-sm">Choking Response</div>
            <div className="text-xs text-gray-600 mt-1">
              1. Encourage coughing • 2. Perform Heimlich maneuver • 3. Call emergency if persistent
            </div>
          </div>
          <div className="border-l-4 border-orange-500 pl-3 py-2">
            <div className="font-semibold text-gray-800 text-sm">Severe Bleeding</div>
            <div className="text-xs text-gray-600 mt-1">
              1. Apply direct pressure • 2. Elevate if possible • 3. Apply tourniquet if needed • 4. Call emergency
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-800">
        <div className="font-semibold mb-1">⚠️ Important Disclaimer</div>
        This is demonstration content only. In case of medical emergency, always contact your local emergency services immediately.
      </div>
    </div>
  );
}
