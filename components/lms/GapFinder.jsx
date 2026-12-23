import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { cycle, topicResults } from '../../data/lms';
import s from '../../styles/Lms.module.css';

// Moving the target changes which topics need work and who needs help with them.
export default function GapFinder() {
  const [goal, setGoal] = useState(60);
  const [open, setOpen] = useState(2);
  const weak = topicResults.filter((t) => t.avg < goal);
  const cur = topicResults[open];
  const gap = cur.avg < goal;
  return (
    <div>
      <div className="grid overflow-hidden rounded-3xl bg-white text-slate-700 shadow-2xl shadow-black/30 lg:grid-cols-[1.3fr_.7fr]">
        <div className="p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Photosynthesis test, Class 8 A</h3><SampleTag /></div>
          <label className="mt-4 block font-bold text-slate-950">Target class average: {goal}%<input type="range" min="40" max="90" step="5" value={goal} onChange={(e) => setGoal(Number(e.target.value))} className={s.range} /></label>
          <ul>{topicResults.map((t, i) => { const low = t.avg < goal; return <li key={t.t}><button type="button" aria-pressed={i === open} onClick={() => setOpen(i)} className={`w-full rounded-xl px-3 py-3 text-left ${i === open ? 'bg-orange-50' : 'hover:bg-slate-50'}`}><span className="flex justify-between gap-3 font-bold text-slate-950"><span>{t.t}</span><span className="tabular-nums">{t.avg}%{low && <span className="ml-2 text-orange-800">below target</span>}</span></span><span aria-hidden="true" className="relative mt-2 block h-4 rounded-full bg-slate-200"><span className={`${s.bar} block h-full rounded-full ${low ? 'bg-[#cc4a10]' : 'bg-slate-700'}`} style={{ width: `${t.avg}%` }} /><span className="absolute -bottom-1 -top-1 w-[3px] bg-slate-950" style={{ left: `${goal}%` }} /></span></button></li>; })}</ul>
          <p role="status" className="mt-3 px-3 font-semibold">{weak.length ? `${weak.length} topic${weak.length > 1 ? 's' : ''} to act on` : 'Every topic is at or above the target'}</p>
        </div>
        <div className="bg-orange-50 p-5 md:p-8" aria-live="polite">
          <p className="font-bold text-orange-800">{gap ? 'Needs another look' : 'On target'}</p><h3 className="mt-1 text-xl font-black text-slate-950">{cur.t}</h3>
          <p className="mt-4 font-bold text-slate-950">Students to support</p><ul className="mt-1.5 flex flex-wrap gap-2">{cur.low.map((n) => <li key={n} className="rounded-lg bg-white px-3 py-2 font-semibold">{n}</li>)}</ul>
          <p className="mt-5 leading-7">{gap ? 'Re-teach this topic, give a short worksheet and test it again.' : 'The class can move on. These students may need a little practice.'}</p>
          <a href="#worksheets" className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-5 font-bold text-white hover:bg-slate-800">Make a worksheet <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3 lg:grid-cols-6">{cycle.map(([t, x], i) => <li key={t} className="border-t-4 border-orange-500 pt-3"><b className="text-lg text-white">{t}</b><span className="block leading-6 text-slate-300">{x}</span>{i === cycle.length - 1 && <span className="mt-1 block font-bold text-orange-300">Then begin again</span>}</li>)}</ol>
    </div>
  );
}
