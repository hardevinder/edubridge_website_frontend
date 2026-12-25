import { useMemo, useReducer } from 'react';
import { TODAY, groups, periods, requests, students, week } from '../../data/lectureAttendance';

// P present, A absent, T late, L leave, O on duty. Same rule as the ERP: P, T and O are attended; every mark is in the total.
export const marks = { P: 'Present', A: 'Absent', T: 'Late', L: 'Leave', O: 'On duty' };
export const ATT = 'PTO';
export const groupOf = (id) => groups.find((g) => g.id === id);
export const studentOf = (id) => students.find((s) => s.id === id);
const sections = Object.fromEntries(groups.map((g) => [g.id, students.filter((s) => s.g === g.id)]));
export const sectionOf = (g) => sections[g];
const hash = (...n) => { let h = 2166136261; for (const c of n.join('|')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const off = new Set(['2026-08-28', '2026-09-04', '2026-10-02', '2026-10-19', '2026-10-20', '2026-10-21', '2026-11-24']);
const NOW = 3; // It is 12:15 on the sample Wednesday: three periods are over.
export const keyOf = (g, d, p) => `${g}|${d}|${p}`;
let cache;
/* Every lecture of the term so far, and the marks each register holds. Built once, the same on the server and in the browser. */
export function term() {
  if (cache) return cache; cache = [];
  for (let t = Date.parse('2026-08-03'); t <= Date.parse(TODAY); t += 864e5) {
    const day = new Date(t); const dow = day.getUTCDay() - 1; const d = day.toISOString().slice(0, 10); if (dow < 0 || dow > 4 || off.has(d)) continue;
    for (const g of groups) g.grid[dow].forEach((sub, p) => {
      if (sub === null || (d === TODAY && p >= NOW) || (d < week[0] && hash(g.id, d, p) < 0.1)) return;
      const m = day.getUTCMonth() - 7; const row = sectionOf(g.id).map((s) => { const r = hash(s.id, d, p); const req = requests.find((q) => q.s === s.id && d >= q.from && d <= q.to); if (req) return req.ok ? req.kind : 'A'; const chance = s.base + s.drift * (m - 1.5) - (sub === s.weak ? 0.16 : 0) - (dow === 0 && p === 0 && s.base < 0.85 ? 0.22 : 0); return r < chance ? (r < 0.035 ? 'T' : 'P') : 'A'; });
      cache.push({ key: keyOf(g.id, d, p), g: g.id, d, p, dow, m, sub, row });
    });
  }
  return cache;
}
// Lectures that are over but whose register is still open when the page loads.
export const waiting = [keyOf('bca3', TODAY, 2), keyOf('nur2', TODAY, 1), keyOf('bcom3', TODAY, 2)];
const day0 = { d: TODAY, p: 2, g: 'bca3' };
export const first = { th: 75, saved: {}, ok: requests.filter((r) => r.ok).map((r) => r.id), at: day0, who: 'bca3-3' };
function reduce(s, a) {
  switch (a.type) {
    case 'th': return { ...s, th: a.v };
    case 'open': return { ...s, at: { ...s.at, ...a.at } };
    case 'who': return { ...s, who: a.id };
    case 'save': return { ...s, saved: { ...s.saved, [a.key]: a.row } };
    case 'req': return { ...s, ok: s.ok.includes(a.id) ? s.ok.filter((x) => x !== a.id) : [...s.ok, a.id] };
    case 'reset': return first;
    default: return s;
  }
}
const pc = (a, t) => (t ? Math.round((a / t) * 1000) / 10 : null);
export const percent = (c) => pc(c.a, c.t);
/* The ERP's own formula: lectures in a row that would bring the percentage up to the requirement. */
export const needed = (c, th) => (c.t && percent(c) < th && th < 100 ? Math.max(0, Math.ceil(((th / 100) * c.t - c.a) / (1 - th / 100))) : 0);
export const zone = (v, th) => (v === null ? 'none' : v < th ? 'short' : v < th + 5 ? 'near' : 'ok');
const add = (o, k, st) => { const c = o[k] || (o[k] = { a: 0, t: 0, P: 0, A: 0, T: 0, L: 0, O: 0 }); c.t += 1; c[st] += 1; if (ATT.includes(st)) c.a += 1; };
export const lectureOf = (g, d, p) => { const dow = week.indexOf(d); const sub = groupOf(g).grid[dow]?.[p]; if (sub === null || sub === undefined) return null; const [name, teacher, kind] = groupOf(g).subs[sub]; return { key: keyOf(g, d, p), g, d, p, dow, sub, name, teacher, kind, time: periods[p] }; };
/* All figures on the page are read from the registers here. */
export function derive(st) {
  const by = {}; for (const s of students) by[s.id] = { all: {}, subs: {}, months: {}, kinds: {}, dows: {}, recent: {}, rows: [] };
  const depts = {}; const weeks = {}; const subs = {}; const registers = {};
  const byStudent = new Map(requests.map((r) => [r.s, r]));
  for (const l of term()) {
    let row = st.saved[l.key]; if (!row) { if (waiting.includes(l.key)) continue; row = l.row; }
    const g = groupOf(l.g); const kind = g.subs[l.sub][2]; const list = sectionOf(l.g);
    const fixed = row.map((x, i) => { const q = byStudent.get(list[i].id); return q && !q.ok && st.ok.includes(q.id) && l.d >= q.from && l.d <= q.to && x === 'A' ? q.kind : x; }); registers[l.key] = fixed;
    fixed.forEach((x, i) => { const s = by[list[i].id]; add(s.all, 'x', x); add(s.subs, l.sub, x); add(s.months, l.m, x); add(s.kinds, kind, x); add(s.dows, `${l.dow}${l.p}`, x); add(s.recent, l.d >= '2026-11-09' ? 'now' : 'then', x); s.rows.push([l.d, l.p, l.sub, x]); add(depts, g.dept, x); add(subs, `${l.g}|${l.sub}`, x); add(weeks, `${l.m}`, x); if (l.d === TODAY) add(depts, 'today', x); add(depts, `kind ${kind}`, x); add(depts, 'all', x); });
  }
  const today = groups.flatMap((g) => g.grid[2].map((x, p) => (x === null ? null : lectureOf(g.id, TODAY, p))).filter(Boolean)).map((l) => ({ ...l, state: registers[l.key] ? 'marked' : l.p < NOW ? 'pending' : 'later' }));
  const people = students.map((s) => { const x = by[s.id]; const all = x.all.x; const v = percent(all); return { ...s, ...x, all, v, zone: zone(v, st.th), need: needed(all, st.th) }; });
  return { th: st.th, by: Object.fromEntries(people.map((p) => [p.id, p])), people, depts, weeks, subs, registers, today };
}
export function useStore() { const [st, act] = useReducer(reduce, first); const v = useMemo(() => derive(st), [st]); return [st, act, v]; }
export const dayText = (d, x = {}) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC', ...x });
// A fictional SGPA for the comparison chart: better attendance helps a little, and much else matters.
export const sgpa = (s) => Math.round((5.4 + s.base * 2.4 + (hash('sgpa', s.id) - 0.5) * 2.6) * 100) / 100;
