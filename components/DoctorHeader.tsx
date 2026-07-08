'use client';

import { useLanguage } from '@/lib/language-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LogOut } from 'lucide-react';

interface DoctorHeaderProps {
  onLogout: () => void;
}

export default function DoctorHeader({ onLogout }: DoctorHeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground sticky top-0 z-50 shadow-sm">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">{t('appName')}</h1>
          <p className="text-xs opacity-80">Healthcare Portal</p>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <Select value={language} onValueChange={(value) => setLanguage(value as any)}>
            <SelectTrigger className="w-fit bg-transparent border-0 text-primary-foreground h-auto p-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">EN</SelectItem>
              <SelectItem value="hi">HI</SelectItem>
              <SelectItem value="te">TE</SelectItem>
            </SelectContent>
          </Select>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="p-2 hover:bg-secondary rounded-lg transition duration-200"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
