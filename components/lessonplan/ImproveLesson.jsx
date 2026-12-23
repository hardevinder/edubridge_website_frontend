import { useState } from 'react';
import { SampleTag } from '../invigilation/ui';
import { improvements } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

// Concept: suggestions beside the plan. The teacher accepts each one, or keeps their own words.
export default function ImproveLesson() {
  const [used, setUsed] = useState([0]);
  const [cur, setCur] = useState(0);
  const all = used.length === improvements.length;
  const flip = (i) => { setCur(i); setUsed((u) => (u.includes(i) ? u.filter((x) => x !== i) : [...u, i])); };
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0 lg:sticky lg:top-28">
        <div className="mb-3 flex flex-wrap items-center gap-3"><p className="mr-auto font-black text-slate-950" role="status">{used.length} of {improvements.length} suggestions used</p><SampleTag concept /></div>
        <div className={`${s.sheet} rounded-xl pb-8 pr-4 text-[15px] shadow-xl`}>
          <p className="font-black text-slate-950">Photosynthesis, Class 8</p>
          {improvements.map(([k, before, after], i) => { const on = used.includes(i); return <p key={k + on} className={`${i === cur ? 'bg-orange-100/70' : ''} ${on ? `${s.write} font-semibold text-slate-950` : 'text-slate-700'}`}>{on ? after : before}</p>; })}
        </div>
        <button type="button" onClick={() => setUsed(all ? [] : improvements.map((_, i) => i))} className="mt-4 min-h-[48px] rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">{all ? 'Show the first version' : 'Show the improved version'}</button>
      </div>
      <ul className="border-b border-slate-200">
        {improvements.map(([k, , after, why], i) => { const on = used.includes(i); return (
          <li key={k} className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 py-4">
            <div className="min-w-[14rem] flex-1"><h3 className="font-black text-slate-950">{k}</h3><p className="leading-7 text-slate-700">{why}</p><p className="text-sm font-semibold leading-6 text-orange-900">Suggested: {after}</p></div>
            <button type="button" aria-pressed={on} aria-label={`Use the suggestion for ${k.toLowerCase()}`} onClick={() => flip(i)} className={`min-h-[44px] w-[112px] rounded-full text-sm font-bold ${on ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200' : 'border border-slate-400 text-slate-900 hover:bg-slate-50'}`}>{on ? 'Used' : 'Use this'}</button>
          </li>
        ); })}
      </ul>
    </div>
  );
}
