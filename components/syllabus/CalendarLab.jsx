import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { MONTHS, SESSION, WEEK, at, buildDays, iso, periodSlots, sampleEvents, show, showYear } from './engine';
import s from '../../styles/Syllabus.module.css';

const Y = 2026;
const types = {
  work: ['Working day', 'bg-white text-slate-950 ring-1 ring-inset ring-slate-300'], holiday: ['Holiday', 'bg-sky-200 text-sky-950'], exam: ['Exam day', 'bg-violet-700 text-white'],
  event: ['School event', 'bg-pink-200 text-pink-950'], off: ['Weekly off', 'bg-slate-200 text-slate-600'],
};
const teach = 'bg-[#cc4a10] text-white'; const revise = 'bg-amber-300 text-amber-950';
const short = { work: 'No class', holiday: 'Holiday', exam: 'Exam', event: 'Event', off: 'Off' };
const paint = [['holiday', 'Holiday'], ['exam', 'Exam'], ['event', 'Event'], ['work', 'Working day']];
const REV = 10;

// Tap a date and see the finish date move. This arithmetic runs on the page, not in the ERP.
export default function CalendarLab() {
  const [marks, setMarks] = useState({});
  const [brush, setBrush] = useState('holiday');
  const [mi, setMi] = useState(4);
  const [weekly, setWeekly] = useState(5);
  const [need, setNeed] = useState(130);
  const calc = (mk) => { const days = buildDays(`${Y}-04-01`, `${Y + 1}-03-31`, sampleEvents(Y), mk); const sl = periodSlots(days, weekly); return { days, sl, end: sl[need - 1], last: sl[need + REV - 1] }; };
  const { days, sl, end, last } = useMemo(() => calc(marks), [marks, weekly, need]); // eslint-disable-line react-hooks/exhaustive-deps
  const before = useMemo(() => calc({}), [weekly, need]); // eslint-disable-line react-hooks/exhaustive-deps
  const target = `${Y + 1}-01-31`;
  const lost = before.sl.filter((d) => d <= target).length - sl.filter((d) => d <= target).length;
  const month = SESSION[mi]; const yr = month < 3 ? Y + 1 : Y;
  const list = days.filter((x) => Number(x.d.slice(5, 7)) - 1 === month);
  const pad = (new Date(at(list[0].d)).getUTCDay() + 6) % 7;
  const used = new Set(sl.slice(0, need)); const rev = new Set(sl.slice(need, need + REV));
  const look = (x) => (x.d === last ? ['Revision ends', revise, 'Ends'] : x.d === end ? ['Syllabus finishes', teach, 'Finish'] : used.has(x.d) ? ['Teaching period', teach, 'Class'] : rev.has(x.d) ? ['Revision', revise, 'Revision'] : [x.title || types[x.type][0], types[x.type][1], short[x.type]]);
  const range = (a, n, type) => Object.fromEntries(Array.from({ length: n }, (_, i) => [iso(at(a) + i * 864e5), type]));
  const cases = [['Rain closes school for 4 days', range(`${Y}-08-18`, 4, 'holiday'), 4], ['Exam starts a week early', range(`${Y}-09-07`, 7, 'exam'), 5], ['Two Sundays used for extra classes', { [`${Y}-11-08`]: 'work', [`${Y}-11-22`]: 'work' }, 7]];
  const count = (t) => days.filter((x) => x.type === t).length;
  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 lg:grid-cols-[1.25fr_.75fr]">
      <div className="p-4 md:p-8">
        <div className="flex items-center justify-between gap-3"><button type="button" aria-label="Previous month" disabled={!mi} onClick={() => setMi(mi - 1)} className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40"><ArrowLeft size={18} /></button><h3 aria-live="polite" className="text-2xl font-black text-slate-950">{MONTHS[month]} {yr}</h3><button type="button" aria-label="Next month" disabled={mi === 11} onClick={() => setMi(mi + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40"><ArrowRight size={18} /></button></div>
        <div role="group" aria-label="Mark dates as" className="mt-4 flex flex-wrap items-center gap-2"><span className="w-full font-bold text-slate-950 sm:w-auto">Tap dates to mark:</span>{paint.map(([k, l]) => <button key={k} type="button" aria-pressed={brush === k} onClick={() => setBrush(k)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${brush === k ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{l}</button>)}</div>
        <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5">
          {WEEK.map((w) => <span key={w} className="pb-1 text-center text-sm font-bold">{w}</span>)}
          {list.map((x, i) => { const [label, tone, cap] = look(x); return <button key={x.d} type="button" style={i ? undefined : { gridColumnStart: pad + 1 }} aria-label={`${show(x.d)}: ${label}`} title={label} onClick={() => setMarks((m) => { const n = { ...m }; if (n[x.d] === brush) delete n[x.d]; else n[x.d] = brush; return n; })} className={`flex h-12 flex-col items-center justify-center rounded-lg text-base font-black leading-none hover:outline hover:outline-2 hover:outline-slate-950 sm:h-[68px] ${tone}`}>{Number(x.d.slice(8))}<span className="mt-1 hidden max-w-full truncate px-1 text-[11px] font-semibold sm:block">{cap}</span></button>; })}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">{[['Teaching period', teach], ['Revision', revise], ...Object.values(types)].map(([l, t]) => <li key={l} className="flex items-center gap-2"><span aria-hidden="true" className={`h-4 w-4 rounded ${t}`} />{l}</li>)}</ul>
      </div>
      <div className="bg-slate-950 p-5 text-white md:p-8">
        <p className="font-bold text-slate-300">The syllabus finishes on</p>
        <p role="status" className="text-4xl font-black leading-tight text-orange-300">{end ? showYear(end) : 'Not this session'}{end !== before.end && <span className="mt-1 block text-base font-bold text-white">Before your changes: {before.end ? showYear(before.end) : 'not this session'}</span>}</p>
        <dl className="mt-4">{[['Working days in the session', count('work')], [`Periods available by ${show(target)}`, sl.filter((d) => d <= target).length], [lost < 0 ? 'Periods gained' : 'Periods lost', Math.abs(lost)]].map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-t border-white/20 py-2.5"><dt>{a}</dt><dd className="font-black tabular-nums">{b}</dd></div>)}</dl>
        <label className="mt-3 block font-bold">Periods a week: {weekly}<input type="range" min="2" max="8" value={weekly} onChange={(e) => setWeekly(Number(e.target.value))} className={s.range} /></label>
        <label className="block font-bold">Teaching periods needed: {need}<input type="range" min="60" max="180" step="5" value={need} onChange={(e) => setNeed(Number(e.target.value))} className={s.range} /></label>
        <p className="mt-3 font-bold">When plans change</p>
        <div className="mt-2 grid gap-2">{cases.map(([l, m, go]) => <button key={l} type="button" onClick={() => { setMarks((p) => ({ ...p, ...m })); setMi(go); }} className="min-h-[48px] rounded-xl bg-white/10 px-4 text-left font-bold hover:bg-white/20">{l}</button>)}</div>
        <button type="button" disabled={!Object.keys(marks).length} onClick={() => setMarks({})} className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4 disabled:invisible"><RotateCcw size={16} aria-hidden="true" /> Undo all changes</button>
      </div>
    </div>
  );
}
