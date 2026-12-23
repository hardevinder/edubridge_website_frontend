import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { mastery, syllabusUnits } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

// Same rule as the ERP: lesson taught, worksheet, test and results must exist, and the average must reach the target.
function statusOf([taught, sheet, test, avg]) {
  if (!taught && !sheet && !test) return ['Not started', 'bg-slate-200 text-slate-800', 'Teach the lesson and mark the plan completed.'];
  if (!taught) return ['In progress', 'bg-sky-100 text-sky-900', 'Mark the lesson plan completed.'];
  if (!sheet) return ['Worksheet needed', 'bg-amber-100 text-amber-900', 'Give the class a worksheet on this unit.'];
  if (!test) return ['Test needed', 'bg-amber-100 text-amber-900', 'Publish a short test on this unit.'];
  if (avg === null) return ['Results pending', 'bg-amber-100 text-amber-900', 'Evaluate the test.'];
  return avg >= mastery ? ['Completed', 'bg-emerald-100 text-emerald-900', 'This unit is done.'] : ['Needs reinforcement', 'bg-rose-100 text-rose-900', `Re-teach and test again. The target is ${mastery}%.`];
}

export default function SyllabusPlanner() {
  const [units, setUnits] = useState(syllabusUnits);
  const [open, setOpen] = useState('u3');
  const change = (id, i, v) => setUnits((list) => list.map((u) => {
    if (u.id !== id) return u;
    const ev = u.ev.map((x, n) => (n === i ? v : x));
    if (!ev[2]) ev[3] = null; // no test, no results
    return { ...u, ev };
  }));
  const done = units.filter((u) => statusOf(u.ev)[0] === 'Completed').length;
  const pct = Math.round((done / units.length) * 100);
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-200 px-5 py-4 md:px-7">
        <div className="mr-auto"><p className="font-black text-slate-950">Class 8, Science, session 2026-27</p><p className="text-sm text-slate-600">Ms. Rao, sections A and B</p></div>
        <SampleTag />
        <button type="button" onClick={() => setUnits(syllabusUnits)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-bold text-slate-700 hover:bg-slate-100"><RotateCcw size={15} aria-hidden="true" /> Reset</button>
        <div className="w-full"><div className="flex justify-between text-sm font-bold text-slate-900"><span>{done} of {units.length} units completed</span><span className="tabular-nums" role="status">{pct}%</span></div><div aria-hidden="true" className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200"><div className={`${s.bar} h-full bg-[#cc4a10]`} style={{ width: `${pct}%` }} /></div></div>
      </div>
      <ul>
        {units.map((u) => {
          const [label, tone, next] = statusOf(u.ev);
          const on = open === u.id;
          return (
            <li key={u.id} className="border-b border-slate-200 last:border-0">
              <h3><button type="button" aria-expanded={on} aria-controls={`lp-unit-${u.id}`} onClick={() => setOpen(on ? null : u.id)} className="flex min-h-[64px] w-full flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3 text-left hover:bg-slate-50 md:px-7"><b className="min-w-[11rem] flex-1 text-slate-950">{u.unit}</b><span className="text-sm text-slate-600">{u.month}, {u.periods} periods planned</span><span className={`rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{label}</span></button></h3>
              <div id={`lp-unit-${u.id}`} hidden={!on} className="bg-slate-50 px-5 pb-5 pt-2 md:px-7">
                <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
                  {['Lesson completed', 'Worksheet given', 'Test published'].map((t, i) => <label key={t} className="flex min-h-[44px] cursor-pointer items-center gap-2.5 font-semibold text-slate-900"><input type="checkbox" checked={Boolean(u.ev[i])} onChange={(e) => change(u.id, i, e.target.checked ? 1 : 0)} className="h-5 w-5 accent-[#cc4a10]" />{t}</label>)}
                  <label className={`min-w-[190px] flex-1 text-sm font-semibold ${u.ev[2] ? 'text-slate-900' : 'text-slate-500'}`}>Class average: {u.ev[3] === null ? 'not marked yet' : `${u.ev[3]}%`}<input type="range" min="0" max="100" disabled={!u.ev[2]} value={u.ev[3] ?? 0} onChange={(e) => change(u.id, 3, Number(e.target.value))} className="mt-1 block h-11 w-full accent-[#cc4a10]" /></label>
                </div>
                <p className="mt-2 font-semibold text-slate-900"><span className="text-orange-800">Next:</span> {next}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
