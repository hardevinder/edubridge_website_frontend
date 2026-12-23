import { useState } from 'react';
import { AlertTriangle, Check, Minus, Plus } from 'lucide-react';
import { SampleTag } from './ui';

const steps = ['In the hall', 'Scripts counted', 'Handed over', 'Received'];

// Scripts are counted against attendance. A mismatch can be handed over, but stays flagged, as in the ERP.
export default function HandoverBoard({ hallName = 'Room 204', subject = 'Physics', expected = 21, invigilator = 'Ms. Rao', value, onChange }) {
  const [inner, setInner] = useState(null);
  const { count, extra, stage } = value || inner || { count: Math.max(0, expected - 1), extra: 6, stage: 0 };
  const update = (part) => (onChange || setInner)({ count, extra, stage, ...part });
  const setCount = (n) => update({ count: n });
  const setExtra = (n) => update({ extra: n });
  const gap = expected - count;
  const action = ['Confirm the count', `Hand over as ${invigilator}`, 'Receive at the examination office', 'Start again'][stage];
  const next = () => update({ stage: stage === 3 ? 0 : stage + 1 });
  const Row = ({ label, value, set, max }) => (
    <div className="flex items-center justify-between gap-3 border-t border-slate-200 py-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <span className="flex items-center gap-1">
        <button type="button" aria-label={`One fewer: ${label}`} disabled={stage > 0 || value <= 0} onClick={() => set(value - 1)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40"><Minus size={16} /></button>
        <b className="w-10 text-center text-lg tabular-nums text-slate-950">{value}</b>
        <button type="button" aria-label={`One more: ${label}`} disabled={stage > 0 || value >= max} onClick={() => set(value + 1)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40"><Plus size={16} /></button>
      </span>
    </div>
  );

  return (
    <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5">
      <div className="flex flex-wrap items-center gap-2"><p className="mr-auto font-black text-slate-950">{hallName}, {subject} scripts</p><SampleTag /></div>
      <ol className="mt-4 grid grid-cols-4 gap-1.5">
        {steps.map((t, i) => <li key={t} aria-current={i === stage ? 'step' : undefined}><span className={`block h-1.5 rounded-full transition-colors ${i <= stage ? 'bg-orange-600' : 'bg-slate-200'}`} /><span className={`mt-1.5 block text-xs font-bold leading-4 ${i <= stage ? 'text-slate-950' : 'text-slate-500'}`}>{t}</span></li>)}
      </ol>
      <div className="mt-5">
        <div className="flex items-center justify-between py-2"><span className="text-sm font-semibold text-slate-700">Expected from attendance</span><b className="mr-[2.9rem] w-10 text-center text-lg tabular-nums text-slate-950">{expected}</b></div>
        {Row({ label: 'Scripts collected', value: count, set: setCount, max: expected + 3 })}
        {Row({ label: 'Extra sheets', value: extra, set: setExtra, max: 60 })}
      </div>
      <div aria-live="polite">
        {gap === 0
          ? <p className="mt-3 flex items-center gap-2 rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-900"><Check size={16} /> Scripts match attendance.</p>
          : <p className="mt-3 flex items-start gap-2 rounded-2xl bg-rose-50 p-3 text-sm font-bold leading-5 text-rose-900"><AlertTriangle size={16} className="mt-0.5 shrink-0" /> {gap > 0 ? `${gap} script${gap > 1 ? 's' : ''} missing.` : `${-gap} more than expected.`} {stage === 0 ? 'Recount, or hand over with the mismatch on record.' : 'The mismatch stays open until it is reconciled.'}</p>}
        {stage > 1 && <p className="mt-3 text-sm leading-6 text-slate-700"><b>12:09 PM</b> Handed over by {invigilator}{stage > 2 && <><br /><b>12:14 PM</b> Received by Mr. Das, examination office</>}</p>}
      </div>
      <button type="button" onClick={next} className="mt-4 min-h-[44px] w-full rounded-full bg-slate-950 text-sm font-bold text-white hover:bg-slate-800">{action}</button>
    </div>
  );
}
