import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCheck2, ScanLine } from 'lucide-react';
import { people, scans } from '../../data/ptm';
import { students } from '../../data/reportCards';
import { cls } from './model';
import { rateNames } from './sheet';
import { line, panel, pick, solid } from './ui';
import s from '../../styles/Ptm.module.css';

const box = 'border border-slate-500 p-2'; const small = 'text-[11px] font-bold';
// The paper on the table. The words are set in a handwriting typeface; nobody's real writing or signature is used.
function Paper({ x, busy }) {
  const st = students[x.sid]; const ink = { color: x.faint ? '#6a7278' : '#1d3f8f' };
  return (
    <div role="img" aria-label={`Sample handwritten PTM form of ${st.name}${x.faint ? ', in faint pencil' : ''}`} className={`${s.paper} relative mx-auto w-full max-w-[31rem] overflow-hidden p-4 text-[13px] leading-snug text-slate-900 sm:p-6`} style={{ transform: 'rotate(-.7deg)' }}>
      <p className="text-center font-black">PARENT TEACHER MEETING FEEDBACK FORM</p><div className="mt-3 flex flex-wrap items-start justify-between gap-2"><p>Student Name: <b>{st.name}</b><br />Class/Section: <b>{people[x.sid].cls}</b><br />Roll No.: <b>{st.roll}</b></p><p className={`${box} text-center`}><span className={`${small} block`}>FORM CODE</span><b className="font-mono text-[12px]">{x.read}</b></p></div>
      <div className="mt-3 space-y-1.5">{rateNames.map((t, i) => <div key={t} className="flex items-center justify-between gap-2"><span>{t}</span><span className="flex gap-1.5">{[1, 2, 3, 4, 5].map((n) => <span key={n} className="relative flex h-6 w-6 items-center justify-center border border-slate-500 text-[11px]">{n}{x.rate[i] === n && <svg viewBox="0 0 24 24" className="absolute -inset-1" aria-hidden="true"><path d="M4 13 l6 7 L23 2" fill="none" stroke={ink.color} strokeWidth="3" strokeLinecap="round" /></svg>}</span>)}</span></div>)}</div>
      {[['Parent Remarks', x.parent, 'min-h-[84px]'], ['Teacher Remarks', x.teacher, 'min-h-[84px]'], ['Agreed Action Points / Follow-up', x.act, 'min-h-[56px]']].map(([h, t, c]) => <div key={h} className="mt-2.5 border border-slate-500"><p className={`${small} border-b border-slate-300 px-2 py-0.5`}>{h}</p><p className={`${s.hand} ${s.ruled} ${c} px-2 text-[17px]`} style={ink}>{t || (h[0] === 'T' ? '~ ~~~ ~~ ~' : '')}</p></div>)}
      <div className="mt-2.5 grid grid-cols-2 gap-2"><div className={box}><span className={small}>Name & Relation</span><p className={`${s.hand} text-[16px]`} style={ink}>{x.who.join(', ')}</p></div><div className={box}><span className={small}>Signature</span><svg viewBox="0 0 160 34" className="mt-1 h-7 w-full" aria-hidden="true"><path d="M8 24 q8 -22 14 -6 t14 -2 t14 0 t14 -2 t14 0 t14 -2 q22 -4 44 -2" fill="none" stroke={ink.color} strokeWidth="2.400" strokeLinecap="round" /></svg></div></div>
      {busy && <span className={s.beam} aria-hidden="true" />}
    </div>
  );
}
const input = 'mt-1 block min-h-[46px] w-full rounded-xl border border-slate-400 bg-white px-3 py-2 text-base font-normal text-slate-950';
export default function Scan({ st, send, track, onSave }) {
  const [id, setId] = useState('clear'); const [step, setStep] = useState('paper'); const [d, setD] = useState(null); const [msg, setMsg] = useState(''); const tm = useRef(0); const x = scans.find((q) => q.id === id); const code = x.read === x.code; const low = x.sure < 70; const sid = x.sid;
  useEffect(() => () => clearTimeout(tm.current), []);
  const choose = (k) => { clearTimeout(tm.current); setId(k); setStep('paper'); setMsg(''); };
  const read = () => { track('scan'); setMsg(''); setStep('busy'); clearTimeout(tm.current); tm.current = setTimeout(() => { setD({ who: x.who[0], rel: x.who[1], rate: [...x.rate], parent: x.parent, teacher: x.teacher, act: x.act, att: 'p' }); setStep('draft'); }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 1500); };
  const ok = () => { const m = [...st.list].reverse().find((q) => q.classes.includes(people[sid].cls) && q.date <= '2026-11-28'); send({ t: 'row', m: m.id, id: people[sid].cls, r: students[sid].roll, set: { att: d.att, fb: d.att === 'p', scan: d.att === 'p', act: d.att === 'p' && d.act.trim() ? 1 : 0 } }); if (d.att === 'p') onSave(sid, d); track('scan_verify'); setStep('saved'); setMsg(d.att === 'p' ? 'Checked and saved. The scan stays with the form, and the register shows the family as present.' : 'Attendance saved. The family is not marked present.'); };
  const set = (k, v) => setD((q) => ({ ...q, [k]: v }));
  return (
    <div data-scan data-nosnippet>
      <div role="group" aria-label="Choose a sample form" className="flex flex-wrap gap-2">{scans.map((q) => <button key={q.id} type="button" aria-pressed={q.id === id} onClick={() => choose(q.id)} className={pick(q.id === id)}>{q.name}</button>)}</div>
      <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div><Paper x={x} busy={step === 'busy'} /><div className="mt-6 text-center"><button type="button" onClick={read} disabled={step === 'busy'} className={`${solid} !min-h-[52px] !px-6 !text-base disabled:opacity-60`}><ScanLine size={20} aria-hidden="true" /> {step === 'busy' ? 'Reading the form…' : step === 'paper' ? 'Scan this form' : 'Scan it again'}</button></div></div>
        <div className={`${panel} lg:sticky lg:top-24`} aria-live="polite">{step === 'paper' || step === 'busy' ? <div><h3 className="text-2xl font-black">Nothing typed yet</h3><p className="mt-2 text-lg leading-8 text-slate-700">Scan the form for {students[sid].name}, {people[sid].cls}. The draft opens here, and class teacher {cls[people[sid].cls].teacher} decides what is saved.</p><ul className="mt-5 space-y-3">{['The form code tells the ERP whose paper it is', 'AI reads the ratings, the remarks and the action points', 'It looks for a signature, never for who signed', 'If it is unsure, it says so'].map((t) => <li key={t} className="flex gap-3"><FileCheck2 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--main)]" />{t}</li>)}</ul></div> : (
          <div><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-2xl font-black">{step === 'saved' ? 'Checked by the teacher' : 'Draft, waiting for the teacher'}</h3><span className="font-bold tabular-nums">Read with {x.sure}% confidence</span></div>
            <div className="mt-3 space-y-2">{!code && <p className="flex gap-3 rounded-xl bg-[#ffe6d6] p-3"><AlertTriangle size={20} aria-hidden="true" className="mt-0.5 shrink-0" /><span><b>The form code is different.</b> This paper says {x.read}. {students[sid].name}’s form is {x.code}. Check whose paper it is before you save.</span></p>}{low && <p className="flex gap-3 rounded-xl bg-[#ffe6d6] p-3"><AlertTriangle size={20} aria-hidden="true" className="mt-0.5 shrink-0" /><span><b>Review needed.</b> Confidence is under 70%. Could not read: {x.gap.join(' and ')}. Nothing was guessed.</span></p>}<p className="flex gap-3 rounded-xl bg-[#dff1e9] p-3"><CheckCircle2 size={20} aria-hidden="true" className="mt-0.5 shrink-0" /><span>A signature is on the paper, so <b>present</b> is suggested.</span></p></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-sm font-bold">Parent or guardian<input value={d.who} onChange={(e) => set('who', e.target.value)} className={input} /></label><label className="text-sm font-bold">Relation<input value={d.rel} onChange={(e) => set('rel', e.target.value)} className={input} /></label></div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">{['Academic', 'Behaviour', 'Communication'].map((t, i) => <label key={t} className="text-sm font-bold">{t}<select value={d.rate[i] ?? ''} onChange={(e) => set('rate', d.rate.map((q, j) => (j === i ? (e.target.value ? +e.target.value : null) : q)))} className={input}><option value="">Not read</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} of 5</option>)}</select></label>)}</div>
            {[['parent', 'Parent remarks'], ['teacher', 'Teacher remarks'], ['act', 'Action points']].map(([k, t]) => <label key={k} className="mt-3 block text-sm font-bold">{t}<textarea rows={2} value={d[k]} placeholder="Could not be read. Please type it." onChange={(e) => set(k, e.target.value)} className={input} /></label>)}
            <label className="mt-3 block text-sm font-bold">PTM attendance<select value={d.att} onChange={(e) => set('att', e.target.value)} className={input}><option value="p">Present</option><option value="a">Absent</option><option value="e">Excused</option><option value="">Pending</option></select></label>
            <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={ok} className={solid}><CheckCircle2 size={18} aria-hidden="true" /> Save and verify</button><button type="button" onClick={() => choose(id)} className={line}>Put it back</button></div><p role="status" className="mt-3 font-semibold">{msg}</p></div>)}</div>
      </div>
    </div>
  );
}
