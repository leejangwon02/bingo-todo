export function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function formatDateKey(d: Date) {
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  const day = pad2(d.getDate());
  return `${y}-${m}-${day}`;
}

export function parseDateKey(dateKey: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function monthKey(d: Date) {
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  return `${y}-${m}`;
}

export function parseMonthKey(k: string) {
  const [y, m] = k.split("-").map(Number);
  return new Date(y, (m || 1) - 1, 1);
}

export function yearKey(d: Date) {
  return String(d.getFullYear());
}

export function parseYearKey(k: string) {
  const y = Number(k);
  return new Date(y, 0, 1);
}

export function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function endOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export function daysInMonth(d: Date) {
  return endOfMonth(d).getDate();
}

export function addMonths(d: Date, delta: number) {
  return new Date(d.getFullYear(), d.getMonth() + delta, 1);
}

export function addYears(d: Date, delta: number) {
  return new Date(d.getFullYear() + delta, 0, 1);
}

export function weekdayIndexMon0(d: Date) {
  const js = d.getDay();
  return (js + 6) % 7;
}
