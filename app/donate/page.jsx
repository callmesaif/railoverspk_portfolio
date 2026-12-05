'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp, collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import {
  METHODS, PRESET_AMOUNTS, MIN_AMOUNT, SUPPORT_WHATSAPP,
  mergeSettings, isMethodConfigured, validateInput, buildDonation, monthKey, formatPKR, methodLabel,
} from '@/lib/donation';

/* ── small pieces ─────────────────────────────────────────── */
function CopyButton({ text, label = 'Copy' }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch {} document.body.removeChild(t);
    }
    setDone(true); setTimeout(() => setDone(false), 1800);
  }
  return <button type="button" onClick={copy} style={COPY_BTN}>{done ? '✓ Copied' : label}</button>;
}

function Step({ n, title, children }) {
  return (
    <section style={CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <span style={STEP_NUM}>{n}</span>
        <h2 style={STEP_TITLE}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

const STEPS_BY_KIND = {
  wallet: (m, amt) => [
    `Open the ${m} app and choose Send Money.`,
    `Send ${amt} to the account above.`,
    'After sending, note the Transaction ID (TID) from the confirmation screen or SMS.',
    'Enter that TID in the form below so we can verify your donation.',
  ],
  bank: (m, amt) => [
    'Open your bank app and choose Raast / IBFT transfer.',
    `Send ${amt} using the IBAN or Raast ID above.`,
    'Note the transaction / reference ID from the confirmation.',
    'Enter it in the form below so we can verify your donation.',
  ],
};

/* ── page ─────────────────────────────────────────────────── */
export default function DonatePage() {
  const [settings, setSettings]   = useState(null);          // null = loading
  const [raised, setRaised]       = useState(0);
  const [supporters, setSupporters] = useState([]);

  const [preset, setPreset]   = useState(500);
  const [custom, setCustom]   = useState('');
  const [method, setMethod]   = useState('');
  const [tid, setTid]         = useState('');
  const [name, setName]       = useState('');
  const [message, setMessage] = useState('');
  const [last4, setLast4]     = useState('');
  const [showPublic, setShowPublic] = useState(true);
  const [hp, setHp]           = useState('');                // honeypot
  const [busy, setBusy]       = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    let alive = true;

    getDoc(doc(db, 'site_settings', 'donation'))
      .then(s => {
        if (alive) setSettings(mergeSettings(s.exists() ? s.data() : null));
      })
      .catch(() => {
        if (alive) setSettings(mergeSettings(null));
      });

    // Keep the goal bar and supporter wall live while the page is open.
    // Admin confirmation updates donation_stats/supporters; these listeners
    // reflect those changes without requiring donors to refresh the page.
    const stopStats = onSnapshot(doc(db, 'site_settings', 'donation_stats'), snap => {
      setRaised(snap.exists() ? Number(snap.data()?.raised?.[monthKey()]) || 0 : 0);
    });

    const stopSupporters = onSnapshot(
      query(collection(db, 'supporters'), orderBy('createdAt', 'desc'), limit(12)),
      snap => setSupporters(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    return () => {
      alive = false;
      stopStats();
      stopSupporters();
    };
  }, []);

  const available = useMemo(() => (settings ? METHODS.filter(m => isMethodConfigured(settings, m.id)) : []), [settings]);
  useEffect(() => { if (available.length && !available.some(m => m.id === method)) setMethod(available[0].id); }, [available, method]);

  const amount   = custom !== '' ? Number(custom) : preset;
  const current  = METHODS.find(m => m.id === method);
  const acc      = settings?.accounts?.[method];
  const goal     = settings?.goalMonthly || 0;
  const pct      = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
  const amtLabel = formatPKR(Number.isFinite(amount) ? amount : 0);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (hp) { setSuccess({ id: 'OK', amount, method }); return; }            // bots fill the hidden field

    const last = Number(localStorage.getItem('rl_don_ts') || 0);
    if (Date.now() - last < 30000) { setError('Please wait a few seconds before sending another confirmation.'); return; }

    const input = { method, amount, tid, name, message, phoneLast4: last4, showPublic };
    const problem = validateInput(input);
    if (problem) { setError(problem); return; }

    const { id, data } = buildDonation(input);
    setBusy(true);
    try {
      await setDoc(doc(db, 'donations', id), { ...data, createdAt: serverTimestamp() });
      try { localStorage.setItem('rl_don_ts', String(Date.now())); } catch {}
      setSuccess({ id, amount: data.amount, method });
      setTid(''); setName(''); setMessage(''); setLast4('');
    } catch (err) {
      setError(err?.code === 'permission-denied'
        ? 'We could not save this. That Transaction ID may already have been submitted, or a field is not valid.'
        : 'Could not send your confirmation. Please check your connection and try again.');
    } finally { setBusy(false); }
  }

  /* ── render ── */
  return (
    <main className="rl-page-v2 page-donate" style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh' }}>
      <Nav />
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '3.5rem 1.25rem 5rem' }}>

        {/* header */}
        <div className="eyebrow"><span className="eyebrow-line" />Support</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.6rem, 11vw, 5.5rem)', lineHeight: 0.92, textTransform: 'uppercase', margin: '0 0 1rem' }}>
          Keep the rails <span style={{ color: 'var(--accent)' }}>running</span>
        </h1>
        <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 2rem', maxWidth: '620px' }}>
          RaiLoversPK is an independent project — free to read, with no ads. Domain, hosting and database costs are paid out of pocket every month.
          If these reviews and guides helped you travel better, a small donation keeps the site online. Thank you for being part of it.
        </p>

        {/* monthly goal */}
        {goal > 0 && (
          <div style={{ ...CARD, marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
              <div style={LABEL}>This month&rsquo;s running costs</div>
              <div style={{ fontSize: '13px', fontWeight: 800 }}>
                <span style={{ color: 'var(--accent)' }}>{formatPKR(raised)}</span>
                <span style={{ color: 'var(--muted)', fontWeight: 600 }}> of {formatPKR(goal)}</span>
              </div>
            </div>
            <div style={{ height: '10px', borderRadius: '99px', background: 'var(--bg3)', overflow: 'hidden', margin: '12px 0 8px' }}
                 role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', borderRadius: '99px', transition: 'width 0.8s ease' }} />
            </div>
            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
              {settings?.goalNote || 'Covers domain, hosting and database.'} {pct >= 100 && '🎉 Goal reached — thank you!'}
            </div>
          </div>
        )}

        {settings === null && <div style={{ ...CARD, minHeight: '260px' }} aria-busy="true" />}

        {settings !== null && available.length === 0 && (
          <div style={{ ...CARD, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>💙</div>
            <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '6px' }}>Donations are opening soon</div>
            <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }}>
              In the meantime, sharing a post or review is the best way to help.
            </div>
          </div>
        )}

        {settings !== null && available.length > 0 && !success && (
          <>
            {/* 1 · amount */}
            <Step n="1" title="Choose an amount">
              <div role="radiogroup" aria-label="Donation amount" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {PRESET_AMOUNTS.map(a => (
                  <button key={a} type="button" role="radio" aria-checked={custom === '' && preset === a}
                          onClick={() => { setPreset(a); setCustom(''); }}
                          style={custom === '' && preset === a ? CHIP_ON : CHIP}>{formatPKR(a)}</button>
                ))}
              </div>
              <label style={{ ...LABEL, display: 'block', margin: '16px 0 6px' }} htmlFor="don-custom">Or enter your own amount (PKR)</label>
              <input id="don-custom" inputMode="numeric" autoComplete="off" placeholder={`Min. ${MIN_AMOUNT}`} value={custom}
                     onChange={e => setCustom(e.target.value.replace(/\D/g, '').slice(0, 7))} style={INPUT} />
            </Step>

            {/* 2 · method */}
            <Step n="2" title="Choose how to pay">
              <div role="radiogroup" aria-label="Payment method" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                {available.map(m => (
                  <button key={m.id} type="button" role="radio" aria-checked={method === m.id} onClick={() => setMethod(m.id)}
                          style={method === m.id ? METHOD_ON : METHOD}>
                    <span style={{ fontSize: '22px' }} aria-hidden="true">{m.icon}</span>
                    <span style={{ fontSize: '13px', fontWeight: 800 }}>{m.label}</span>
                  </button>
                ))}
              </div>
              {current && <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '10px' }}>{current.hint}</div>}
            </Step>

            {/* 3 · pay */}
            {current && (
              <Step n="3" title={current.kind === 'card' ? 'Pay by card' : `Send ${amtLabel}`}>
                {current.kind === 'card' ? (
                  <>
                    <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, margin: '0 0 14px' }}>
                      You&rsquo;ll pay on our secure payment page (opens in a new tab). We never see or store your card details.
                    </p>
                    <a href={settings.cardLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ minHeight: '48px' }}>
                      Pay by card →
                    </a>
                    <p style={{ fontSize: '12px', color: 'var(--muted)', margin: '14px 0 0' }}>
                      After paying, you can add your payment reference below (optional) so we can match it.
                    </p>
                  </>
                ) : (
                  <>
                    <div style={ACCOUNT}>
                      <div style={{ minWidth: 0 }}>
                        {acc?.title && <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>{acc.title}{current.id === 'bank' && acc.bankName ? ` · ${acc.bankName}` : ''}</div>}
                        <div style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '0.04em', wordBreak: 'break-all' }}>{acc?.number}</div>
                      </div>
                      <CopyButton text={acc?.number || ''} label="Copy number" />
                    </div>
                    <ol style={{ margin: '16px 0 0', paddingLeft: '20px', fontSize: '14px', color: 'var(--muted)', lineHeight: 1.9 }}>
                      {STEPS_BY_KIND[current.kind](current.label, amtLabel).map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                  </>
                )}
                <div style={WARN}>🔒 Never share your PIN, OTP or card details with anyone. We will never ask for them.</div>
              </Step>
            )}

            {/* 4 · confirm */}
            <Step n="4" title="Confirm your donation">
              <form onSubmit={submit} noValidate>
                {current?.kind !== 'card' ? (
                  <Field id="don-tid" label="Transaction ID (TID) *" hint="From your payment confirmation or SMS">
                    <input id="don-tid" value={tid} onChange={e => setTid(e.target.value)} autoComplete="off" autoCapitalize="characters" placeholder="e.g. 12345678901" style={INPUT} />
                  </Field>
                ) : (
                  <Field id="don-tid" label="Payment reference (optional)">
                    <input id="don-tid" value={tid} onChange={e => setTid(e.target.value)} autoComplete="off" autoCapitalize="characters" placeholder="Order / reference ID" style={INPUT} />
                  </Field>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <Field id="don-name" label="Your name (optional)">
                    <input id="don-name" value={name} onChange={e => setName(e.target.value)} maxLength={60} autoComplete="name" placeholder="How we should thank you" style={INPUT} />
                  </Field>
                  <Field id="don-last4" label="Last 4 digits of your number (optional)" hint="Helps us find your payment faster">
                    <input id="don-last4" inputMode="numeric" value={last4} onChange={e => setLast4(e.target.value.replace(/\D/g, '').slice(0, 4))} autoComplete="off" placeholder="1234" style={INPUT} />
                  </Field>
                </div>
                <Field id="don-msg" label="Message (optional)">
                  <textarea id="don-msg" rows={3} value={message} onChange={e => setMessage(e.target.value)} maxLength={240} placeholder="Say hello or share what you enjoy…" style={{ ...INPUT, resize: 'vertical', minHeight: '84px' }} />
                </Field>

                <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: '4px 0 16px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={showPublic} onChange={e => setShowPublic(e.target.checked)} style={{ width: '20px', height: '20px', marginTop: '1px', accentColor: 'var(--accent)', flexShrink: 0 }} />
                  <span>Show my name on the supporters wall (your amount is never shown).</span>
                </label>

                {/* honeypot — hidden from people, bots fill it in */}
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={e => setHp(e.target.value)}
                       style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }} name="website" />

                {error && (
                  <div role="alert" style={ERROR_BOX}>
                    {error}{' '}
                    <a href={`https://wa.me/${SUPPORT_WHATSAPP}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 800 }}>Message us on WhatsApp</a>
                  </div>
                )}
                <button type="submit" disabled={busy} className="btn-primary" style={{ minHeight: '48px', width: '100%', justifyContent: 'center', opacity: busy ? 0.6 : 1 }}>
                  {busy ? 'Sending…' : `I've donated ${amtLabel}`}
                </button>
              </form>
            </Step>
          </>
        )}

        {/* thank you */}
        {success && (
          <div style={{ ...CARD, textAlign: 'center', padding: '2.5rem 1.5rem', borderColor: 'var(--accent-border)' }} role="status">
            <div style={{ fontSize: '2.4rem', marginBottom: '8px' }}>💙</div>
            <h2 className="font-display" style={{ fontSize: '2.4rem', textTransform: 'uppercase', margin: '0 0 8px' }}>Thank you!</h2>
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8, margin: '0 0 6px' }}>
              We received your {formatPKR(success.amount)} {methodLabel(success.method)} donation. We check every donation by hand — usually within a day.
            </p>
            {success.id !== 'OK' && <p style={{ fontSize: '12px', color: 'var(--muted)', margin: '0 0 18px' }}>Reference: <b style={{ letterSpacing: '0.05em' }}>{success.id}</b></p>}
            <button type="button" onClick={() => setSuccess(null)} className="btn-ghost" style={{ minHeight: '44px' }}>Make another donation</button>
          </div>
        )}

        {/* supporters */}
        {supporters.length > 0 && (
          <section style={{ marginTop: '2.5rem' }}>
            <div className="sec-label">Thank you</div>
            <h2 className="sec-title" style={{ marginBottom: '1rem' }}>Supporters</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
              {supporters.map(s => (
                <div key={s.id} style={{ ...CARD, padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={AVATAR} aria-hidden="true">{(s.name || 'A')[0].toUpperCase()}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 700 }}>{s.name || 'Anonymous'}</div>
                    {s.message && <div style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: 1.6, marginTop: '2px', wordBreak: 'break-word' }}>{s.message}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <p style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: 1.8, marginTop: '2.5rem' }}>
          Donations are voluntary support for running costs and are non-refundable — see our <Link href="/refunds" style={{ color: 'var(--accent)' }}>refund policy</Link> and <Link href="/privacy" style={{ color: 'var(--accent)' }}>privacy policy</Link>.
          Questions? <a href={`https://wa.me/${SUPPORT_WHATSAPP}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Message us on WhatsApp</a> or use the <Link href="/contact" style={{ color: 'var(--accent)' }}>contact page</Link>.
        </p>
      </div>
    </main>
  );
}

function Field({ id, label, hint, children }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label htmlFor={id} style={{ ...LABEL, display: 'block', marginBottom: '6px' }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '5px' }}>{hint}</div>}
    </div>
  );
}

/* ── styles (font-size 16px on inputs stops iOS from zooming in) ── */
const CARD      = { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '20px', padding: '1.35rem', marginBottom: '1rem' };
const LABEL     = { fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' };
const INPUT     = { width: '100%', boxSizing: 'border-box', background: 'var(--bg)', border: '1px solid var(--border2)', borderRadius: '12px', padding: '13px 14px', fontSize: '16px', color: 'var(--text)', fontFamily: 'inherit', outline: 'none', minHeight: '48px' };
const STEP_NUM  = { width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-dim)', border: '1px solid var(--accent-border)', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 800, flexShrink: 0 };
const STEP_TITLE= { fontSize: '16px', fontWeight: 800, margin: 0 };
const CHIP      = { minHeight: '44px', padding: '0 18px', borderRadius: '100px', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--text)', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' };
const CHIP_ON   = { ...CHIP, background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' };
const METHOD    = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px', minHeight: '84px', padding: '12px', borderRadius: '16px', border: '1px solid var(--border2)', background: 'var(--bg)', color: 'var(--text)', cursor: 'pointer', fontFamily: 'inherit' };
const METHOD_ON = { ...METHOD, borderColor: 'var(--accent)', background: 'var(--accent-dim)', boxShadow: '0 0 0 1px var(--accent) inset' };
const ACCOUNT   = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', background: 'var(--bg)', border: '1px dashed var(--accent-border)', borderRadius: '14px', padding: '14px 16px' };
const COPY_BTN  = { minHeight: '44px', padding: '0 16px', borderRadius: '100px', border: '1px solid var(--accent-border)', background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: '12px', fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' };
const WARN      = { fontSize: '12px', color: 'var(--muted)', background: 'var(--bg3)', borderRadius: '12px', padding: '10px 14px', marginTop: '16px', lineHeight: 1.6 };
const ERROR_BOX = { fontSize: '13px', color: '#f97070', background: 'rgba(249,112,112,0.1)', border: '1px solid rgba(249,112,112,0.3)', borderRadius: '12px', padding: '12px 14px', marginBottom: '14px', lineHeight: 1.6 };
const AVATAR    = { width: '34px', height: '34px', borderRadius: '50%', background: 'var(--accent-dim)', border: '1px solid var(--accent-border)', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800, flexShrink: 0 };
