// The ERP's own substitution rules (services/substitutionRules.js), on fictional data for one Wednesday.
import { useMemo, useReducer } from 'react';
import { TODAY, sets } from '../../data/substitution';

export const limits = { day: 6, covers: 2, row: 3, free: 1 };
const grids = Object.fromEntries(Object.entries(sets).map(([k, s]) => [k, s.grid.map((d) => d.split(' ').map((p) => [...p].map(Number)))]));
export const teacherOf = (set, c, sub) => set.teachers.find((t) => t.sub === sub && t.classes.includes(c));
export const lessons = (mode, d = TODAY) => grids[mode][d].flatMap((row, p) => row.map((sub, c) => ({ p, c, sub, t: teacherOf(sets[mode], c, sub).id })));
const cell = (a, b) => a.p === b.p && a.c === b.c;
const grade = (mode, c) => sets[mode].classes[c].replace(/( [AB]|, .*)$/, '');
export const isOut = (out, id, p) => Boolean(out[id] && (out[id].periods === 'all' || out[id].periods.includes(p)));

export function recommend(mode, target, covers, out, lim) {
  const set = sets[mode]; const day = lessons(mode); const n = set.times.length; const rest = covers.filter((x) => !cell(x, target)); const good = []; const no = [];
  for (const t of set.teachers) {
    const regular = new Set(day.filter((x) => x.t === t.id).map((x) => x.p)); const mine = rest.filter((x) => x.t === t.id); const busy = new Set([...regular, ...mine.map((x) => x.p)]);
    let why = ''; if (t.id === target.from) why = 'Original teacher'; else if (busy.has(target.p)) why = 'Already teaching or covering this period'; else if (isOut(out, t.id, target.p)) why = 'Unavailable for this period';
    const next = new Set([...busy, target.p]); let run = 0; let longest = 0; for (let p = 0; p < n; p += 1) { run = next.has(p) ? run + 1 : 0; longest = Math.max(longest, run); }
    if (!why && next.size > lim.day) why = 'Daily teaching limit reached'; if (!why && mine.length + 1 > lim.covers) why = 'Daily substitution limit reached'; if (!why && longest > lim.row) why = 'Too many periods in a row'; if (!why && n - next.size < lim.free) why = 'Required free periods would be lost';
    if (why) { no.push({ t, why }); continue; }
    const week = [0, 1, 2, 3, 4].reduce((a, d) => a + lessons(mode, d).filter((x) => x.t === t.id).length, 0) + mine.length; const same = t.sub === target.sub; const section = same && t.classes.includes(target.c); const near = same && t.classes.some((c) => grade(mode, c) === grade(mode, target.c));
    const fit = section ? 60 : near ? 50 : same ? 40 : 0; const parts = { base: 35, fit, day: -Math.min(20, busy.size * 4), week: -Math.min(12, week * 0.6), past: -Math.min(15, t.recent * 1.5) };
    const score = Math.max(1, Math.min(100, Math.round(Object.values(parts).reduce((a, b) => a + b, 0))));
    good.push({ t, score, parts, fit: section ? 'Same subject and section' : near ? `Same subject and ${mode === 'school' ? 'grade' : 'course'}` : same ? 'Same subject' : 'Available cover', regular: regular.size, covers: mine.length, week, before: target.p > 0 && !busy.has(target.p - 1) });
  }
  good.sort((a, b) => b.score - a.score || a.t.recent - b.t.recent || a.regular - b.regular || a.week - b.week || a.t.name.localeCompare(b.t.name)); return { good, no };
}
/* Hardest period first, recalculated after each choice, as in the ERP. */
export function suggestAll(mode, open, covers, out, lim) {
  const made = [...covers]; let left = [...open]; const unresolved = [];
  while (left.length) { const [x, r] = left.map((y) => [y, recommend(mode, y, made, out, lim)]).sort((a, b) => a[1].good.length - b[1].good.length || a[0].p - b[0].p)[0]; left = left.filter((y) => y !== x); if (r.good[0]) made.push({ ...x, t: r.good[0].t.id, saved: false }); else unresolved.push(x); }
  return { covers: made, unresolved };
}
export const affectedOf = (mode, out) => lessons(mode).filter((x) => isOut(out, x.t, x.p)).map((x) => ({ p: x.p, c: x.c, sub: x.sub, from: x.t }));
const start = (mode) => { const m = sets[mode].main; const other = mode === 'school' ? 9 : 5; const slots = lessons(mode).filter((x) => x.t === other).map((x) => x.p).slice(0, 2); const out = { [other]: { periods: slots, why: 'Training or workshop' } }; const done = suggestAll(mode, affectedOf(mode, out), [], out, limits).covers.map((x) => ({ ...x, saved: true })); const all = { [m]: { periods: 'all', why: 'Absent' }, ...out }; const covers = done.filter((x) => !isOut(all, x.t, x.p)); return { mode, who: m, out: all, covers, lim: limits, cur: null, note: '', seen: {}, log: [], ...{ log: covers.map((x) => ({ ...x, act: 'Assigned' })) } }; };
function reduce(st, a) {
  switch (a.type) {
    case 'mode': return st.mode === a.v ? st : start(a.v);
    case 'reset': return start(st.mode);
    case 'who': return { ...st, who: a.id, cur: null, note: '' };
    case 'cur': return { ...st, cur: a.x, note: '' };
    case 'seen': return { ...st, seen: { ...st.seen, [`${a.x.p}-${a.x.c}`]: true } };
    case 'limit': return { ...st, lim: { ...st.lim, [a.k]: a.v } };
    case 'back': { const out = { ...st.out }; delete out[a.id]; return { ...st, out, covers: st.covers.filter((x) => x.from !== a.id), cur: null, note: 'Marked as available again. The cover for this teacher was removed.' }; }
    case 'out': { // The ERP refuses this while the teacher still holds a cover in those periods.
      const val = { periods: a.periods, why: a.why }; const base = a.fresh ? {} : st.out; const covers = a.fresh ? [] : st.covers; const out = { ...base, [a.id]: val };
      if (covers.some((x) => x.t === a.id && isOut(out, a.id, x.p))) return { ...st, who: a.id, note: 'This teacher is covering a class in those periods. Give that cover to someone else first.' };
      const need = affectedOf(st.mode, out); return { ...st, who: a.id, out, covers: covers.filter((x) => need.some((y) => cell(x, y))), cur: null, note: '' }; }
    case 'give': { const x = a.x; if (!recommend(st.mode, x, st.covers, st.out, st.lim).good.some((g) => g.t.id === a.id)) return { ...st, note: 'That teacher is no longer available for this period.' }; return { ...st, cur: null, note: '', covers: [...st.covers.filter((y) => !cell(x, y)), { p: x.p, c: x.c, sub: x.sub, from: x.from, t: a.id, saved: false }] }; }
    case 'drop': return { ...st, covers: st.covers.filter((y) => !cell(a.x, y)), log: a.x.saved ? [...st.log, { ...a.x, act: 'Cancelled' }] : st.log, note: '' };
    case 'all': { const open = affectedOf(st.mode, st.out).filter((x) => !st.covers.some((y) => cell(x, y))); const r = suggestAll(st.mode, open, st.covers, st.out, st.lim); return { ...st, covers: r.covers, cur: null, note: r.unresolved.length ? `${r.unresolved.length} ${r.unresolved.length === 1 ? 'period has' : 'periods have'} no teacher within the limits.` : 'Draft ready. Check it, then confirm.' }; }
    case 'save': { const fresh = st.covers.filter((x) => !x.saved); return { ...st, covers: st.covers.map((x) => ({ ...x, saved: true })), log: [...st.log, ...fresh.map((x) => ({ ...x, act: 'Assigned' }))], cur: null, note: `${fresh.length} ${fresh.length === 1 ? 'cover' : 'covers'} confirmed. The timetable below has changed.` }; }
    default: return st;
  }
}
export function useCover() {
  const [st, act] = useReducer(reduce, 'school', start);
  const v = useMemo(() => {
    const set = sets[st.mode]; const day = lessons(st.mode); const need = affectedOf(st.mode, st.out).map((x) => ({ ...x, cover: st.covers.find((y) => cell(x, y)) })).sort((a, b) => a.p - b.p || a.c - b.c);
    const load = set.teachers.map((t) => { const mine = day.filter((x) => x.t === t.id); const lost = mine.filter((x) => isOut(st.out, t.id, x.p)).length; const cov = st.covers.filter((x) => x.t === t.id).length; const week = [0, 1, 2, 3, 4].map((d) => lessons(st.mode, d).filter((x) => x.t === t.id).length); return { t, regular: mine.length - lost, lost, covers: cov, free: set.times.length - mine.length - cov, week: week.reduce((a, b) => a + b, 0) - lost + cov, days: week, past: t.recent }; });
    return { set, day, need, load, open: need.filter((x) => !x.cover), drafts: st.covers.filter((x) => !x.saved).length };
  }, [st]);
  return [st, act, v];
}
