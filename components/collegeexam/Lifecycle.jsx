import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { SampleTag, usePlayThrough } from '../invigilation/ui';
import { lifecycle } from '../../data/collegeExam';
import s from '../../styles/CollegeExam.module.css';

export default function Lifecycle() {
  const { step, playing, go, toggle } = usePlayThrough(lifecycle.length, 2600);
  const [name, who, text, rows] = lifecycle[step];
  const nav = 'grid h-12 w-12 place-items-center rounded-full border-2 border-slate-950 text-slate-950 disabled:opacity-30';
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <ol className="grid self-start sm:grid-cols-2 sm:gap-x-8">{lifecycle.map(([t, w], i) => (
        <li key={t} className="border-t border-slate-300"><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)} className={`flex min-h-[58px] w-full items-center gap-4 px-2 text-left ${i === step ? 'bg-orange-200' : 'hover:bg-orange-100'}`}><b className={`w-6 text-right tabular-nums ${i <= step ? 'text-orange-800' : 'text-slate-500'}`}>{i + 1}</b><span><b className="block leading-5 text-slate-950">{t}</b><span className="text-sm">{w}</span></span></button></li>))}</ol>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div key={step} className={`${s.pop} rounded-3xl bg-slate-950 p-6 text-slate-200 md:p-8`}>
          <div className="flex items-center justify-between gap-3"><p className="font-bold text-orange-300">{who}</p><SampleTag dark /></div>
          <h3 className="mt-2 text-3xl font-black text-white">{name}</h3><p className="mt-3 min-h-[5.25rem] leading-7">{text}</p>
          <dl className="mt-5">{rows.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-4 border-t border-white/20 py-3"><dt>{k}</dt><dd className="font-black text-white">{v}</dd></div>)}</dl>
        </div>
        <div className="mt-5 flex items-center gap-3"><button type="button" aria-label="Previous stage" disabled={!step} onClick={() => go(step - 1)} className={nav}><ArrowLeft size={19} aria-hidden="true" /></button><button type="button" aria-label="Next stage" disabled={step === lifecycle.length - 1} onClick={() => go(step + 1)} className={nav}><ArrowRight size={19} aria-hidden="true" /></button><button type="button" onClick={toggle} className="inline-flex min-h-[48px] items-center gap-2 px-3 font-bold text-orange-800 underline underline-offset-4">{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}{playing ? 'Pause' : 'Play all 14 stages'}</button></div>
      </div>
    </div>
  );
}
