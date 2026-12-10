const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** ISO date "YYYY-MM-DD" -> "14 Oct 2026". Returns '' for empty. */
export function formatDate(iso?: string | null): string {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** ISO time "HH:MM[:SS]" -> "10:30 AM". Returns '' for empty. */
export function formatTime(iso?: string | null): string {
  if (!iso) return '';
  const [hStr, mStr] = iso.split(':');
  let h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return iso;
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, '0')} ${ampm}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Local Date -> "YYYY-MM-DD" (no timezone shift). */
export function dateToIso(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Local Date -> "HH:MM:SS". */
export function timeToIso(d: Date): string {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
}

/** "YYYY-MM-DD" -> local Date (or undefined). */
export function isoToDate(iso?: string | null): Date | undefined {
  if (!iso) return undefined;
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return undefined;
  return new Date(y, m - 1, d);
}

/** "HH:MM:SS" -> local Date today with that time (or undefined). */
export function isoToTimeDate(iso?: string | null): Date | undefined {
  if (!iso) return undefined;
  const [h, m] = iso.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return undefined;
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}
