import { TODAY, activities, classes, lastYear, pool, sections, sessions, students } from '../../data/healthPe';

export const steps = ['pending', 'recorded', 'submitted', 'verified', 'published'];
export const stageText = { pending: 'Check-up pending', recorded: 'Draft, not submitted', submitted: 'Waiting for verification', verified: 'Verified', published: 'Card published' };
export const reached = (x, stage) => steps.indexOf(x.stage) >= steps.indexOf(stage);
export const day = (d, year) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC', ...(year ? { year: 'numeric' } : {}) });
export const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const sum = (list) => list.reduce((a, b) => a + b, 0);

export const namesOf = (cls, sec) => { const i = sections.findIndex((x) => x[0] === cls && x[1] === sec); return Array.from({ length: 8 }, (_, k) => `${pool[(i * 8 + k) % pool.length]} ${'ABCDGHJKMNPS'[(i * 5 + k) % 12]}.`); };
export const initial = () => ({
  students: students.map((x) => ({ ...x, exam: [...x.exam], family: null })),
  activities: activities.map(([date, title, sport, level, cls, sec, venue, marks, note], i) => ({ id: i + 1, date, title, sport, level, cls, sec, venue, note, done: Boolean(marks), roster: namesOf(cls, sec).map((name, k) => ({ name, mark: marks[k] || '' })) })),
});

export function reducer(st, a) {
  const kid = (f) => ({ ...st, students: st.students.map((x) => (x.id === a.id ? { ...x, ...f(x) } : x)) });
  const act = (f) => ({ ...st, activities: st.activities.map((x) => (x.id === a.id && !x.done ? { ...x, ...f(x) } : x)) });
  switch (a.type) {
    case 'reset': return initial();
    // A check-up can move one step at a time, so a card cannot be published before somebody has verified the record.
    case 'record': return kid((x) => (reached(x, 'submitted') ? {} : { stage: 'recorded', exam: a.exam, note: a.note, date: TODAY, follow: a.exam.includes('Review advised') ? [addDays(TODAY, 14), 'Follow up with the family'] : null }));
    case 'next': return kid((x) => { const i = steps.indexOf(x.stage); if (i < 1 || i > 3) return {}; const stage = steps[i + 1]; return { stage, ...(stage === 'verified' ? { checked: TODAY, history: x.history.some((h) => h[0] === x.date) ? x.history : [[x.date, 'General health screening'], ...x.history] } : {}) }; });
    case 'again': return kid(() => ({ stage: 'pending', exam: Array(4).fill('Not checked'), note: '', date: null, checked: null, follow: null }));
    case 'family': return kid(() => ({ family: 'waiting' }));
    case 'confirm': return kid(() => ({ family: 'verified' }));
    case 'activity': return { ...st, activities: [...st.activities, { id: Math.max(...st.activities.map((x) => x.id)) + 1, note: '', done: false, ...a.activity }] };
    case 'mark': return act((x) => ({ roster: x.roster.map((r) => (r.name === a.name ? { ...r, mark: a.mark } : r)) }));
    case 'all': return act((x) => ({ roster: x.roster.map((r) => ({ ...r, mark: r.mark || 'p' })) }));
    case 'finish': return act((x) => (x.roster.length && x.roster.every((r) => r.mark) ? { done: true } : {}));
    default: return st;
  }
}

// Health figures for a session, up to and including the month at index `upto`.
export function health(st, { session = '2026-27', cls = '', sec = '', upto } = {}) {
  const now = session === '2026-27'; const last = sessions[session].length - 1; const end = upto ?? last;
  const rows = sections.map(([c, s, total, profiles, months, wait], i) => {
    if (!now) { const [t, m] = lastYear[i]; const by = m.slice(0, end + 1); return { c, s, total: t, profiles: t, by, awaiting: 0, cards: sum(by), sent: sum(by) }; }
    const by = months.slice(0, end + 1); const kids = st.students.filter((x) => x.cls === c && x.sec === s && reached(x, 'submitted'));
    for (const x of kids) { const m = (Number(x.date.slice(5, 7)) + 8) % 12; if (m <= end) by[m] += 1; }
    const live = end === last;
    const sent = live ? kids.filter((x) => x.stage === 'submitted').length : 0; const unsent = live ? kids.filter((x) => x.stage === 'verified').length : 0; const awaiting = (live ? wait : 0) + sent;
    return { c, s, total, profiles, by, awaiting, cards: sum(by) - awaiting, sent: sum(by) - awaiting - unsent };
  }).filter((x) => (!cls || x.c === cls) && (!sec || x.s === sec));
  const add = (list) => { const total = sum(list.map((x) => x.total)); const done = sum(list.map((x) => sum(x.by))); return { total, profiles: sum(list.map((x) => x.profiles)), done, pending: total - done, awaiting: sum(list.map((x) => x.awaiting)), cards: sum(list.map((x) => x.cards)), sent: sum(list.map((x) => x.sent)) }; };
  return { ...add(rows), months: sessions[session].slice(0, end + 1).map((m, i) => [m, sum(rows.map((x) => x.by[i] || 0))]), byClass: classes.map((c) => [c, add(rows.filter((x) => x.c === c))]).filter(([, x]) => x.total), bySection: rows.map((x) => [`${x.c} ${x.s}`, add([x])]) };
}

const count = (list, m) => sum(list.map((x) => x.roster.filter((r) => r.mark === m).length));
export function pe(st, f = {}) {
  const list = st.activities.filter((x) => (!f.cls || x.cls === f.cls) && (!f.sport || x.sport === f.sport)); const done = list.filter((x) => x.done); const next = list.filter((x) => !x.done).sort((a, b) => a.date.localeCompare(b.date));
  const took = count(done, 'p'); const all = sum(done.map((x) => x.roster.length));
  return { list, done, next, took, all, excused: count(done, 'e'), absent: count(done, 'n'), rate: pct(took, all), rosters: next.filter((x) => x.roster.length).length };
}
export const group = (done, key) => { const m = new Map(); for (const x of done) { const v = m.get(x[key]) || { n: 0, took: 0, all: 0 }; v.n += 1; v.took += x.roster.filter((r) => r.mark === 'p').length; v.all += x.roster.length; m.set(x[key], v); } return m; };
