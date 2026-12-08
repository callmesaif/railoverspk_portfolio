'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'rlpk_cookie_consent_v1';
const ADSENSE_CLIENT = 'ca-pub-8566339481152239';

function hasMarketingConsent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')?.marketing === true;
  } catch {
    return false;
  }
}

export default function ConsentAdsense() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(hasMarketingConsent());
    sync();
    window.addEventListener('rlpk:consent-updated', sync);
    return () => window.removeEventListener('rlpk:consent-updated', sync);
  }, []);

  if (!enabled) return null;

  return (
    <Script
      id="rlpk-adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
