import { useMemo, useReducer } from 'react';
import { NOW, sets } from '../../data/onlineClasses';

export const clock = (m) => { const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
export const stateOf = (x) => { if (x.off) return 'cancelled'; if (x.d < NOW.d || (x.d === NOW.d && x.m + x.len <= NOW.m)) return 'completed'; return x.d === NOW.d && x.m <= NOW.m ? 'live' : 'upcoming'; };
const fresh = (mode) => sets[mode].items.map(([d, m, len, g, t, title, kind], i) => ({ id: i + 1, d, m, len, g, t, title, kind, test: i % 3 === 1 }));
const blank = { g: 0, t: 0, title: '', d: 3, m: 960, len: 40, kind: 'Lesson', wait: true, mute: true, rec: 'none', test: false };
const start = (mode) => ({ mode, items: fresh(mode), form: { ...blank, title: mode === 'school' ? 'Doubts from chapter 6' : 'Doubts from unit 3', len: mode === 'school' ? 40 : 50 }, open: 5, edit: null, note: '', last: null });
/* The same checks as the ERP: a title, at least ten minutes, a time still to come, and not the same class twice. */
export const problem = (st) => { const f = st.form; if (!f.title.trim()) return 'Add a title for the class.'; if (!Number.isInteger(f.len) || f.len < 10) return 'A class is at least 10 minutes long.'; if (f.d < NOW.d || (f.d === NOW.d && f.m <= NOW.m)) return 'Choose a time that is still to come.'; if (st.items.some((x) => !x.off && x.id !== st.edit && x.t === f.t && x.d === f.d && x.m === f.m && x.title === f.title.trim())) return 'This online class has already been scheduled.'; return ''; };
function reduce(st, a) {
  switch (a.type) {
    case 'mode': return a.v === st.mode ? st : start(a.v);
    case 'reset': return start(st.mode);
    case 'set': return { ...st, form: { ...st.form, ...a.v }, note: '' };
    case 'open': return { ...st, open: a.id };
    case 'save': { const p = problem(st); if (p) return { ...st, note: p, bad: true }; const id = st.edit || Math.max(...st.items.map((x) => x.id)) + 1; const row = { ...st.form, title: st.form.title.trim(), id }; return { ...st, items: st.edit ? st.items.map((x) => (x.id === id ? row : x)) : [...st.items, row], open: id, last: id, edit: null, bad: false, note: st.edit ? 'Class changed. In the ERP, the Zoom meeting changes too and families get an alert.' : 'Class added to the sample calendar. No Zoom meeting was created.' }; }
    case 'edit': { const x = st.items.find((y) => y.id === a.id); return { ...st, edit: a.id, note: '', form: { ...blank, ...x } }; }
    case 'cancel': return { ...st, items: st.items.map((x) => (x.id === a.id ? { ...x, off: true } : x)), last: a.id, edit: null, bad: false, note: 'Class cancelled.' };
    default: return st;
  }
}
export function useOnline() {
  const [st, act] = useReducer(reduce, 'school', start);
  const v = useMemo(() => { const set = sets[st.mode]; const items = [...st.items].sort((a, b) => a.d - b.d || a.m - b.m).map((x) => ({ ...x, state: stateOf(x), teacher: set.teachers[x.t], group: set.groups[x.g] })); return { set, items, today: items.filter((x) => x.d === NOW.d), live: items.find((x) => x.state === 'live'), next: items.filter((x) => x.state === 'upcoming'), done: items.filter((x) => x.state === 'completed') }; }, [st.mode, st.items]);
  return [st, act, v];
}
