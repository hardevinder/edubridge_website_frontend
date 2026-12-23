import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { AlertTriangle, Check, FileText, ScanText } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import s from '../../styles/Syllabus.module.css';

// Mirrors the ERP: rows below 75% are flagged, blanks stay blank, and nothing is saved until the teacher saves.
const rows = [
  { no: '1', t: 'Crop production', topics: 'Soil; sowing; storage', p: '10', m: 'April', c: 96 },
  { no: '2', t: 'Microorganisms', topics: 'Types; uses; disease', p: '10', m: 'May', c: 93 },
  { no: '3', t: 'Metals and materials', topics: 'Properties; reactions', p: '', m: 'July', c: 88 },
  { no: '4', t: 'Photosinthesis', topics: 'Leaf; equation; starch test', p: '9', m: 'August', c: 61 },
];
const lines = ['1. Crop production - soil, sowing, storage. 10 pds, April', '2. Microorganisms - types, uses, disease. 10 pds, May', '3. Metals and materials - properties, reactions. July', '4. Photosynthesis - leaf, equation, starch test. 9 pds, Aug'];

export default function DocumentReader() {
  const [step, setStep] = useState(0); // 0 file, 1 reading, 2 review, 3 saved
  const [list, setList] = useState(rows);
  const reduce = useReducedMotion();
  useEffect(() => { if (step !== 1) return undefined; const t = setTimeout(() => setStep(2), reduce ? 80 : 1300); return () => clearTimeout(t); }, [step, reduce]);
  const put = (i, k, v) => setList((l) => l.map((x, n) => (n === i ? { ...x, [k]: v, ok: k === 't' ? true : x.ok } : x)));
  const left = list.filter((x) => x.c < 75 && !x.ok).length;
  return (
    <div>
      <ol className="grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-4">{['Upload the document', 'AI reads it', 'Teacher reviews', 'Draft saved'].map((t, i) => <li key={t} aria-current={i === step ? 'step' : undefined} className={`border-t-4 pt-2 font-bold ${i <= step ? 'border-[#cc4a10] text-slate-950' : 'border-slate-300 text-slate-600'}`}>{t}</li>)}</ol>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className={`${s.scan} rounded-lg px-5 pb-9 pt-9 shadow-xl`} role="img" aria-label="A made-up handwritten syllabus with four science units"><p className={`${s.hand} font-bold`}>Class 8 Science, 2026-27</p>{lines.map((l) => <p key={l} className={s.hand}>{l}</p>)}</div>
          <p className="mt-3 flex items-center gap-2 font-semibold"><FileText size={18} className="text-orange-700" aria-hidden="true" /> science-syllabus.jpg</p>
        </div>
        <div className="min-h-[520px] rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">{step < 2 ? 'Nothing extracted yet' : step === 2 ? 'Review the extracted units' : 'Saved as a draft'}</h3><SampleTag /></div>
          {step < 2 && <div className="mt-5"><p className="max-w-md leading-7">AI looks for units, topics, periods, months and remarks. If the document does not give a period count, the field stays empty.</p><button type="button" aria-disabled={step === 1} onClick={() => setStep(1)} className="btn-primary mt-5"><ScanText size={18} aria-hidden="true" /> {step ? 'Reading the page' : 'Read this syllabus'}</button><ul aria-hidden="true" className={`mt-7 ${step ? 'animate-pulse motion-reduce:animate-none' : ''}`}>{rows.map((r) => <li key={r.no} className="grid grid-cols-[1fr_72px_92px] gap-2 border-t border-slate-200 py-3">{[0, 1, 2].map((n) => <span key={n} className="h-11 rounded-lg border border-dashed border-slate-300 bg-slate-50" />)}</li>)}</ul></div>}
          {step >= 2 && <>
            <ul className={`${s.pop} mt-3`}>{list.map((x, i) => { const low = x.c < 75 && !x.ok; return <li key={x.no} className={`border-t border-slate-200 py-3 ${low ? '-mx-3 rounded-lg bg-amber-100 px-3' : ''}`}><div className="grid grid-cols-[1fr_72px_92px] gap-2"><label className="text-xs font-bold text-slate-800">Unit {x.no}<input disabled={step === 3} value={x.t} maxLength={60} onChange={(e) => put(i, 't', e.target.value)} className={`${s.field} mt-1 text-base`} /></label><label className="text-xs font-bold text-slate-800">Periods<input disabled={step === 3} inputMode="numeric" maxLength={3} value={x.p} onChange={(e) => put(i, 'p', e.target.value.replace(/\D/g, ''))} className={`${s.field} mt-1 text-base`} /></label><label className="text-xs font-bold text-slate-800">Month<input disabled={step === 3} value={x.m} maxLength={12} onChange={(e) => put(i, 'm', e.target.value)} className={`${s.field} mt-1 text-base`} /></label></div><p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-sm">{x.topics}<b className={low ? 'text-amber-950' : 'text-emerald-800'}>{low ? <><AlertTriangle size={14} className="mr-1 inline" aria-hidden="true" />Read at {x.c}%. Please check the spelling.</> : x.ok ? 'Corrected by you' : `Read at ${x.c}%`}</b></p></li>; })}</ul>
            {step === 2 ? <button type="button" onClick={() => setStep(3)} className="btn-primary mt-3">Save as draft</button> : <button type="button" onClick={() => { setList(rows); setStep(0); }} className="mt-3 min-h-[44px] font-bold text-orange-800 underline underline-offset-4">Start again</button>}
            <p role="status" className="mt-3 font-semibold leading-6">{step === 3 ? <><Check size={17} className="mr-1 inline text-emerald-700" aria-hidden="true" />The teacher can keep editing until the plan is submitted.</> : left ? 'One unit needs your attention before you save.' : 'All units checked.'}</p>
          </>}
        </div>
      </div>
    </div>
  );
}
