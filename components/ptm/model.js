// One small fictional school. Every figure on the page is counted from these rows, so all views agree.
import { TODAY, classes, meetings as base } from '../../data/ptm';
import { students } from '../../data/reportCards';

const hash = (s) => { let h = 2166136261; for (const x of s) h = Math.imul(h ^ x.charCodeAt(0), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822507); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
export const cls = Object.fromEntries(classes.map((x) => [x.id, x]));
const known = {}; for (const [k, x] of Object.entries(students)) { const id = x.cls.replace(' - ', '-'); if (cls[id]) (known[id] ||= {})[x.roll] = { sid: k, name: x.name }; }
export const strength = Object.fromEntries(classes.map((x) => [x.id, Math.max(26 + Math.floor(hash(x.id) * 9), ...Object.keys(known[x.id] || {}).map(Number))]));
const first = 'Aditi Kabir Meher Rohan Simar Naina Yash Ayesha Karan Diya Manav Pari Arnav Riya Danish Gauri Harsh Isha Jatin Kavya Laksh Mahi Neel Ojas Prisha Qasim Ria Samar Trisha Uday Vani Zaid Anvi Bhavik Charu'.split(' ');
const last = 'Sharma Singh Khan Patel Das Kaur Iyer Gupta Joshi Thomas Reddy Bora Ansari Mehta Yadav Rawat Pillai Sethi Naik'.split(' ');
export const student = (id, roll) => known[id]?.[roll] || { name: `${first[(Math.floor(hash(id) * 35) + roll * 11) % 35]} ${last[(Math.floor(hash(`${id}x`) * 19) + roll * 7) % 19]}` };

// att: p present, a absent, e excused, '' pending. act: 0 none, 1 open, 2 closed.
export function fill(m) {
  const past = m.date < TODAY; const live = m.date === TODAY && !m.own; const rows = [];
  m.classes.forEach((id) => {
    const share = past ? 1 : live ? [1, 0.86, 0.62, 0.4, 0.18][Math.floor(hash(`${m.id}${id}s`) * 5)] : 0; const base = 0.74 + hash(`${id}p`) * 0.16 + (m.session === '2026-27' ? 0.03 : 0);
    for (let r = 1; r <= strength[id]; r += 1) {
      const k = `${m.id}|${id}|${r}`; const row = { id, r, att: '', fb: false, scan: false, act: 0 };
      if (r <= Math.round(strength[id] * share)) { const v = hash(k); row.att = v < base ? 'p' : v < base + 0.05 ? 'e' : 'a'; if (row.att === 'p') { row.fb = hash(`${k}f`) < (past ? 0.95 : 0.84); if (row.fb) { row.scan = hash(`${k}c`) < 0.86; if (hash(`${k}t`) < 0.34) row.act = hash(`${k}o`) < (m.session === '2025-26' ? 1 : past ? 0.72 : 0.05) ? 2 : 1; } } }
      rows.push(row);
    }
  });
  return { ...m, rows };
}
export const initial = () => ({ list: base.map(fill), mine: 0 });
export function reduce(st, a) {
  if (a.t === 'reset') return initial();
  if (a.t === 'add') { const id = `n${st.mine + 1}`; return { mine: st.mine + 1, list: [...st.list, fill({ ...a.m, id, own: true, session: '2026-27' })].sort((x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : 0)) }; }
  if (a.t === 'row') return { ...st, list: st.list.map((m) => (m.id !== a.m ? m : { ...m, rows: m.rows.map((r) => (r.id === a.id && r.r === a.r ? tidy({ ...r, ...a.set }) : r)) })) };
  return st;
}
const tidy = (r) => (r.att === 'p' ? (r.fb ? r : { ...r, act: 0, scan: false }) : { ...r, fb: false, scan: false, act: 0 });

export const state = (m) => (m.date > TODAY ? 'Upcoming' : m.date < TODAY ? 'Completed' : 'Today');
export function pickRows(list, f) {
  return list.filter((m) => (!f.session || m.session === f.session) && (!f.meeting || m.id === f.meeting) && (!f.state || state(m) === f.state)).flatMap((m) => m.rows.filter((r) => { const x = cls[r.id]; return (!f.level || x.level === f.level) && (!f.section || x.section === f.section) && (!f.teacher || x.teacher === f.teacher); }).map((r) => ({ ...r, m })));
}
export function count(rows) {
  const o = { all: rows.length, p: 0, a: 0, e: 0, pend: 0, done: 0, wait: 0, scan: 0, open: 0, closed: 0 };
  for (const r of rows) { if (r.att) o[r.att] += 1; else o.pend += 1; if (r.att === 'p') { if (r.fb) o.done += 1; else o.wait += 1; } if (r.scan) o.scan += 1; if (r.act === 1) o.open += 1; if (r.act === 2) o.closed += 1; }
  o.marked = o.p + o.a + o.e; o.part = o.marked ? (o.p / o.marked) * 100 : null; o.fbp = o.p ? (o.done / o.p) * 100 : null; o.meetings = new Set(rows.map((r) => r.m?.id)).size; o.classes = new Set(rows.map((r) => r.id)).size; return o;
}
export const by = (rows, key) => { const g = new Map(); rows.forEach((r) => { const k = key(r); if (!g.has(k)) g.set(k, []); g.get(k).push(r); }); return [...g].map(([k, v]) => [k, count(v)]); };
export const pct = (v) => (v === null ? 'Not started' : `${Math.round(v)}%`);
const names = 'January February March April May June July August September October November December'.split(' ');
export const day = (iso, short) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${short ? names[m - 1].slice(0, 3) : names[m - 1]} ${y}`; };
export const weekday = (iso) => 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')[new Date(`${iso}T00:00:00Z`).getUTCDay()];
export const clock = (t) => { const [h, m] = t.split(':').map(Number); if (h === 12 && !m) return '12 noon'; return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`; };

