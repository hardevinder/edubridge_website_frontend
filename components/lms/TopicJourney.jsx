import { ArrowLeft, ArrowRight, Check, Pause, Play } from 'lucide-react';
import { SampleTag, usePlayThrough } from '../invigilation/ui';
import { journey, topic } from '../../data/lms';
import s from '../../styles/Lms.module.css';

const btn = 'inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 font-bold';

// One topic followed through ten steps. Everything collected so far stays attached to it.
export default function TopicJourney() {
  const { step, playing, go, toggle } = usePlayThrough(journey.length, 1900);
  const cur = journey[step];
  return (
    <div>
      <ol className={s.line}>{journey.map((j, i) => <li key={j.t}><button type="button" aria-pressed={i === step} onClick={() => go(i)}><i aria-hidden="true">{i < step ? <Check size={18} strokeWidth={3} /> : i + 1}</i><span className={`text-sm leading-5 ${i === step ? 'font-black text-slate-950' : 'font-semibold text-slate-700'}`}>{j.t}</span></button></li>)}</ol>
      <div className="mt-8 grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-orange-950/10 lg:grid-cols-[1.1fr_.9fr]">
        <div className="p-6 md:p-9">
          <p className="inline-flex flex-wrap gap-x-2 rounded-lg bg-orange-100 px-3 py-1.5 font-bold text-orange-900">{topic.cls}<span aria-hidden="true">/</span>{topic.subject}<span aria-hidden="true">/</span>{topic.name}</p>
          <div key={step} className={`${s.pop} min-h-[190px]`} aria-live={playing ? 'off' : 'polite'}>
            <h3 className="mt-5 text-3xl font-black text-slate-950">{cur.t}</h3><p className="mt-2 max-w-lg text-lg leading-8 text-slate-700">{cur.x}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{cur.show.map((x) => <li key={x} className="rounded-xl bg-slate-100 px-4 py-2.5 font-bold text-slate-900">{x}</li>)}</ul>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={toggle} className={`${btn} bg-slate-950 text-white hover:bg-slate-800`}>{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {playing ? 'Pause' : 'Follow the topic'}</button>
            <button type="button" aria-label="Previous step" disabled={step === 0} onClick={() => go(step - 1)} className={`${btn} bg-slate-100 text-slate-900 hover:bg-slate-200 disabled:opacity-40`}><ArrowLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Next step" disabled={step === journey.length - 1} onClick={() => go(step + 1)} className={`${btn} bg-slate-100 text-slate-900 hover:bg-slate-200 disabled:opacity-40`}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="bg-slate-950 p-6 text-white md:p-9">
          <div className="flex items-start justify-between gap-3"><p className="text-lg font-black leading-6">Already filled in for the next step</p><SampleTag dark /></div>
          <ul className="mt-5 grid grid-cols-2 gap-x-6">{journey.map((j, i) => <li key={j.t} className={`flex min-h-[44px] items-center gap-2 border-t border-white/15 py-2 text-sm leading-5 ${i <= step ? 'font-bold text-white' : 'text-slate-400'}`}>{i <= step && <Check size={15} className="shrink-0 text-orange-300" aria-hidden="true" />}{j.carry}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
