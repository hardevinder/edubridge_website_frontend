import { useEffect, useState } from 'react';
import { Check, ScanLine } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Phone, SampleTag } from '../invigilation/ui';
import { categories } from '../../data/visitorManagement';
import { Pass, Status } from './parts';
import s from '../../styles/Visitor.module.css';

const field = 'rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5';
const pick = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold transition ${on ? 'bg-[#cc4a10] text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`;

// Registration form preview. Choices only: there is nothing to type, so no personal data can be entered.
export function Registration() {
  const hosts = [['Mr. Bedi', 'Admissions'], ['Ms. Rao', 'Class 8-B'], ['Accounts office', 'Accounts']];
  const why = ['Admission enquiry', 'Parent meeting', 'Fee query'];
  const [h, setH] = useState(0);
  const [w, setW] = useState(0);
  const [saved, setSaved] = useState(false);
  const change = (fn) => (i) => { fn(i); setSaved(false); };
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 md:p-7">
      <div className="flex items-center gap-3"><p className="mr-auto text-lg font-black text-slate-950">Add visitor</p><SampleTag /></div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">{[['Visitor name', 'Meera K.'], ['Phone', '98••• ••210'], ['Arrival', 'Saved automatically'], ['Expected out', '11:30 am']].map(([k, v]) => <div key={k} className={field}><dt className="text-xs font-semibold text-slate-600">{k}</dt><dd className="font-bold text-slate-950">{v}</dd></div>)}</dl>
      {[['Purpose', why, w, change(setW)], ['Person or department to meet', hosts.map((x) => x[0]), h, change(setH)]].map(([k, list, v, set]) => <fieldset key={k} className="mt-5"><legend className="text-sm font-bold text-slate-700">{k}</legend><div className="mt-2 flex flex-wrap gap-2">{list.map((x, i) => <button key={x} type="button" aria-pressed={v === i} onClick={() => set(i)} className={pick(v === i)}>{x}</button>)}</div></fieldset>)}
      <div aria-live="polite" className="mt-6 min-h-[84px]">
        {saved ? <div className={`${s.pop} flex flex-wrap items-center gap-3 rounded-2xl bg-emerald-50 p-4`}><div className="mr-auto"><p className="font-black text-slate-950">VST-2026-000418</p><p className="text-sm text-slate-700">{why[w]}, {hosts[h][0]} ({hosts[h][1]})</p></div><Status>{h === 2 ? 'Checked in' : 'Waiting'}</Status></div>
          : <button type="button" onClick={() => setSaved(true)} className="min-h-[48px] w-full rounded-full bg-slate-950 font-bold text-white hover:bg-slate-800">Check in sample visitor</button>}
      </div>
    </div>
  );
}

export function IdScan() {
  const [st, setSt] = useState('idle');
  const reduce = useReducedMotion();
  useEffect(() => {
    if (st !== 'scan') return undefined;
    const t = setTimeout(() => setSt('read'), reduce ? 200 : 1500);
    return () => clearTimeout(t);
  }, [st, reduce]);
  const done = st === 'read' || st === 'ok';
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[1fr_270px]">
      <div>
        <div className="relative overflow-hidden rounded-3xl bg-[#ffedd5] p-6 text-slate-950" role="img" aria-label="Fictional identity card for Meera K. with a masked number">
          <p className="text-sm font-black text-[#9a3412]">SPECIMEN IDENTITY CARD</p>
          <div className="mt-5 flex gap-4"><svg viewBox="0 0 60 72" className="h-20 w-16 shrink-0 rounded-lg bg-white" aria-hidden="true"><circle cx="30" cy="27" r="13" fill="#9a3412" /><path d="M6 72c0-16 10-26 24-26s24 10 24 26z" fill="#9a3412" /></svg><div className="text-sm font-bold leading-6"><p>Meera K.</p><p>12 Sample Street</p><p>Number •••• •••• 0000</p></div></div>
          <p className="mt-5 text-xs font-semibold text-slate-700">Not a real document</p>
          {st === 'scan' && <span className={s.scan} />}
        </div>
        <button type="button" onClick={() => setSt(st === 'ok' ? 'idle' : 'scan')} disabled={st === 'scan'} className="btn-primary mt-5"><ScanLine size={18} aria-hidden="true" /> {st === 'scan' ? 'Reading…' : st === 'ok' ? 'Start again' : st === 'read' ? 'Rescan' : 'Scan the sample card'}</button>
      </div>
      <Phone label="Staff app check-in screen, sample data" className="text-slate-900">
        <p className="font-black">New Visitor</p>
        <dl className="mt-3 grid gap-2">{[['Visitor name', 'Meera K.'], ['ID proof type', 'Identity card'], ['ID proof number', '•••• 0000'], ['Address', '12 Sample Street']].map(([k, v]) => <div key={k} className="rounded-xl bg-white px-3 py-2 ring-1 ring-slate-200"><dt className="text-[11px] font-semibold text-slate-600">{k}</dt><dd className="min-h-[1.25rem] text-sm font-bold">{done && <span className={`${s.pop} block`}>{v}</span>}</dd></div>)}</dl>
        <div aria-live="polite" className="mt-3 min-h-[76px]">{st === 'read' && <><p className="text-xs font-semibold leading-4 text-slate-700">ID read. Please review the details.</p><button type="button" onClick={() => setSt('ok')} className="mt-2 min-h-[44px] w-full rounded-xl bg-[#cc4a10] text-sm font-bold text-white">Details are correct</button></>}{st === 'ok' && <p className={`${s.pop} flex items-start gap-1.5 text-sm font-bold leading-5 text-emerald-800`}><Check size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> Checked by reception. Ready to check in.</p>}{!done && <p className="text-xs leading-4 text-slate-600">Fields fill in after the scan.</p>}</div>
      </Phone>
    </div>
  );
}

export function Categories() {
  const [i, setI] = useState(0);
  const c = categories[i];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
      <div>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Type of visitor">{categories.map((x, k) => <button key={x.n} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-[48px] rounded-full border px-5 font-bold transition ${k === i ? 'border-[#cc4a10] bg-[#cc4a10] text-white' : 'border-slate-300 bg-white text-slate-900 hover:border-slate-900'}`}>{x.n}</button>)}</div>
        <p aria-live="polite" key={c.n} className={`${s.pop} mt-7 max-w-2xl text-xl font-semibold leading-8 text-slate-900`}>{c.note}</p>
      </div>
      <Pass name="Sample guest" no={`VST-2026-000${420 + i}`} purpose={c.p} host={`${c.h}, ${c.d}`} date="14 July 2026, 11:05 am" status="Inside" className="ring-1 ring-slate-200" />
    </div>
  );
}
