'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  collection, query, orderBy, onSnapshot, doc, getDoc, setDoc, deleteDoc,
  writeBatch, serverTimestamp, increment, deleteField,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { METHODS, methodLabel, formatPKR, monthKey, mergeSettings } from '@/lib/donation';

const STATS_REF = () => doc(db, 'site_settings', 'donation_stats');
const dateOf = d => (d.createdAt?.toDate ? d.createdAt.toDate() : null);
const fmtDate = d => { const x = dateOf(d); return x ? x.toLocaleString('en-PK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'just now'; };

const TABS = [
  { key: 'pending',   label: 'Pending'   },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'rejected',  label: 'Rejected'  },
  { key: 'settings',  label: 'Settings'  },
];

export default function AdminDonations() {
  const [items, setItems]   = useState(null);
  const [tab, setTab]       = useState('pending');
  const [busy, setBusy]     = useState(null);
  const [error, setError]   = useState('');

  useEffect(() => onSnapshot(
    query(collection(db, 'donations'), orderBy('createdAt', 'desc')),
    snap => setItems(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    err  => { setError(err.code || err.message); setItems([]); }
  ), []);

  const by = s => (items || []).filter(d => d.status === s);
  const sum = list => list.reduce((t, d) => t + (Number(d.amount) || 0), 0);
  const pending = by('pending'), confirmed = by('confirmed'), rejected = by('rejected');
  const mk = monthKey();
  const thisMonth = sum(confirmed.filter(d => d.statsMonth === mk));

  async function run(d, fn) {
    setBusy(d.id); setError('');
    try { await fn(); } catch (e) { setError(`${e.code || ''} ${e.message || e}`.trim()); } finally { setBusy(null); }
  }

  /* pending → confirmed: counts towards the monthly goal, and joins the public wall if the donor agreed */
  const confirm = d => run(d, async () => {
    const month = monthKey(dateOf(d) || new Date());
    const b = writeBatch(db);
    b.update(doc(db, 'donations', d.id), { status: 'confirmed', confirmedAt: serverTimestamp(), statsMonth: month });
    b.set(STATS_REF(), { raised: { [month]: increment(Number(d.amount) || 0) } }, { merge: true });
    if (d.showPublic) b.set(doc(db, 'supporters', d.id), { name: (d.name || '').trim() || 'Anonymous', message: d.message || '', createdAt: d.createdAt || serverTimestamp() });
    await b.commit();
  });

  /* confirmed → pending: undoes the goal count and removes them from the wall */
  const revert = d => run(d, async () => {
    const b = writeBatch(db);
    b.update(doc(db, 'donations', d.id), { status: 'pending', confirmedAt: deleteField(), statsMonth: deleteField() });
    if (d.statsMonth) b.set(STATS_REF(), { raised: { [d.statsMonth]: increment(-(Number(d.amount) || 0)) } }, { merge: true });
    b.delete(doc(db, 'supporters', d.id));
    await b.commit();
  });

  const setStatus = (d, status) => run(d, () => writeBatch(db).update(doc(db, 'donations', d.id), { status }).commit());
  const remove = d => { if (window.confirm('Delete this record? This cannot be undone.')) run(d, () => deleteDoc(doc(db, 'donations', d.id))); };

  function exportCsv() {
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Date', 'Method', 'Amount (PKR)', 'TID', 'Name', 'Last 4', 'Message', 'Status']]
      .concat(confirmed.map(d => [dateOf(d)?.toISOString() || '', methodLabel(d.method), d.amount, d.tid, d.name, d.phoneLast4, d.message, d.status]));
    const blob = new Blob(['\ufeff' + rows.map(r => r.map(esc).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `donations-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }

  const list = tab === 'pending' ? pending : tab === 'confirmed' ? confirmed : rejected;
  const counts = { pending: pending.length, confirmed: confirmed.length, rejected: rejected.length };

  return (
    <main style={PAGE}>
      <div style={EYEBROW}>Support</div>
      <h1 style={HEADING}>Donations</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', margin: '1.25rem 0' }}>
        <Stat label="Awaiting check" value={pending.length} sub={formatPKR(sum(pending))} warn={pending.length > 0} />
        <Stat label="This month" value={formatPKR(thisMonth)} sub="confirmed" />
        <Stat label="All time" value={formatPKR(sum(confirmed))} sub={`${confirmed.length} donations`} />
      </div>

      {error && <div style={ERROR}>{error}</div>}

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={tab === t.key ? TAB_ON : TAB}>
            {t.label}{counts[t.key] != null && <span style={{ opacity: 0.7 }}> ({counts[t.key]})</span>}
          </button>
        ))}
        {tab === 'confirmed' && confirmed.length > 0 && <button onClick={exportCsv} style={{ ...TAB, marginLeft: 'auto' }}>⬇ Export CSV</button>}
      </div>

      {tab === 'settings' ? <Settings /> : (
        <>
          {items === null && <div style={EMPTY}>Loading…</div>}
          {items !== null && list.length === 0 && <div style={EMPTY}>{tab === 'pending' ? 'Nothing waiting — all caught up ✓' : `No ${tab} donations.`}</div>}
          {list.map(d => (
            <div key={d.id} style={ROW}>
              <div style={{ flex: 1, minWidth: '220px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '20px', fontWeight: 800 }}>{formatPKR(d.amount)}</span>
                  <span style={BADGE}>{methodLabel(d.method)}</span>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{fmtDate(d)}</span>
                </div>
                <div style={{ fontSize: '13px', marginTop: '8px', color: 'rgba(255,255,255,0.75)', wordBreak: 'break-word' }}>
                  <b>{d.name || 'Anonymous'}</b>{d.phoneLast4 ? ` · …${d.phoneLast4}` : ''}{d.showPublic ? ' · 👁 wants to be on the wall' : ''}
                </div>
                <div style={{ fontSize: '13px', marginTop: '6px' }}>
                  TID: <code style={CODE}>{d.tid}</code>{' '}
                  <button onClick={() => navigator.clipboard?.writeText(d.tid)} style={LINKBTN}>copy</button>
                </div>
                {d.message && <div style={{ fontSize: '12px', marginTop: '6px', color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', wordBreak: 'break-word' }}>&ldquo;{d.message}&rdquo;</div>}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                {tab === 'pending' && <>
                  <button disabled={busy === d.id} onClick={() => confirm(d)} style={BTN_OK}>✓ Confirm</button>
                  <button disabled={busy === d.id} onClick={() => setStatus(d, 'rejected')} style={BTN_NO}>Reject</button>
                </>}
                {tab === 'confirmed' && <button disabled={busy === d.id} onClick={() => revert(d)} style={BTN_GHOST}>Undo</button>}
                {tab === 'rejected' && <>
                  <button disabled={busy === d.id} onClick={() => setStatus(d, 'pending')} style={BTN_GHOST}>Restore</button>
                  <button disabled={busy === d.id} onClick={() => remove(d)} style={BTN_NO}>Delete</button>
                </>}
              </div>
            </div>
          ))}
          {tab === 'pending' && pending.length > 0 && (
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, marginTop: '1rem' }}>
              Before confirming, match the TID and amount with your own Easypaisa / JazzCash / NayaPay / bank history. Reject anything you can&rsquo;t find.
            </p>
          )}
        </>
      )}
    </main>
  );
}

/* ── Settings: the account details donors see ─────────────── */
function Settings() {
  const [form, setForm]   = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg]     = useState('');

  useEffect(() => {
    getDoc(doc(db, 'site_settings', 'donation'))
      .then(s => setForm(mergeSettings(s.exists() ? s.data() : null)))
      .catch(() => setForm(mergeSettings(null)));
  }, []);

  if (!form) return <div style={EMPTY}>Loading…</div>;

  const acc = (id, k, v) => setForm(f => ({ ...f, accounts: { ...f.accounts, [id]: { ...f.accounts[id], [k]: v } } }));

  async function save(e) {
    e.preventDefault(); setMsg('');
    const link = form.cardLink.trim();
    if (link && !/^https:\/\//i.test(link)) { setMsg('The card payment link must start with https://'); return; }
    setSaving(true);
    try {
      await setDoc(doc(db, 'site_settings', 'donation'), {
        accounts: form.accounts, cardLink: link, goalMonthly: Math.max(0, Math.round(Number(form.goalMonthly) || 0)),
        goalNote: form.goalNote.trim(), updatedAt: serverTimestamp(),
      }, { merge: true });
      setMsg('✓ Saved — changes are live on /donate');
    } catch (err) { setMsg(`Could not save: ${err.code || err.message}`); } finally { setSaving(false); }
  }

  const wallets = [
    { id: 'easypaisa', label: 'Easypaisa', ph: '03XX-XXXXXXX' },
    { id: 'jazzcash',  label: 'JazzCash',  ph: '03XX-XXXXXXX' },
    { id: 'nayapay',   label: 'NayaPay',   ph: 'NayaPay ID or number' },
  ];

  return (
    <form onSubmit={save}>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: '0 0 1rem' }}>
        Donors only see a payment method once its number is filled in. These details are public on /donate — use accounts you are happy to share.
      </p>

      {wallets.map(w => (
        <fieldset key={w.id} style={FIELDSET}>
          <legend style={LEGEND}>{w.label}</legend>
          <div style={GRID2}>
            <label style={LBL}>Account title<input style={INPUT} value={form.accounts[w.id].title} onChange={e => acc(w.id, 'title', e.target.value)} placeholder="Name on the account" /></label>
            <label style={LBL}>Number / ID<input style={INPUT} value={form.accounts[w.id].number} onChange={e => acc(w.id, 'number', e.target.value)} placeholder={w.ph} /></label>
          </div>
        </fieldset>
      ))}

      <fieldset style={FIELDSET}>
        <legend style={LEGEND}>Bank / Raast</legend>
        <div style={GRID2}>
          <label style={LBL}>Account title<input style={INPUT} value={form.accounts.bank.title} onChange={e => acc('bank', 'title', e.target.value)} /></label>
          <label style={LBL}>Bank name<input style={INPUT} value={form.accounts.bank.bankName} onChange={e => acc('bank', 'bankName', e.target.value)} /></label>
        </div>
        <label style={{ ...LBL, marginTop: '12px' }}>IBAN or Raast ID<input style={INPUT} value={form.accounts.bank.number} onChange={e => acc('bank', 'number', e.target.value)} placeholder="PK00XXXX0000000000000000" /></label>
      </fieldset>

      <fieldset style={FIELDSET}>
        <legend style={LEGEND}>Credit / Debit card</legend>
        <label style={LBL}>Payment link (https://…)
          <input style={INPUT} value={form.cardLink} onChange={e => setForm(f => ({ ...f, cardLink: e.target.value }))} placeholder="From your payment gateway (e.g. a Safepay / Easypay / JazzCash link)" />
        </label>
        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '8px', lineHeight: 1.6 }}>
          Card payments need a merchant account with a gateway. Leave this empty until you have a link — the card option stays hidden.
        </div>
      </fieldset>

      <fieldset style={FIELDSET}>
        <legend style={LEGEND}>Monthly goal</legend>
        <div style={GRID2}>
          <label style={LBL}>Running costs per month (PKR)<input style={INPUT} inputMode="numeric" value={form.goalMonthly || ''} onChange={e => setForm(f => ({ ...f, goalMonthly: e.target.value.replace(/\D/g, '') }))} placeholder="e.g. your hosting + domain total" /></label>
          <label style={LBL}>What it covers<input style={INPUT} value={form.goalNote} onChange={e => setForm(f => ({ ...f, goalNote: e.target.value }))} placeholder="Domain, hosting and database" /></label>
        </div>
        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '8px' }}>Leave at 0 to hide the progress bar.</div>
      </fieldset>

      {msg && <div style={{ fontSize: '13px', margin: '0 0 12px', color: msg.startsWith('✓') ? '#3fca7a' : '#f97070' }}>{msg}</div>}
      <button type="submit" disabled={saving} style={{ ...BTN_OK, minHeight: '48px', padding: '0 28px', opacity: saving ? 0.6 : 1 }}>{saving ? 'Saving…' : 'Save settings'}</button>
    </form>
  );
}

function Stat({ label, value, sub, warn }) {
  return (
    <div style={{ background: '#0c0c12', border: `1px solid ${warn ? 'rgba(255,180,50,0.4)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '16px', padding: '14px 16px' }}>
      <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>{label}</div>
      <div style={{ fontSize: '24px', fontWeight: 800, margin: '6px 0 2px', color: warn ? '#ffd27a' : '#fff' }}>{value}</div>
      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{sub}</div>
    </div>
  );
}

const PAGE     = { padding: '2.5rem 1.25rem', fontFamily: "'Inter', sans-serif", color: '#fff', maxWidth: '900px' };
const EYEBROW  = { fontSize: '10px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#1E90FF', marginBottom: '6px' };
const HEADING  = { fontFamily: "'Bebas Neue', sans-serif", fontSize: '2.8rem', textTransform: 'uppercase', lineHeight: 1, margin: 0 };
const TAB      = { minHeight: '40px', padding: '0 16px', borderRadius: '100px', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'inherit' };
const TAB_ON   = { ...TAB, background: 'rgba(30,144,255,0.15)', color: '#fff', borderColor: 'rgba(30,144,255,0.35)' };
const ROW      = { display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', background: '#0c0c12', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px 18px', marginBottom: '10px' };
const BADGE    = { fontSize: '10px', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '3px 10px', borderRadius: '100px', background: 'rgba(30,144,255,0.12)', border: '1px solid rgba(30,144,255,0.3)', color: '#7cc4ff' };
const CODE     = { background: '#131320', padding: '2px 8px', borderRadius: '6px', fontSize: '12px', letterSpacing: '0.04em' };
const LINKBTN  = { background: 'none', border: 'none', color: '#7cc4ff', cursor: 'pointer', fontSize: '12px', padding: '4px 6px', fontFamily: 'inherit' };
const BTN_OK   = { minHeight: '42px', padding: '0 20px', borderRadius: '100px', border: 'none', background: '#1E90FF', color: '#fff', fontSize: '12px', fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' };
const BTN_NO   = { minHeight: '42px', padding: '0 18px', borderRadius: '100px', border: '1px solid rgba(249,112,112,0.35)', background: 'rgba(249,112,112,0.1)', color: '#f97070', fontSize: '12px', fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' };
const BTN_GHOST= { minHeight: '42px', padding: '0 18px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.18)', background: 'transparent', color: 'rgba(255,255,255,0.75)', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' };
const EMPTY    = { padding: '3rem 1rem', textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.4)', border: '1px dashed rgba(255,255,255,0.12)', borderRadius: '16px' };
const ERROR    = { fontSize: '13px', color: '#f97070', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '12px', padding: '12px 14px', marginBottom: '1rem' };
const FIELDSET = { border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '14px 16px 16px', margin: '0 0 14px', background: '#0c0c12' };
const LEGEND   = { fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7cc4ff', padding: '0 8px' };
const LBL      = { display: 'block', fontSize: '10px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' };
const INPUT    = { display: 'block', width: '100%', boxSizing: 'border-box', marginTop: '6px', background: '#131320', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '11px 13px', minHeight: '46px', color: '#fff', fontSize: '16px', fontFamily: 'inherit', outline: 'none', textTransform: 'none', letterSpacing: 'normal', fontWeight: 500 };
const GRID2    = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' };
