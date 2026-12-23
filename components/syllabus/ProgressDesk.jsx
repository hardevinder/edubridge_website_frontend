import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { progress, taught } from '../../data/syllabusSample';
import s from '../../styles/Syllabus.module.css';

const st = {
  done: ['Completed', 'bg-emerald-100 text-emerald-950', 'Lesson, worksheet and test are done, and the class reached the target.'], sheet: ['Worksheet needed', 'bg-amber-100 text-amber-950', 'The lesson is taught. No worksheet is linked yet.'],
  test: ['Test needed', 'bg-amber-100 text-amber-950', 'The lesson and worksheet are done. No test is linked yet.'], marks: ['Results pending', 'bg-amber-100 text-amber-950', 'The test is over. The marks are not in yet.'],
  again: ['Needs reinforcement', 'bg-rose-100 text-rose-950', 'The class average is below the target, so the unit stays open.'], part: ['In progress', 'bg-sky-100 text-sky-950', 'Work is linked, but the lesson plan is not completed.'], none: ['Not started', 'bg-slate-100 text-slate-800', 'Nothing is linked to this unit yet.'],
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const doneIn = (l) => l.reduce((a, r) => a + r.units.filter((u) => u[2] === 'done').length, 0);
const all = (l) => l.reduce((a, r) => a + r.units.length, 0);
const classes = [...new Set(progress.map((r) => r.cls))];

// Same drill-down as the ERP tracker: school, class, subject and teacher, unit.
export function Tracker() {
  const [cls, setCls] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(progress[0].id);
  const rows = progress.filter((r) => (!cls || r.cls === cls) && `${r.cls} ${r.subject} ${r.teacher}`.toLowerCase().includes(q.trim().toLowerCase()));
  const Bar = ({ v }) => <span aria-hidden="true" className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-slate-200"><span className={`${s.bar} block h-full bg-emerald-700`} style={{ width: `${v}%` }} /></span>;
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-700 shadow-2xl shadow-black/30">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 md:px-8"><p className="text-lg font-black text-slate-950">Sample Dashboard, end of August</p><SampleTag /></div>
      <div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">{['', ...classes].map((c) => { const l = progress.filter((r) => !c || r.cls === c); const v = pct(doneIn(l), all(l)); return <button key={c || 'all'} type="button" aria-pressed={cls === c} onClick={() => setCls(c)} className={`p-5 text-left ${cls === c ? 'bg-orange-100' : 'bg-white hover:bg-slate-50'}`}><span className="font-bold text-slate-950">{c || 'All classes'}</span><span className="block text-3xl font-black tabular-nums text-slate-950">{v}%</span><span className="text-sm">{doneIn(l)} of {all(l)} units</span><Bar v={v} /></button>; })}</div>
      <div className="p-4 md:p-8">
        <label className="relative block max-w-md"><span className="sr-only">Search by class, subject or teacher</span><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" aria-hidden="true" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Class, subject or teacher" className={`${s.field} !pl-10`} /></label>
        <ul className="mt-4 min-h-[780px]">{rows.map((r) => { const v = pct(doneIn([r]), r.units.length); const on = open === r.id; return <li key={r.id} className="border-t border-slate-200"><h3><button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : r.id)} className="grid min-h-[72px] w-full grid-cols-[1fr_auto_auto] items-center gap-x-4 py-3 text-left hover:bg-slate-50"><span><b className="text-slate-950">{r.cls}, {r.subject}</b><span className="block text-sm">{r.teacher}</span></span><span className="w-20 sm:w-44"><b className="tabular-nums text-slate-950">{v}%</b><Bar v={v} /></span><ChevronDown size={20} className={`transition ${on ? 'rotate-180' : ''}`} aria-hidden="true" /></button></h3><div hidden={!on}><ul className="grid gap-x-8 pb-4 md:grid-cols-2">{r.units.map(([t, m, c]) => <li key={t} className="border-t border-slate-100 py-2.5"><span className="flex flex-wrap items-center gap-2"><b className="flex-1 text-slate-950">{t}</b><span className="text-sm">{m}</span><span className={`rounded-full px-3 py-1 text-xs font-bold ${st[c][1]}`}>{st[c][0]}</span></span><span className="text-sm leading-6">{st[c][2]}</span></li>)}</ul></div></li>; })}{!rows.length && <li className="border-t border-slate-200 py-6">No class, subject or teacher matches.</li>}</ul>
      </div>
    </div>
  );
}

const months = ['Apr', 'May', 'Jul', 'Aug', 'Oct', 'Nov'];
const order = ['Apr', 'May', 'Jul', 'Aug', 'Oct', 'Nov', 'Dec', 'Jan'];
// "Due" follows the planned month, as in the ERP's teacher progress record.
export function DueCheck() {
  const [m, setM] = useState('Aug');
  const upto = order.indexOf(m);
  const rows = progress.map((r) => { const due = r.units.filter((u) => order.indexOf(u[1]) <= upto); const gap = due.filter((u) => !taught(u[2])); const early = r.units.filter((u) => order.indexOf(u[1]) > upto && taught(u[2])); return { ...r, due: due.length, ok: due.length - gap.length, gap, early }; }).sort((a, b) => b.gap.length - a.gap.length);
  const late = rows.reduce((a, r) => a + r.gap.length, 0);
  return (
    <div className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-8">
      <div className="flex flex-wrap items-center gap-2"><div role="group" aria-label="Units planned up to" className="flex flex-wrap items-center gap-2"><span className="mr-1 font-bold text-slate-950">Planned up to</span>{months.map((x) => <button key={x} type="button" aria-pressed={x === m} onClick={() => setM(x)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${x === m ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{x}</button>)}</div><span className="ml-auto"><SampleTag /></span></div>
      <p role="status" className="mt-4 text-lg font-black text-slate-950">{late ? `${late} planned unit${late > 1 ? 's are' : ' is'} not taught yet` : 'Every planned unit is taught'}</p>
      <ul className="mt-3">{rows.map((r) => { const v = pct(r.ok, r.due); return <li key={r.id} className="grid items-center gap-x-6 gap-y-1 border-t border-slate-200 py-3 md:grid-cols-[210px_1fr_250px]"><b className="text-slate-950">{r.cls}, {r.subject}</b><span className="flex items-center gap-3"><span aria-hidden="true" className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200"><span className={`${s.bar} block h-full ${r.gap.length ? 'bg-[#cc4a10]' : 'bg-emerald-700'}`} style={{ width: `${v}%` }} /></span><span className="w-28 text-sm font-bold tabular-nums">{r.ok} of {r.due}, {v}%</span></span><span className={`text-sm font-bold leading-5 ${r.gap.length ? 'text-orange-800' : 'text-emerald-800'}`}>{r.gap.length ? `Behind: ${r.gap.map((u) => u[0]).join(', ')}` : r.early.length ? 'Ahead of schedule' : 'On track'}</span></li>; })}</ul>
    </div>
  );
}
