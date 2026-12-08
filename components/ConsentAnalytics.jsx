'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const STORAGE_KEY = 'rlpk_cookie_consent_v1';
const GA_ID = 'G-W5QBJSXND1';

function hasAnalyticsConsent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')?.analytics === true;
  } catch {
    return false;
  }
}

export default function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(hasAnalyticsConsent());
    sync();
    window.addEventListener('rlpk:consent-updated', sync);
    return () => window.removeEventListener('rlpk:consent-updated', sync);
  }, []);

  if (!enabled) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="rlpk-ga-consent" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
      <SpeedInsights />
    </>
  );
}
