import { useState } from 'react';
import { samples, student } from '../../data/smartCampus';
import { SampleTag } from '../invigilation/ui';

const tone = { Positive: 'bg-emerald-100 text-emerald-900', Developmental: 'bg-sky-100 text-sky-900', Concern: 'bg-amber-100 text-amber-900' };

export default function RemarkDemo() {
  const [i, setI] = useState(0);
  const [shared, setShared] = useState(false);
  const r = samples[i];
  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/10 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-lg font-black text-slate-950">Observation for {student.name}</p><SampleTag /></div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Tone of the observation">{samples.map((x, n) => <button key={x.tone} type="button" aria-pressed={n === i} onClick={() => { setI(n); setShared(false); }} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${n === i ? 'bg-[#cc4a10] text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{x.tone}</button>)}</div>
      <p className="mt-5 text-sm font-bold text-slate-600">{r.category}</p>
      <p className="mt-1 min-h-[5.25rem] text-lg leading-7 text-slate-950">{r.text}</p>
      <label className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-3 border-t border-slate-200 pt-4 font-bold text-slate-900"><input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} className="h-5 w-5 accent-[#cc4a10]" /> Share with student and parent</label>
      <div className="mt-5 rounded-2xl bg-slate-100 p-4" aria-live="polite">
        <p className="text-sm font-bold text-slate-600">In the parent’s app</p>
        {shared
          ? <p className="mt-2 leading-7 text-slate-950"><span className={`mr-2 rounded-full px-2.5 py-1 text-xs font-bold ${tone[r.tone]}`}>{r.tone}</span>{r.text}</p>
          : <p className="mt-2 leading-7 text-slate-700">Nothing yet. This observation is visible to staff only.</p>}
      </div>
    </div>
  );
}
