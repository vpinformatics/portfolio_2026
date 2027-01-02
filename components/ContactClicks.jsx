'use client';

import { useEffect } from 'react';
import { trackEvent } from '../lib/analytics';

// Counts every click on a WhatsApp or phone link, on any page.
export default function ContactClicks() {
  useEffect(() => {
    const onClick = (e) => {
      const href = e.target.closest?.('a[href]')?.getAttribute('href');
      if (!href) return;
      if (href.startsWith('https://wa.me/')) trackEvent('whatsapp_click');
      else if (href.startsWith('tel:')) trackEvent('phone_click');
    };
    // Capture phase, so a component that stops the click cannot hide it.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
