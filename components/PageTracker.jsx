'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|pingdom/i;
const CONSENT_KEY = 'rlpk_cookie_consent_v1';

function hasAnalyticsConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null')?.analytics === true;
  } catch {
    return false;
  }
}

/**
 * First-party page-view counter. It only runs after optional analytics consent.
 * Admin routes and known bots / speed-test tools are excluded.
 */
export default function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin')) return undefined;
    if (navigator.webdriver || BOT_RE.test(navigator.userAgent)) return undefined;

    let cancelled = false;
    let scheduledHandle;

    const track = () => {
      if (cancelled || !hasAnalyticsConsent()) return;
      import('@/lib/trackView').then(m => {
        if (!cancelled) m.trackView(pathname);
      });
    };

    const schedule = () => {
      if (!hasAnalyticsConsent()) return;
      const idle = typeof window.requestIdleCallback === 'function';
      scheduledHandle = idle
        ? { idle: true, id: window.requestIdleCallback(track, { timeout: 4000 }) }
        : { idle: false, id: window.setTimeout(track, 2000) };
    };

    const onConsent = event => {
      if (event.detail?.analytics) schedule();
    };

    schedule();
    window.addEventListener('rlpk:consent-updated', onConsent);

    return () => {
      cancelled = true;
      window.removeEventListener('rlpk:consent-updated', onConsent);
      if (scheduledHandle) {
        if (scheduledHandle.idle) window.cancelIdleCallback(scheduledHandle.id);
        else window.clearTimeout(scheduledHandle.id);
      }
    };
  }, [pathname]);

  return null;
}
