/**
 * Convert a 24-hour railway timetable value (HH:mm or HH:mm:ss)
 * into a 12-hour display value. Stored Firestore values are never changed.
 */
export function formatTime12(value) {
  if (value === null || value === undefined) return '--';

  const raw = String(value).trim();
  if (!raw || raw === '--') return '--';

  // Preserve values that are already explicitly in 12-hour format.
  if (/\b(?:AM|PM)\b/i.test(raw)) return raw;

  const match = raw.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) return raw;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  // Allow 24:00 as a common timetable representation of midnight.
  if (hours < 0 || hours > 24 || minutes > 59 || (hours === 24 && minutes !== 0)) {
    return raw;
  }

  const normalizedHours = hours === 24 ? 0 : hours;
  const period = normalizedHours >= 12 ? 'PM' : 'AM';
  const displayHours = normalizedHours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
}
