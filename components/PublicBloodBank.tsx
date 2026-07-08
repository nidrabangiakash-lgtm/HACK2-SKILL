'use client';

import { useState } from 'react';
import { Droplet, Phone, MapPin, AlertCircle, ChevronLeft } from 'lucide-react';

interface BloodBankData {
  group: string;
  units: number;
  status: 'available' | 'low' | 'critical';
}

interface PublicBloodBankProps {
  onClose?: () => void;
}

export default function PublicBloodBank({ onClose }: PublicBloodBankProps) {
  const [bloodData, setBloodData] = useState<BloodBankData[]>(() => {
    const stored = localStorage.getItem('bloodStockData');
    if (stored) return JSON.parse(stored);
    return [
      { group: 'A+', units: 12, status: 'available' },
      { group: 'A-', units: 3, status: 'low' },
      { group: 'B+', units: 8, status: 'available' },
      { group: 'B-', units: 0, status: 'critical' },
      { group: 'O+', units: 20, status: 'available' },
      { group: 'O-', units: 2, status: 'low' },
      { group: 'AB+', units: 6, status: 'available' },
      { group: 'AB-', units: 0, status: 'critical' },
    ];
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-chart-3 text-white';
      case 'low':
        return 'bg-chart-4 text-white';
      case 'critical':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'low':
        return 'Low Stock';
      case 'critical':
        return 'Critical';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground sticky top-0 z-50 shadow-md">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white bg-opacity-20 flex items-center justify-center">
              <Droplet className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Blood Bank</h1>
              <p className="text-xs opacity-80">Public Access</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 pb-20">
        {/* Demo Notice */}
        <div className="bg-warning bg-opacity-10 border border-chart-4 rounded-lg p-4 mb-6 flex gap-3">
          <AlertCircle className="w-5 h-5 text-chart-4 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-foreground">
            <p className="font-semibold mb-1">Demo Data</p>
            <p className="text-muted-foreground">Blood availability shown for demo purposes only. Contact your nearest blood bank for real-time information.</p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-card rounded-lg p-5 mb-6 border border-border shadow-md hover:shadow-lg transition-shadow">
          <h2 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-destructive" />
            Emergency Contact
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Blood Bank Helpline</span>
              <a href="tel:1075" className="text-primary hover:text-accent font-semibold">1075</a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Ambulance</span>
              <a href="tel:108" className="text-destructive hover:text-opacity-80 font-semibold">108</a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Location</span>
              <span className="text-foreground font-semibold flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Rural Health Center
              </span>
            </div>
          </div>
        </div>

        {/* Blood Stock Grid */}
        <div>
          <h2 className="font-bold text-foreground mb-4">Current Stock Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bloodData.map((blood) => (
              <div
                key={blood.group}
                className="bg-card rounded-lg p-4 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-primary">{blood.group}</span>
                  <Droplet className="w-5 h-5 text-destructive fill-destructive" />
                </div>
                <div className="text-sm text-muted-foreground mb-2">{blood.units} units</div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(blood.status)}`}>
                  {getStatusLabel(blood.status)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-card rounded-lg p-5 border border-border shadow-md">
          <h3 className="font-bold text-foreground mb-3">Important Information</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Blood types are color-coded: Green = Available, Orange = Low, Red = Critical</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Emergency donations needed: Call 1075 for same-day donation requests</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              <span>All blood is screened for infectious diseases</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Donor eligibility: Age 18-65, weight above 50kg, healthy</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