/* ---------- one student ---------- */
const small = (t) => t[0].toLowerCase() + t.slice(1);
export const progress = (x) => (x.subjects || []).map((q) => ({ name: q.name, now: q.terms[1], was: q.terms[0], diff: q.terms[1] - q.terms[0] }));
export const attendance = (x, cal) => cal.slice(0, 2).flatMap((t, i) => t.slice(0, i ? 3 : 4).map(([m, n], j) => ({ m, n, here: n - x.away[i][j] })));
// Written rules, not AI: the subject that rose most, the one with the lowest mark, and attendance or homework if either is worth a word.
export function points(x, extra, cal) {
  const out = []; const p = progress(x); const at = attendance(x, cal); const here = at.reduce((n, a) => n + a.here, 0); const all = at.reduce((n, a) => n + a.n, 0);
  if (p.length) { const up = p.filter((q) => q.name !== extra.focus).sort((a, b) => b.diff - a.diff)[0]; const low = p.find((q) => q.name === extra.focus); out.push(['Start with this', `${up.name} rose from ${up.was}% to ${up.now}%. Ask what helped.`, 'term marks']); out.push(['Look at together', `${low.name} went from ${low.was}% to ${low.now}%. Next step: ${small(extra.next)}.`, 'term marks']); } else { out.push(['Start with this', `${extra.win}.`, 'the teacher’s record']); out.push(['Look at together', `Next step: ${small(extra.next)}.`, 'the teacher’s record']); }
  out.push(['Pick up from last time', `On ${extra.last[0]} you agreed: ${small(extra.last[2])}.`, 'the last PTM']);
  if (extra.work[0] / extra.work[1] < 0.85) out.push(['Ask gently', `${extra.work[1] - extra.work[0]} of ${extra.work[1]} homework tasks are not in.`, 'homework']); else out.push(['Say thank you', `${extra.work[0]} of ${extra.work[1]} homework tasks came in, and attendance is ${Math.round((here / all) * 100)}%.`, 'homework and attendance']);
  return out;
}
