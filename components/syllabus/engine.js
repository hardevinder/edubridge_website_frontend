// Date and period arithmetic for the planning demos on /ai-syllabus-breakup-school.
// It runs in the visitor's browser. The ERP itself stores the periods and month a teacher enters.
const DAY = 864e5;
export const at = (iso) => new Date(`${iso}T00:00:00Z`).getTime();
export const iso = (t) => new Date(t).toISOString().slice(0, 10);
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const SESSION = [3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2]; // April to March
export const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const show = (s) => (s ? `${Number(s.slice(8))} ${MONTHS[Number(s.slice(5, 7)) - 1]}` : '');
export const showYear = (s) => (s ? `${show(s)} ${s.slice(0, 4)}` : '');

// Sample school calendar. Replace with the school's own dates in real use.
export const sampleEvents = (y) => [
  { from: `${y}-06-01`, to: `${y}-06-30`, type: 'holiday', title: 'Summer vacation' },
  { from: `${y}-08-15`, to: `${y}-08-15`, type: 'holiday', title: 'Independence Day' },
  { from: `${y}-09-14`, to: `${y}-09-23`, type: 'exam', title: 'Half-yearly exam' },
  { from: `${y}-10-02`, to: `${y}-10-02`, type: 'holiday', title: 'Gandhi Jayanti' },
  { from: `${y}-10-19`, to: `${y}-10-24`, type: 'holiday', title: 'Autumn break' },
  { from: `${y}-11-14`, to: `${y}-11-14`, type: 'event', title: 'Annual day' },
  { from: `${y}-12-25`, to: `${y + 1}-01-05`, type: 'holiday', title: 'Winter vacation' },
  { from: `${y + 1}-01-26`, to: `${y + 1}-01-26`, type: 'holiday', title: 'Republic Day' },
  { from: `${y + 1}-02-15`, to: `${y + 1}-03-06`, type: 'exam', title: 'Annual exam' },
];

// Every date from start to end as { d, type, title }. type: work, off, holiday, exam or event.
export function buildDays(start, end, events, marks = {}) {
  const days = [];
  for (let t = at(start); t <= at(end); t += DAY) {
    const d = iso(t);
    const ev = events.find((e) => d >= e.from && d <= e.to);
    const sunday = new Date(t).getUTCDay() === 0;
    const base = sunday ? { type: 'off', title: 'Weekly off' } : ev ? { type: ev.type, title: ev.title } : { type: 'work', title: '' };
    days.push(marks[d] ? { d, type: marks[d], title: 'Marked by you' } : { d, ...base });
  }
  return days;
}

// Spread n weekly periods over Monday to Saturday. Up to six there is one a day; after that some days get two.
const order = [0, 2, 4, 1, 3, 5];
const perDay = (n) => { const a = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i += 1) a[order[i % 6]] += 1; return a; };
export function periodSlots(days, weekly) {
  const load = [...perDay(weekly), 1]; // a Sunday marked as working holds one extra class
  return days.filter((x) => x.type === 'work').flatMap((x) => Array(load[(new Date(at(x.d)).getUTCDay() + 6) % 7] || 0).fill(x.d));
}

// Share the available teaching periods between units, in proportion to their size. Every unit keeps at least one.
export function fitPeriods(units, room) {
  const sum = units.reduce((a, u) => a + u.periods, 0);
  if (room < units.length) return units.map(() => 1);
  const raw = units.map((u) => Math.max(1, (u.periods * room) / sum));
  const out = raw.map(Math.floor);
  const byRest = raw.map((r, i) => [r - out[i], i]).sort((a, b) => b[0] - a[0]);
  let left = room - out.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i += 1, left -= 1) out[byRest[i % out.length][1]] += 1;
  while (left < 0) { const m = out.indexOf(Math.max(...out)); out[m] -= 1; left += 1; }
  return out;
}

// Place each unit, its test and the final revision into real dates, one period after another.
export function schedule(units, periods, slots, revision, tests = 1) {
  let n = 0;
  const take = (label, kind) => { const d = slots[n] || null; n += 1; return { n, d, label, kind }; };
  const rows = units.map((u, i) => {
    const list = Array.from({ length: periods[i] }, (_, k) => take(u.topics[Math.min(u.topics.length - 1, Math.floor((k * u.topics.length) / periods[i]))], 'teach'));
    for (let k = 0; k < tests; k += 1) list.push(take('Unit test', 'test'));
    return { ...u, periods: periods[i], list, from: list[0].d, to: list[list.length - 1].d };
  });
  const rev = Array.from({ length: revision }, () => take('Revision', 'revise'));
  return { rows, rev, needed: n, spare: slots.length - n, finish: slots[n - 1] || null, all: [...rows.flatMap((r) => r.list.map((x) => ({ ...x, unit: r.title }))), ...rev.map((x) => ({ ...x, unit: 'Revision' }))] };
}
