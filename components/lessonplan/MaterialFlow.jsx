import { ArrowDown, FileText, Pause, Play } from 'lucide-react';
import { usePlayThrough } from '../invigilation/ui';
import { lessons, materialSteps } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

const x = lessons[0];

// One picture per step: the page is read, the plan is written, the teacher corrects it, the week is saved.
function Picture({ step }) {
  if (step < 2) return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-lg bg-white p-6 shadow-xl">
      <p className="flex items-center gap-2 font-black text-slate-950"><FileText size={18} className="text-orange-700" aria-hidden="true" /> Chapter 5.pdf, page 2</p>
      <div className="relative mt-3 space-y-3 text-[15px] leading-7 text-slate-700">
        <p className={step === 1 ? 'bg-orange-100' : ''}>Leaves are the kitchen of the plant. They need sunlight, water and carbon dioxide.</p>
        <p className={step === 1 ? 'bg-orange-100' : ''}>The green pigment, chlorophyll, captures the energy of sunlight.</p>
        <p>Some plants do not have chlorophyll and depend on others for food.</p>
        {step === 1 && <span className={s.read} aria-hidden="true" />}
      </div>
    </div>
  );
  if (step === 4) return (
    <div className="mx-auto w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><p className="font-black text-slate-950">Class 8 A, this week</p>{[['Mon', 'What a plant needs'], ['Wed', 'What a plant needs'], ['Fri', 'Testing a leaf for starch']].map(([d, t], i) => <p key={d} className={`${s.pop} mt-3 flex gap-4 rounded-lg px-3 py-3 font-semibold ${i < 2 ? 'bg-orange-100 text-slate-950' : 'bg-slate-100 text-slate-700'}`} style={{ animationDelay: `${i * 0.12}s` }}><b className="w-9">{d}</b>{t}</p>)}</div>
  );
  return (
    <div className={`${s.sheet} mx-auto w-full max-w-sm overflow-hidden rounded-lg pb-8 pr-4 text-[15px] text-slate-800 shadow-xl`}>
      <p className="font-black text-slate-950">{x.topic}</p>
      <p className={s.write}><b>Objective:</b> {x.goals[0][0]}</p>
      <p className={s.write} style={{ animationDelay: '.25s' }}><b>Activity:</b> {x.methods.activity[0]}</p>
      <p className={s.write} style={{ animationDelay: '.5s' }}><b>Homework:</b> {step === 3 ? <><del className="text-slate-500">Read the chapter.</del> <ins className="font-bold text-orange-800 no-underline">Compare a leaf in light with one in shade.</ins></> : 'Read the chapter.'}</p>
    </div>
  );
}

export default function MaterialFlow() {
  const { step, playing, go, toggle } = usePlayThrough(materialSteps.length, 2400);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <ol>
        {materialSteps.map(([t, text], i) => (
          <li key={t}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? 'step' : undefined} className={`w-full rounded-2xl px-5 py-4 text-left transition ${i === step ? 'bg-slate-950 text-white' : 'text-slate-800 hover:bg-orange-100'}`}><h3 className="text-lg font-black">{t}</h3><p className={`mt-0.5 leading-7 ${i === step ? 'text-slate-200' : 'text-slate-700'}`}>{text}</p></button>
            {i < materialSteps.length - 1 && <ArrowDown size={18} className="my-1 ml-6 text-orange-700" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="lg:sticky lg:top-28">
        <div className="flex min-h-[400px] flex-col justify-center rounded-[2rem] bg-orange-200 px-5 py-8 sm:px-10"><Picture key={step} step={step} /><p className="mt-5 text-center text-sm font-bold text-slate-800">{materialSteps[step][2]}</p></div>
        <button type="button" onClick={toggle} className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {playing ? 'Pause' : 'Play the workflow'}</button>
      </div>
    </div>
  );
}
