/**
 * Shared donation constants + helpers (pure functions — used by the public page, the admin page and tests).
 *
 * How it works:
 *  - Donors send money with their own app (Easypaisa / JazzCash / NayaPay / bank-Raast) or a card payment link,
 *    then submit the Transaction ID (TID) on /donate.  → Firestore `donations/{method-TID}`  (status "pending")
 *  - You verify the TID against your own wallet history in /admin/donations and press Confirm.
 *    Confirming adds it to the monthly goal bar and (if the donor agreed) to the public supporters wall.
 */
export const SUPPORT_WHATSAPP = '923198550419';
export const MIN_AMOUNT = 50;
export const MAX_AMOUNT = 1000000;
export const PRESET_AMOUNTS = [200, 500, 1000, 2000, 5000];

export const METHODS = [
  { id: 'easypaisa', label: 'Easypaisa',           kind: 'wallet', icon: '📱', hint: 'Send from your Easypaisa app' },
  { id: 'jazzcash',  label: 'JazzCash',            kind: 'wallet', icon: '📱', hint: 'Send from your JazzCash app' },
  { id: 'nayapay',   label: 'NayaPay',             kind: 'wallet', icon: '📲', hint: 'Send to our NayaPay ID' },
  { id: 'bank',      label: 'Bank / Raast',        kind: 'bank',   icon: '🏦', hint: 'Any bank app — IBAN or Raast ID' },
  { id: 'card',      label: 'Credit / Debit Card', kind: 'card',   icon: '💳', hint: 'Visa / Mastercard — secure checkout' },
];
export const METHOD_IDS = METHODS.map(m => m.id);
export const methodLabel = id => METHODS.find(m => m.id === id)?.label || id;

export const DEFAULT_SETTINGS = {
  accounts: {
    easypaisa: { title: '', number: '' },
    jazzcash:  { title: '', number: '' },
    nayapay:   { title: '', number: '' },
    bank:      { title: '', number: '', bankName: '' },
  },
  cardLink: '',
  goalMonthly: 0,
  goalNote: '',
};

/** Fill any missing fields of the saved settings doc with defaults */
export function mergeSettings(raw) {
  const r = raw || {};
  const a = r.accounts || {};
  return {
    accounts: {
      easypaisa: { ...DEFAULT_SETTINGS.accounts.easypaisa, ...(a.easypaisa || {}) },
      jazzcash:  { ...DEFAULT_SETTINGS.accounts.jazzcash,  ...(a.jazzcash  || {}) },
      nayapay:   { ...DEFAULT_SETTINGS.accounts.nayapay,   ...(a.nayapay   || {}) },
      bank:      { ...DEFAULT_SETTINGS.accounts.bank,      ...(a.bank      || {}) },
    },
    cardLink: r.cardLink || '',
    goalMonthly: Number(r.goalMonthly) || 0,
    goalNote: r.goalNote || '',
  };
}

/** A method is only offered to donors once you've filled it in (nothing is shown with made-up details) */
export function isMethodConfigured(settings, id) {
  if (id === 'card') return /^https:\/\//i.test((settings?.cardLink || '').trim());
  return !!(settings?.accounts?.[id]?.number || '').trim();
}

/** "tid 123-ab9" → "123AB9" (the Firestore document ID is built from this) */
export const normalizeTid = raw => String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

/** For card payments where the donor has no reference to enter */
export function randomRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(10);
  (globalThis.crypto || require('crypto').webcrypto).getRandomValues(bytes);
  return 'C' + Array.from(bytes, b => chars[b % chars.length]).join('');
}

/** Bucket key for the monthly goal, e.g. m202611 */
export const monthKey = (d = new Date()) => `m${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`;
export const formatPKR = n => 'Rs ' + Number(n || 0).toLocaleString('en-PK');

/** Returns an error message, or '' when the input is fine */
export function validateInput({ method, amount, tid }) {
  if (!METHOD_IDS.includes(method)) return 'Please choose a payment method.';
  const n = Number(amount);
  if (!Number.isFinite(n) || !Number.isInteger(Math.round(n))) return 'Please enter a valid amount.';
  if (Math.round(n) < MIN_AMOUNT) return `The minimum donation is ${formatPKR(MIN_AMOUNT)}.`;
  if (Math.round(n) > MAX_AMOUNT) return `The maximum online donation is ${formatPKR(MAX_AMOUNT)}. For more, please contact us.`;
  const ref = normalizeTid(tid);
  if (method !== 'card' && ref.length < 4) return 'Please enter the Transaction ID (TID) from your payment confirmation.';
  if (ref.length > 40) return 'That Transaction ID looks too long — please check it.';
  return '';
}

/** Turn the form into { id, data }. `createdAt` is added by the caller as serverTimestamp(). */
export function buildDonation({ method, amount, tid, name, message, phoneLast4, showPublic }) {
  let ref = normalizeTid(tid);
  if (!ref && method === 'card') ref = randomRef();
  return {
    id: `${method}-${ref}`,
    data: {
      method,
      amount: Math.round(Number(amount)),
      tid: ref,
      name: String(name || '').trim().slice(0, 60),
      message: String(message || '').trim().slice(0, 240),
      phoneLast4: String(phoneLast4 || '').replace(/\D/g, '').slice(0, 4),
      showPublic: !!showPublic,
      status: 'pending',
    },
  };
}
