import raw from '../../data/seminars.json';
import type { RadarData, Talk } from './types';

export const data = raw as RadarData;

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Parse YYYY-MM-DD as a local calendar date (never as UTC). */
export function parseDay(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function longDate(d: Date): string {
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function shortDate(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** Monday of the week containing d. */
export function weekStart(d: Date): Date {
  const m = new Date(d);
  m.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return m;
}

export const talks: Talk[] = [...data.events].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

export const talksByDay: Record<string, Talk[]> = {};
for (const t of talks) (talksByDay[t.date] ??= []).push(t);

export const isTba = (t: Talk) => /to be announced/i.test(t.title);

/** Short label for a calendar cell: speaker surname, or the series for special sessions. */
export function cellLabel(t: Talk): string {
  if (t.type === 'conference') return t.series.replace(/^Séminaire\s+/i, '');
  const first = t.speaker.split(',')[0].trim().split(' ');
  return first[first.length - 1];
}

export function placeLine(t: Talk): string {
  const p = data.places[t.place];
  return [p?.name, t.room].filter(Boolean).join(', ');
}

/** First day of every month the data window touches. */
export function windowMonths(): Date[] {
  const from = parseDay(data.window.from);
  const to = parseDay(data.window.to);
  const out: Date[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), 1);
  while (d <= to) {
    out.push(new Date(d));
    d.setMonth(d.getMonth() + 1);
  }
  return out;
}
