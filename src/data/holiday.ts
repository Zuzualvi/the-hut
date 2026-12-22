// Labels for the holiday closures in site.ts (HOLIDAY_CLOSURES), worked out from their dates.
import { HOLIDAY_CLOSURES } from './site';
import { easternToday } from '../scripts/dates';

const date = (ymd: string) => new Date(`${ymd}T12:00:00Z`);
const part = (ymd: string, opts: Intl.DateTimeFormatOptions) => date(ymd).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });

function label(c: { from: string; to: string }) {
  const [day1, day2] = [part(c.from, { weekday: 'short' }), part(c.to, { weekday: 'short' })];
  const [mon1, mon2] = [part(c.from, { month: 'short' }), part(c.to, { month: 'short' })];
  const [d1, d2] = [date(c.from).getUTCDate(), date(c.to).getUTCDate()];
  const single = c.from === c.to;
  return {
    ...c,
    days: single ? day1 : `${day1}–${day2}`, // "Thu–Sat"
    dates: single ? `${mon1} ${d1}` : mon1 === mon2 ? `${mon1} ${d1}–${d2}` : `${mon1} ${d1} – ${mon2} ${d2}`, // "Dec 24–26", "Dec 31 – Jan 2"
  };
}

// Closures still ahead when the site is built. For visitors, the page script also drops each one the day after it ends.
const today = easternToday();
export const HOLIDAYS = HOLIDAY_CLOSURES.filter((c) => c.to >= today)
  .sort((a, b) => a.from.localeCompare(b.from))
  .map(label);
/** The last closed day; the popup and its buttons disappear the day after. */
export const HOLIDAYS_UNTIL = HOLIDAYS.reduce<string | undefined>((last, c) => (!last || c.to > last ? c.to : last), undefined);
