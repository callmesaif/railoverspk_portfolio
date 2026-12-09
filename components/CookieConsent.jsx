'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'rlpk_cookie_consent_v1';

function readConsent() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function saveConsent({ analytics, marketing }) {
  const consent = {
    necessary: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString(),
    version: 1,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  window.dispatchEvent(new CustomEvent('rlpk:consent-updated', { detail: consent }));
  return consent;
}

export default function CookieConsent() {
  const [choice, setChoice] = useState(null);
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    if (saved) {
      setChoice(saved);
      setAnalytics(Boolean(saved.analytics));
      setMarketing(Boolean(saved.marketing));
    } else {
      setVisible(true);
    }

    const openSettings = () => {
      const current = readConsent();
      setAnalytics(Boolean(current?.analytics));
      setMarketing(Boolean(current?.marketing));
      setSettingsOpen(true);
      setVisible(true);
    };
    window.addEventListener('rlpk:open-cookie-settings', openSettings);
    return () => window.removeEventListener('rlpk:open-cookie-settings', openSettings);
  }, []);

  function finish(value) {
    const saved = saveConsent(value);
    setChoice(saved);
    setAnalytics(Boolean(saved.analytics));
    setMarketing(Boolean(saved.marketing));
    setSettingsOpen(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="rl-cookie-layer" role="region" aria-label="Cookie consent">
      <section className="rl-cookie-card" aria-labelledby="rl-cookie-title">
        <div className="rl-cookie-eyebrow"><span /> YOUR PRIVACY MATTERS</div>
        <h2 id="rl-cookie-title">Your cookies, your choice.</h2>
        <p>
          We use essential storage to make this site work. With your permission, we also use
          analytics to understand site performance, and advertising technologies to support our content. You can change
          your choice at any time.
        </p>

        {settingsOpen && (
          <div className="rl-cookie-options">
            <div className="rl-cookie-option">
              <div><strong>Essential</strong><small>Theme and consent preferences, security and core site functions.</small></div>
              <span className="rl-cookie-always">Always on</span>
            </div>
            <label className="rl-cookie-option">
              <div><strong>Analytics</strong><small>Google Analytics, Microsoft Clarity, Vercel Speed Insights and our aggregated page-view counter.</small></div>
              <input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} />
            </label>
            <div className="rl-cookie-option">
              <div><strong>Marketing</strong><small>Google AdSense may use cookies or similar technologies to serve and measure ads.</small></div>
              <input type="checkbox" checked={marketing} onChange={e => setMarketing(e.target.checked)} />
            </div>
          </div>
        )}

        <div className="rl-cookie-actions">
          {settingsOpen ? (
            <>
              <button type="button" className="rl-cookie-btn secondary" onClick={() => finish({ analytics: false, marketing: false })}>Reject optional</button>
              <button type="button" className="rl-cookie-btn primary" onClick={() => finish({ analytics, marketing })}>Save choices</button>
            </>
          ) : (
            <>
              <button type="button" className="rl-cookie-btn secondary" onClick={() => finish({ analytics: false, marketing: false })}>Reject optional</button>
              <button type="button" className="rl-cookie-btn secondary" onClick={() => setSettingsOpen(true)}>Customize</button>
              <button type="button" className="rl-cookie-btn primary" onClick={() => finish({ analytics: true, marketing: true })}>Accept all</button>
            </>
          )}
        </div>
        <div className="rl-cookie-links">
          <Link href="/cookies">Cookie Policy</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </section>
    </div>
  );
}
