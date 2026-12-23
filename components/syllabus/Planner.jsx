import { useEffect, useId, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, ArrowRight, Download, FlaskConical, Minus, Plus, Sparkles } from 'lucide-react';
import { Tabs, panelProps } from '../invigilation/ui';
import { subjects } from '../../data/syllabusSample';
import { track } from '../../utils/track';
import { MONTHS, SESSION, WEEK, at, buildDays, fitPeriods, iso, periodSlots, sampleEvents, schedule, show, showYear } from './engine';
import s from '../../styles/Syllabus.module.css';

const start = { y: 2026, sub: 0, board: 'CBSE', from: '2026-04-01', to: '2027-01-31', units: 8, weekly: 5, mins: 40, revision: 8, buffer: 6, teacher: 'Ms. Rao' };
const tabs = [['annual', 'Annual'], ['month', 'Monthly'], ['week', 'Weekly'], ['unit', 'Chapter-wise'], ['period', 'Period-wise']].map(([id, label]) => ({ id, label }));
const slotsOf = (f) => periodSlots(buildDays(f.from, f.to, sampleEvents(f.y)), f.weekly);
const make = (f) => { const slots = slotsOf(f); const units = subjects[f.sub].units.slice(0, f.units); return { f, slots, units, periods: fitPeriods(units, slots.length - f.revision - f.buffer - units.length) }; };
const kind = { teach: 'bg-[#cc4a10]', test: 'bg-violet-700', revise: 'bg-amber-400' };
const monday = (d) => iso(at(d) - ((new Date(at(d)).getUTCDay() + 6) % 7) * 864e5);
const round = 'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40';

