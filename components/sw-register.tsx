'use client';

import { mounted } from '@/lib/site-url';
import { useEffect } from 'react';

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!mounted && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration failed — ignore silently
      });
    }
  }, []);

  return null;
}
