import { useState } from 'react';
import { Check, Clock, Laptop, PencilLine, Printer, ScanLine, UserCheck, X } from 'lucide-react';
import { SampleTag, Tabs, panelProps, usePlayThrough } from '../invigilation/ui';
import { offlineSteps, testQuestions } from '../../data/lms';
import { track } from '../../utils/track';
import s from '../../styles/Lms.module.css';

function OnlineTest() {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(false);
  const q = testQuestions[i];
  const score = testQuestions.filter((x, n) => ans[n] === x.a).length;
  if (done) return (
    <div className={`${s.pop} p-6 md:p-10`} role="status">
      <p className="text-5xl font-black text-slate-950">{score} <span className="text-2xl text-slate-600">of {testQuestions.length}</span></p><p className="mt-2 text-lg leading-8">Objective answers are marked at once. In a real test, students see this after the teacher publishes it.</p>
      <ul className="mt-5">{testQuestions.map((x, n) => { const ok = ans[n] === x.a; return <li key={x.q} className="flex gap-3 border-t border-slate-200 py-3 leading-7">{ok ? <Check size={20} className="mt-1 shrink-0 text-emerald-700" aria-label="Correct" /> : <X size={20} className="mt-1 shrink-0 text-rose-700" aria-label="Not correct" />}<span><b className="text-slate-950">{x.q}</b><br />{x.o[x.a]}</span></li>; })}</ul>
      <button type="button" onClick={() => { setAns({}); setI(0); setDone(false); }} className="mt-4 min-h-[48px] rounded-full bg-slate-950 px-6 font-bold text-white">Try again</button>
    </div>
  );
  return (
    <div className="grid min-h-[470px] md:grid-cols-[1fr_220px]">
      <div className="p-6 md:p-10">
        <p className="font-bold text-orange-800">Question {i + 1} of {testQuestions.length}, 1 mark</p>
        <fieldset key={i} className={`${s.pop} mt-2`}><legend className="text-xl font-black leading-8 text-slate-950 md:text-2xl">{q.q}</legend><div className="mt-5 space-y-2.5">{q.o.map((o, n) => <label key={o} className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border-2 px-4 font-semibold ${ans[i] === n ? 'border-[#cc4a10] bg-orange-50 text-slate-950' : 'border-slate-200 hover:border-slate-400'}`}><input type="radio" name="lms-test" checked={ans[i] === n} onChange={() => setAns({ ...ans, [i]: n })} className="h-5 w-5 accent-[#cc4a10]" />{o}</label>)}</div></fieldset>
        <div className="mt-6 flex flex-wrap gap-2"><button type="button" disabled={i === 0} onClick={() => setI(i - 1)} className="min-h-[48px] rounded-full bg-slate-100 px-6 font-bold text-slate-900 disabled:opacity-40">Back</button>{i < testQuestions.length - 1 ? <button type="button" onClick={() => setI(i + 1)} className="min-h-[48px] rounded-full bg-slate-950 px-6 font-bold text-white">Next</button> : <button type="button" onClick={() => { setDone(true); track('lms_test_submit', { score }); }} className="min-h-[48px] rounded-full bg-[#cc4a10] px-6 font-bold text-white">Submit test</button>}</div>
      </div>
      <div className="bg-slate-100 p-6"><p className="flex items-center gap-2 font-bold text-slate-950"><Clock size={18} aria-hidden="true" /> 10 minute test</p><p className="mt-5 text-sm font-bold">Questions</p><div className="mt-2 flex gap-2 md:grid md:grid-cols-3">{testQuestions.map((x, n) => <button key={x.q} type="button" aria-current={n === i ? 'true' : undefined} aria-label={`Question ${n + 1}, ${ans[n] === undefined ? 'not answered' : 'answered'}`} onClick={() => setI(n)} className={`h-12 w-12 rounded-xl font-black ${ans[n] !== undefined ? 'bg-emerald-700 text-white' : 'bg-white text-slate-900'} ${n === i ? 'outline outline-[3px] outline-offset-2 outline-[#cc4a10]' : ''}`}>{n + 1}</button>)}</div><p role="status" className="mt-4 text-sm font-semibold">{Object.keys(ans).length} answered</p></div>
    </div>
  );
}

const icons = [Printer, PencilLine, ScanLine, UserCheck];
function PaperTest() {
  const { step, playing, go, toggle } = usePlayThrough(offlineSteps.length, 1900);
  const Icon = icons[step];
  return (
    <div className="grid min-h-[470px] md:grid-cols-2">
      <ol className="p-4 md:p-8">{offlineSteps.map(([t, x], i) => <li key={t}><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)} className={`flex w-full gap-4 rounded-2xl p-4 text-left ${i === step ? 'bg-orange-100' : 'hover:bg-slate-50'}`}><b className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${i <= step ? 'bg-[#cc4a10] text-white' : 'bg-slate-200 text-slate-800'}`}>{i + 1}</b><span><b className="block text-lg text-slate-950">{t}</b><span className="leading-7">{x}</span></span></button></li>)}</ol>
      <div className="flex flex-col items-center justify-center gap-6 bg-slate-100 p-8 text-center">
        <div key={step} className={`${s.pop} ${step ? s.sheet : 'bg-white'} w-full max-w-[290px] rounded-lg p-6 text-left shadow-lg`}><Icon size={34} className="text-orange-700" aria-hidden="true" /><p className="mt-3 font-black text-slate-950">Science test, 8 A</p>{step === 0 ? <p className="leading-[34px]">1. What does a leaf need?<br />2. Name the gas released.<br />3. Write the word equation.</p> : <p className={s.hand}>Sunlight, water and carbon dioxide.<br />Oxygen</p>}{step === 3 && <p className="font-black leading-[34px] text-emerald-800">Teacher gives 3 of 4</p>}</div>
        {step === 3 ? <a href="#evaluation" className="btn-primary">Try the evaluation</a> : <button type="button" onClick={toggle} className="min-h-[48px] rounded-full bg-slate-950 px-6 font-bold text-white">{playing ? 'Pause' : 'Play the steps'}</button>}
      </div>
    </div>
  );
}

export default function TestModes() {
  const [m, setM] = useState('online');
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-700 shadow-2xl shadow-black/30">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-3 md:px-6"><Tabs tabs={[{ id: 'online', label: 'Online test', icon: Laptop }, { id: 'offline', label: 'Paper test', icon: PencilLine }]} value={m} onChange={setM} label="Assessment mode" idBase="lms-mode" /><SampleTag /></div>
      <div {...panelProps('lms-mode', m)}>{m === 'online' ? <OnlineTest /> : <PaperTest />}</div>
    </div>
  );
}
