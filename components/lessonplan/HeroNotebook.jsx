import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { lessons } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

const picks = [lessons[0], lessons[2], lessons[4]];

// The teacher's workspace. It is complete in the server HTML; the writing effect is CSS only and replays on each pick.
export default function HeroNotebook() {
  const [i, setI] = useState(0);
  const x = picks[i];
  const fields = [['Session', '2026-27'], ['Class', `${x.cls} ${x.section}`], ['Subject', x.subject], ['Chapter', x.chapter], ['Planned periods', x.periods], ['Period', '40 min']];
  const lines = [...x.goals.map((g) => g[0]), `Activity: ${x.methods.activity[0]}`, `Check: ${x.goals[0][2]}`];
  return (
    <div className="min-w-0 overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-3.5"><p className="mr-auto font-black">Teacher workspace</p><SampleTag /></div>
      <div role="group" aria-label="Choose a sample lesson" className="grid grid-cols-3 gap-2 px-4 pt-4 sm:px-5">
        {picks.map((p, n) => <button key={p.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-[52px] rounded-xl px-2 text-sm font-bold leading-5 transition ${n === i ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{p.cls}<span className="block text-xs font-semibold">{p.subject}</span></button>)}
      </div>
      <dl className="grid grid-cols-2 gap-x-5 px-5 pt-3 sm:grid-cols-3">
        {fields.map(([k, v]) => <div key={k} className="border-b border-slate-200 py-2"><dt className="text-xs font-semibold text-slate-600">{k}</dt><dd className="min-h-[24px] text-sm font-black leading-6">{v}</dd></div>)}
      </dl>
      <div key={x.id} className="px-5 pb-5 pt-4">
        <p className="flex items-center gap-2 text-sm font-bold text-orange-800"><Sparkles size={16} aria-hidden="true" /> AI draft for the teacher to review <Check size={16} className="ml-auto text-emerald-700" aria-hidden="true" /></p>
        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200"><div className={`${s.fill} h-full bg-[#cc4a10]`} /></div>
        <div className={`${s.sheet} mt-4 min-h-[352px] overflow-hidden rounded-xl pr-3 text-[15px] sm:min-h-[256px]`}>
          <p className="font-black text-slate-950">{x.topic}</p>
          <p className="text-sm font-bold text-orange-800">Learning objectives</p>
          <ol>{lines.map((t, n) => <li key={t} className={s.write} style={{ animationDelay: `${0.35 + n * 0.28}s` }}>{t}</li>)}</ol>
        </div>
      </div>
    </div>
  );
}
