'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const STORAGE_KEY = 'rlpk_cookie_consent_v1';
const GA_ID = 'G-W5QBJSXND1';
const CLARITY_ID = 'zqg09vbkll';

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
      <Script id="rlpk-microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");
        `}
      </Script>
      <SpeedInsights />
    </>
  );
}
