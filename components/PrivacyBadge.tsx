'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export default function BrandingBadge() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOnline) {
    return (
      <div className="fixed bottom-4 left-4 right-4 max-w-md mx-auto bg-warning text-warning-foreground px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm z-40">
        <span>Offline mode – Data stored locally</span>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-md mx-auto bg-accent text-accent-foreground px-5 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm z-40 opacity-95 hover:opacity-100 transition-opacity font-semibold">
      <Heart className="w-4 h-4 flex-shrink-0 fill-current" />
      <span>MEDIMITRA – YOUR HEALTH, OUR CARE</span>
    </div>
  );
}
