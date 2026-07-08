'use client';

import { useState, useEffect } from 'react';
import { Droplet, Plus, Minus, Save, ChevronLeft } from 'lucide-react';

interface BloodStockData {
  group: string;
  units: number;
  status: 'available' | 'low' | 'critical';
}

interface BloodStockManagerProps {
  onClose?: () => void;
}

export default function BloodStockManager({ onClose }: BloodStockManagerProps) {
  const [stockData, setStockData] = useState<BloodStockData[]>([]);
  const [editingGroup, setEditingGroup] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('bloodStockData');
    if (stored) {
      setStockData(JSON.parse(stored));
    } else {
      const defaultData = [
        { group: 'A+', units: 12, status: 'available' as const },
        { group: 'A-', units: 3, status: 'low' as const },
        { group: 'B+', units: 8, status: 'available' as const },
        { group: 'B-', units: 0, status: 'critical' as const },
        { group: 'O+', units: 20, status: 'available' as const },
        { group: 'O-', units: 2, status: 'low' as const },
        { group: 'AB+', units: 6, status: 'available' as const },
        { group: 'AB-', units: 0, status: 'critical' as const },
      ];
      setStockData(defaultData);
    }
  }, []);

  const getStatus = (units: number): 'available' | 'low' | 'critical' => {
    if (units === 0) return 'critical';
    if (units <= 3) return 'low';
    return 'available';
  };

  const handleUpdateUnits = (group: string, newUnits: number) => {
    const updated = stockData.map((item) =>
      item.group === group
        ? { ...item, units: Math.max(0, newUnits), status: getStatus(Math.max(0, newUnits)) }
        : item
    );
    setStockData(updated);
  };

  const handleSave = () => {
    localStorage.setItem('bloodStockData', JSON.stringify(stockData));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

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
              <h1 className="text-lg font-bold">Update Blood Stock</h1>
              <p className="text-xs opacity-80">Staff Only</p>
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

      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Success Message */}
        {saved && (
          <div className="bg-chart-3 text-white px-4 py-3 rounded-lg mb-6 flex items-center gap-2 shadow-lg">
            <Droplet className="w-5 h-5 fill-current" />
            <span className="font-semibold">Blood stock updated successfully!</span>
          </div>
        )}

        {/* Blood Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {stockData.map((blood) => (
            <div
              key={blood.group}
              className="bg-card rounded-lg p-5 border border-border shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">{blood.group}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Blood Group</p>
                </div>
                <Droplet className="w-8 h-8 text-destructive fill-destructive opacity-60" />
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(blood.status)}`}>
                  {getStatusLabel(blood.status)}
                </span>
              </div>

              {/* Current Units */}
              <div className="mb-4 p-3 bg-muted bg-opacity-50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Current Units</p>
                <p className="text-3xl font-bold text-foreground">{blood.units}</p>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => handleUpdateUnits(blood.group, blood.units - 1)}
                  className="flex-1 bg-muted hover:bg-opacity-80 text-foreground px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Minus className="w-4 h-4" />
                  <span className="text-sm font-semibold">Remove</span>
                </button>
                <button
                  onClick={() => handleUpdateUnits(blood.group, blood.units + 1)}
                  className="flex-1 bg-primary hover:bg-secondary text-primary-foreground px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-sm font-semibold">Add</span>
                </button>
              </div>

              {/* Manual Input */}
              <div className="mt-3 pt-3 border-t border-border">
                <label className="text-xs text-muted-foreground block mb-2">Or enter units directly</label>
                <input
                  type="number"
                  min="0"
                  value={blood.units}
                  onChange={(e) => handleUpdateUnits(blood.group, parseInt(e.target.value) || 0)}
                  className="w-full bg-input text-foreground border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 max-w-2xl mx-auto shadow-lg">
          <button
            onClick={handleSave}
            className="w-full bg-chart-3 hover:bg-opacity-90 text-white px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-5 h-5" />
            Save Blood Stock Updates
          </button>
        </div>
      </div>
    </div>
  );
}