export default function Planner() {
  const uid = useId();
  const [f, setF] = useState(start);
  const [plan, setPlan] = useState(() => make(start));
  const [view, setView] = useState('annual');
  const [busy, setBusy] = useState(false);
  const [wk, setWk] = useState(0);
  const [pick, setPick] = useState(0);
  const reduce = useReducedMotion();
  const { f: g, slots, units, periods } = plan;
  const sub = subjects[g.sub];
  const out = useMemo(() => schedule(units, periods, slots, g.revision), [units, periods, slots, g.revision]);
  const okDates = f.from && f.to && f.from < f.to && f.from >= `${f.y}-04-01` && f.to <= `${f.y + 1}-03-31`;
  const room = okDates ? slotsOf(f).length : 0;
  const enough = room >= f.units * 2 + f.revision + f.buffer;
  useEffect(() => {
    if (!busy) return undefined;
    const t = setTimeout(() => { setPlan(make(f)); setWk(0); setPick(0); setBusy(false); }, reduce ? 80 : 800);
    return () => clearTimeout(t);
  }, [busy, f, reduce]);
  const put = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const bump = (i, n) => setPlan((p) => ({ ...p, periods: p.periods.map((x, j) => (j === i ? Math.max(1, x + n) : x)) }));

  const dated = out.all.filter((x) => x.d);
  const weeks = [...new Set(dated.map((x) => monday(x.d)))];
  const week = weeks[Math.min(wk, weeks.length - 1)];
  const byMonth = SESSION.map((m) => [m, dated.filter((x) => Number(x.d.slice(5, 7)) - 1 === m)]);
  const day0 = at(`${g.y}-04-01`); const span = at(`${g.y + 1}-03-31`) - day0;
  const x = (d) => ((at(d) - day0) / span) * 100;
  const csv = () => {
    const rows = [['Unit', 'Topics', 'Learning objective', 'Teaching periods', 'Unit test periods', 'Planned start', 'Planned finish', 'Teacher'], ...out.rows.map((r) => [r.title, r.topics.join('; '), r.goal, r.periods, 1, r.from || '', r.to || '', g.teacher]), ['Revision', '', '', g.revision, '', out.rev[0]?.d || '', out.rev.at(-1)?.d || '', g.teacher]];
    const safe = (v) => { const t = String(v); return `"${(/^[=+\-@]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`; }; // spreadsheet-safe
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([`\ufeff${rows.map((r) => r.map(safe).join(',')).join('\n')}`], { type: 'text/csv' }));
    a.download = 'sample-syllabus-plan.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    track('syllabus_plan_csv');
  };
  const lab = (k, label, el) => <div><label htmlFor={uid + k} className="mb-1 block text-sm font-bold text-slate-100">{label}</label>{el}</div>;
  const sel = (k, label, opts, num = true) => lab(k, label, <select id={uid + k} value={f[k]} onChange={(e) => put(k, num ? Number(e.target.value) : e.target.value)} className={s.field}>{opts.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{t}</option>; })}</select>);
  const date = (k, label) => lab(k, label, <input id={uid + k} type="date" required min={`${f.y}-04-01`} max={`${f.y + 1}-03-31`} value={f[k]} onChange={(e) => put(k, e.target.value)} className={s.field} />);
  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 lg:grid-cols-[340px_minmax(0,1fr)]">
      <form className="space-y-4 bg-slate-950 p-5 text-white md:p-7" onSubmit={(e) => { e.preventDefault(); if (enough && !busy) { setBusy(true); track('syllabus_plan_generate', { subject: subjects[f.sub].id }); } }}>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold"><FlaskConical size={13} aria-hidden="true" /> Interactive Product Demo</p>
        {sel('sub', 'Class and subject', subjects.map((q, i) => [i, `${q.cls} - ${q.name}`]))}
        <div className="grid grid-cols-2 gap-3">
          {lab('y', 'Session', <select id={`${uid}y`} value={f.y} onChange={(e) => { const y = Number(e.target.value); setF((p) => ({ ...p, y, from: `${y}-04-01`, to: `${y + 1}-01-31` })); }} className={s.field}><option value={2026}>2026-27</option><option value={2027}>2027-28</option></select>)}
          {sel('board', 'Board', ['CBSE', 'CISCE', 'State board'], false)}
          {date('from', 'Start date')}{date('to', 'Finish syllabus by')}
          {sel('units', 'Chapters', [4, 5, 6, 7, 8])}{sel('weekly', 'Periods a week', [2, 3, 4, 5, 6, 7, 8])}
          {sel('mins', 'Minutes a period', [30, 35, 40, 45, 60])}{sel('revision', 'Revision periods', [0, 4, 8, 12, 16])}
          {sel('buffer', 'Spare periods', [0, 3, 6, 10, 15])}{lab('teacher', 'Teacher', <input id={`${uid}teacher`} value={f.teacher} maxLength={30} onChange={(e) => put('teacher', e.target.value)} className={s.field} />)}
        </div>
        <p role="status" className={`rounded-xl px-4 py-3 text-sm font-bold leading-6 ${okDates && enough ? 'bg-white/10' : 'bg-amber-200 text-amber-950'}`}>{!okDates ? 'Choose a start and finish date inside the session.' : enough ? `${room} periods are available after Sundays, holidays and exams.` : `Only ${room} periods are available. Choose a later finish date or fewer chapters.`}</p>
        <button type="submit" aria-disabled={!enough || busy} className="btn-primary w-full aria-disabled:opacity-60"><Sparkles size={18} aria-hidden="true" /> {busy ? 'Preparing the plan' : 'Generate Syllabus Breakup'}</button>
      </form>
      <div className={`min-w-0 p-4 transition-opacity md:p-8 ${busy ? 'opacity-30' : ''}`} aria-busy={busy}>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-2xl font-black text-slate-950">{sub.cls} {sub.name}, {g.y}-{String(g.y + 1).slice(2)}</h3><p>{g.board}. {g.teacher || 'No teacher named'}. {out.needed} periods, {Math.round((out.needed * g.mins) / 60)} hours.</p></div><button type="button" onClick={csv} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-950 hover:bg-slate-50"><Download size={16} aria-hidden="true" /> Save this plan (CSV)</button></div>
        <p role="status" className={`mt-3 font-bold ${out.spare < 0 ? 'text-rose-800' : 'text-emerald-800'}`}>{out.spare < 0 ? <><AlertTriangle size={17} className="mr-1 inline" aria-hidden="true" />{out.spare === -1 ? '1 period does' : `${-out.spare} periods do`} not fit before {show(g.to)}. Reduce a chapter.</> : `Finishes ${showYear(out.finish)}, with ${out.spare} periods to spare.`}</p>
        <div className="mt-4"><Tabs tabs={tabs} value={view} onChange={setView} label="Plan view" idBase="sy-plan" /></div>
        <div {...panelProps('sy-plan', view)} className="mt-4 min-h-[470px]">
          {view === 'annual' && <div className={s.pop}>
            <div aria-hidden="true" className="ml-0 grid grid-cols-12 text-center text-xs font-bold sm:ml-[190px]">{SESSION.map((m) => <span key={m}>{MONTHS[m]}</span>)}</div>
            <ul className="mt-1">{[...out.rows, ...(out.rev.length ? [{ title: 'Revision', periods: out.rev.length, from: out.rev[0].d, to: out.rev.at(-1).d, rev: true }] : [])].map((r) => <li key={r.title} className="grid items-center gap-x-3 border-t border-slate-200 py-2.5 sm:grid-cols-[178px_1fr]"><span className="leading-5"><b className="text-slate-950">{r.title}</b><span className="block text-sm">{r.from ? `${show(r.from)} to ${r.to ? show(r.to) : 'after the target'}` : 'After the target date'}</span></span><span aria-hidden="true" className="relative mt-1.5 block h-7 rounded bg-slate-100 sm:mt-0">{r.from && <span className={`${s.bar} absolute inset-y-0 rounded ${r.rev ? 'bg-amber-400' : 'bg-[#cc4a10]'}`} style={{ left: `${x(r.from)}%`, width: `${Math.max(1.5, x(r.to || g.to) - x(r.from))}%` }} />}</span></li>)}</ul>
          </div>}
          {view === 'month' && <ul className={s.pop}>{byMonth.filter(([, l]) => l.length).map(([m, l]) => { const names = [...new Set(l.map((q) => q.unit))]; return <li key={m} className="grid grid-cols-[3.2rem_1fr] gap-3 border-t border-slate-200 py-3 sm:grid-cols-[4rem_1fr_auto]"><b className="text-lg text-orange-800">{MONTHS[m]}</b><span className="leading-6 text-slate-950">{names.map((n) => `${n} (${l.filter((q) => q.unit === n).length})`).join(', ')}</span><b className="col-start-2 sm:col-start-3">{l.length} periods</b></li>; })}</ul>}
          {view === 'week' && week && <div>
            <div className="flex items-center justify-between gap-3"><button type="button" aria-label="Previous week" disabled={!wk} onClick={() => setWk(wk - 1)} className={round}><ArrowLeft size={18} /></button><p role="status" className="text-center font-black text-slate-950">Teaching week {Math.min(wk, weeks.length - 1) + 1} of {weeks.length}<span className="block text-sm font-semibold">From {showYear(week)}</span></p><button type="button" aria-label="Next week" disabled={wk >= weeks.length - 1} onClick={() => setWk(wk + 1)} className={round}><ArrowRight size={18} /></button></div>
            <ul key={week} className={`${s.pop} mt-4`}>{WEEK.slice(0, 6).map((n, i) => { const d = iso(at(week) + i * 864e5); const l = dated.filter((q) => q.d === d); return <li key={n} className="grid min-h-[60px] grid-cols-[5rem_1fr] items-center gap-3 border-t border-slate-200 py-2"><span><b className="block text-slate-950">{n}</b><span className="text-sm">{show(d)}</span></span><span className="space-y-1">{l.length ? l.map((q) => <span key={q.n} className="flex items-center gap-2 leading-6"><span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-sm ${kind[q.kind]}`} /><span><b className="text-slate-950">{q.unit}</b>{q.kind !== 'revise' && `, ${q.label.toLowerCase()}`}</span></span>) : <span className="text-slate-600">No {sub.name} period</span>}</span></li>; })}</ul>
          </div>}
          {view === 'unit' && <ul className={s.pop}>{out.rows.map((r, i) => <li key={r.title} className="grid gap-x-5 gap-y-2 border-t border-slate-200 py-3.5 sm:grid-cols-[1fr_auto]"><div><b className="text-lg text-slate-950">{i + 1}. {r.title}</b><p className="leading-6">{r.topics.join(', ')}</p><p className="mt-1 text-sm leading-6"><b className="text-slate-950">Objective:</b> {r.goal}.</p><p className="text-sm font-semibold text-orange-800">{r.to ? `${show(r.from)} to ${show(r.to)}` : 'Runs past the target date'}. Planned, with one unit test.</p></div><div className="flex items-center gap-2"><button type="button" aria-label={`One period less for ${r.title}`} disabled={r.periods <= 1} onClick={() => bump(i, -1)} className={round}><Minus size={17} /></button><b className="w-20 text-center leading-5 tabular-nums text-slate-950">{r.periods}<span className="block text-xs font-semibold">periods</span></b><button type="button" aria-label={`One period more for ${r.title}`} onClick={() => bump(i, 1)} className={round}><Plus size={17} /></button></div></li>)}</ul>}
          {view === 'period' && <div className={s.pop}><label htmlFor={`${uid}pick`} className="mb-1 block text-sm font-bold text-slate-950">Chapter</label><select id={`${uid}pick`} value={pick} onChange={(e) => setPick(Number(e.target.value))} className={`${s.field} max-w-sm`}>{out.rows.map((r, i) => <option key={r.title} value={i}>{r.title}</option>)}</select><ol className="mt-4 sm:columns-2 sm:gap-8">{out.rows[Math.min(pick, out.rows.length - 1)].list.map((q, i) => <li key={q.n} className="flex break-inside-avoid items-center gap-3 border-t border-slate-200 py-2.5"><b className={`grid h-9 w-9 shrink-0 place-items-center rounded-md text-sm text-white ${kind[q.kind]}`}>{i + 1}</b><span className="flex-1 leading-5 text-slate-950">{q.label}</span><span className="text-sm">{q.d ? show(q.d) : 'No date left'}</span></li>)}</ol></div>}
        </div>
      </div>
    </div>
  );
}
