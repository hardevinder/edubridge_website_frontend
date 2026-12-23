import { useEffect, useId, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, FlaskConical, Pencil, Sparkles, Trash2 } from 'lucide-react';
import { typeNames, worksheetBank } from '../../data/lmsBank';
import { track } from '../../utils/track';
import s from '../../styles/Lms.module.css';

const levels = [['', 'Mixed'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
const make = ({ b, types, level, count }) => {
  const pool = worksheetBank[b].items.filter((q) => types.includes(q[0]) && (!level || q[1] === level));
  const by = Object.keys(typeNames).map((t) => pool.filter((q) => q[0] === t));
  const mixed = [0, 1].flatMap((i) => by.map((l) => l[i])).filter(Boolean).slice(0, count);
  return mixed.sort((x, y) => Object.keys(typeNames).indexOf(x[0]) - Object.keys(typeNames).indexOf(y[0]));
};
const start = { b: 0, types: ['mcq', 'tf', 'blank', 'short'], level: '', count: 5 };

export default function WorksheetMaker() {
  const uid = useId();
  const [f, setF] = useState(start);
  const [sheet, setSheet] = useState({ b: 0, items: make(start), run: 0 });
  const [busy, setBusy] = useState(false);
  const [keys, setKeys] = useState(false);
  const [edit, setEdit] = useState(null);
  const reduce = useReducedMotion();
  const ready = make(f).length;
  const src = worksheetBank[sheet.b];
  useEffect(() => {
    if (!busy) return undefined;
    const t = setTimeout(() => { setSheet((p) => ({ b: f.b, items: make(f), run: p.run + 1 })); setKeys(false); setEdit(null); setBusy(false); }, reduce ? 100 : 900);
    return () => clearTimeout(t);
  }, [busy, f, reduce]);
  const type = (t) => setF((p) => ({ ...p, types: p.types.includes(t) ? p.types.filter((x) => x !== t) : [...p.types, t] }));
  const change = (i, v) => setSheet((p) => ({ ...p, items: p.items.map((q, n) => (n === i ? [q[0], q[1], v, q[3]] : q)) }));
  const sel = (label, k, opts, num) => <div><label htmlFor={uid + k} className="mb-1 block text-sm font-bold text-slate-800">{label}</label><select id={uid + k} value={f[k]} onChange={(e) => setF({ ...f, [k]: num ? Number(e.target.value) : e.target.value })} className={s.field}>{opts.map(([v, l]) => <option key={l} value={v}>{l}</option>)}</select></div>;
  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-orange-950/10 lg:grid-cols-[350px_1fr]">
      <form className="space-y-4 bg-slate-950 p-5 text-white md:p-7 [&_label]:text-slate-100" onSubmit={(e) => { e.preventDefault(); if (ready && !busy) { setBusy(true); track('lms_worksheet_generate', { chapter: worksheetBank[f.b].chapter }); } }}>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold"><FlaskConical size={13} aria-hidden="true" /> Interactive product demonstration</p>
        {sel('Class, subject and chapter', 'b', worksheetBank.map((x, i) => [i, `${x.cls}, ${x.subject}: ${x.chapter}`]), true)}
        <fieldset><legend className="text-sm font-bold">Question types</legend>{Object.entries(typeNames).map(([k, l]) => <label key={k} className="flex min-h-[44px] cursor-pointer items-center gap-3 border-t border-white/15 font-semibold"><input type="checkbox" checked={f.types.includes(k)} onChange={() => type(k)} className="h-5 w-5 accent-[#ea580c]" />{l}</label>)}</fieldset>
        <div className="grid grid-cols-2 gap-3">{sel('Difficulty', 'level', levels)}{sel('Questions', 'count', [3, 5, 8, 10].map((n) => [n, n]), true)}</div>
        <button type="submit" aria-disabled={!ready || busy} className="btn-primary w-full aria-disabled:opacity-60"><Sparkles size={18} aria-hidden="true" /> {busy ? 'Preparing the worksheet' : 'Create the worksheet'}</button>
        <p className="text-sm leading-6 text-slate-300" role="status">{!ready ? 'No sample matches this choice. Tick another type or difficulty.' : ready < f.count ? `The sample bank has ${ready} matching question${ready > 1 ? 's' : ''}.` : 'Uses questions written by our team. No AI service is called.'}</p>
      </form>
      <div className={`min-w-0 p-5 transition-opacity md:p-8 ${busy ? 'opacity-30' : ''}`} aria-busy={busy}>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-2xl font-black text-slate-950">{src.chapter} worksheet</h3><p className="text-slate-600">{src.cls}, {src.subject}. {sheet.items.length} question{sheet.items.length === 1 ? '' : 's'}, draft for review.</p></div><button type="button" aria-pressed={keys} onClick={() => setKeys(!keys)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-950 hover:bg-slate-50">{keys ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />} {keys ? 'Hide answers' : 'Show answers'}</button></div>
        <ol key={sheet.run} className={`${sheet.run ? s.pop : ''} mt-4`}>{sheet.items.map(([t, lv, q, a], i) => (
          <li key={i} className="grid grid-cols-[1.75rem_1fr_auto] gap-x-3 border-t border-slate-200 py-4"><b className="text-orange-800">{i + 1}.</b><div className="min-w-0">{edit === i ? <textarea autoFocus aria-label={`Edit question ${i + 1}`} rows={3} value={q} onChange={(e) => change(i, e.target.value)} className={s.field} /> : <p className="whitespace-pre-line leading-7 text-slate-950">{q}</p>}<p className="mt-1 text-sm text-slate-600">{typeNames[t]}, {lv}</p>{keys && <p className={`${s.pop} mt-2 rounded-lg bg-emerald-50 px-3 py-2 leading-6 text-emerald-950`}>{a}</p>}</div>
            <div className="flex flex-col sm:flex-row"><button type="button" aria-label={edit === i ? `Finish editing question ${i + 1}` : `Edit question ${i + 1}`} aria-pressed={edit === i} onClick={() => setEdit(edit === i ? null : i)} className={`grid h-11 w-11 place-items-center rounded-full ${edit === i ? 'bg-slate-950 text-white' : 'text-slate-700 hover:bg-slate-100'}`}><Pencil size={17} /></button><button type="button" aria-label={`Remove question ${i + 1}`} onClick={() => { setEdit(null); setSheet((p) => ({ ...p, items: p.items.filter((_, n) => n !== i) })); }} className="grid h-11 w-11 place-items-center rounded-full text-slate-700 hover:bg-slate-100"><Trash2 size={17} /></button></div></li>))}
          {!sheet.items.length && <li className="border-t border-slate-200 py-6">All questions removed. Create the worksheet again.</li>}</ol>
      </div>
    </div>
  );
}
