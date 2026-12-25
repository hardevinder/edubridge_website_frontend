import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bot, Check, Pause, Play } from 'lucide-react';
import Shelf from './Shelf';
import { LoanStatus } from './Desk';
import { addDays, bookOf, fineOf, fmt, initial, inr, lateDays } from './store';
import { Points } from '../smartcampus/ui';
import { audiences, catalogueFields, flow, members, roles, START, statuses } from '../../data/library';
import s from '../../styles/Library.module.css';

const pill = (on) => `min-h-[44px] rounded-full px-5 font-bold ${on ? 'bg-[var(--cloth)] text-white' : 'bg-white text-slate-950 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`;

/* ---------- Catalogue: the paper card, then what each copy becomes ---------- */
export function Catalogue() {
  const [n, setN] = useState(4);
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className={`${s.card} rounded-md p-0 pb-9 pl-[4.2rem] pr-4 pt-9 shadow-xl shadow-slate-900/15 ring-1 ring-slate-200`}>
          <p className={`${s.stamp} text-sm !leading-[36px] text-slate-800`}>LIB-0101</p><p className="text-xl font-black !leading-[36px] text-slate-950">Malgudi Days</p><p className="text-slate-800">Narayan, R. K.</p><p className="text-slate-800">Indian fiction</p><p className="text-slate-800">Rack A, shelf 2</p><p className="text-slate-800">₹250 a copy, {n} {n === 1 ? 'copy' : 'copies'}</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3"><label htmlFor="lib-copies" className="font-bold text-slate-950">Number of copies: <output className="tabular-nums">{n}</output></label><input id="lib-copies" type="range" min="1" max="12" value={n} onChange={(e) => setN(Number(e.target.value))} className="h-8 min-w-[180px] flex-1 accent-[var(--cloth)]" /></div>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Copies created">{Array.from({ length: n }, (_, i) => <li key={i} className={`${s.stamp} rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800`}>LIB-0101-{String(i + 1).padStart(3, '0')}</li>)}</ul>
        <p className="mt-3 text-sm leading-6 text-slate-700">Move the slider. The system numbers every copy for you.</p>
      </div>
      <Points items={catalogueFields} />
    </div>
  );
}

/* ---------- Fine calculator, drawn as the date slip in the back of a book ---------- */
export function DateSlip() {
  const [days, setDays] = useState(14); const [rate, setRate] = useState(2); const [kept, setKept] = useState(19);
  const due = addDays(START, days); const back = addDays(START, kept); const late = Math.max(0, kept - days);
  const range = (id, text, value, set, min, max, out) => <div><label htmlFor={id} className="flex justify-between gap-4 font-bold text-white"><span>{text}</span><output className="tabular-nums">{out}</output></label><input id={id} type="range" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-1 h-8 w-full accent-[var(--brass)]" /></div>;
  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-5">{range('lib-days', 'Loan period', days, setDays, 1, 60, `${days} days`)}{range('lib-rate', 'Fine per day', rate, setRate, 0, 20, inr(rate))}{range('lib-kept', 'Returned after', kept, setKept, 1, 90, `${kept} days`)}<p className="leading-7 text-white/85">You choose the days and the rate when you issue the book. A teacher can have a full term with no fine, and a student fourteen days with a small one.</p></div>
      <div className="mx-auto w-full max-w-sm rotate-[-1.5deg] rounded-md bg-[#fffdf8] p-6 text-slate-950 shadow-2xl shadow-black/40" aria-live="polite">
        <p className="border-b-2 border-slate-950 pb-2 text-center text-lg font-black">DATE DUE</p>
        <dl className={`${s.stamp} mt-2`}>{[['Issued', fmt(START)], ['Due', fmt(due)], ['Returned', fmt(back)], ['Days late', late], ['Rate', `${inr(rate)} a day`]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-slate-300 py-2"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        <p className={`mt-4 text-center text-3xl font-black ${late * rate ? 'text-red-700' : 'text-emerald-800'}`} data-fine>{late * rate ? `Fine ${inr(late * rate)}` : late ? 'Late, no fine' : 'On time, no fine'}</p>
      </div>
    </div>
  );
}

/* ---------- School / College ---------- */
export function Audience() {
  const [id, setId] = useState('school');
  const { copies } = initial();
  return (
    <div>
      <div className="flex gap-2" role="group" aria-label="Choose your institution">{Object.entries(audiences).map(([k, x]) => <button key={k} type="button" aria-pressed={id === k} onClick={() => setId(k)} className={pill(id === k)}>{x.label}</button>)}</div>
      {/* Every panel is in the server HTML; the inactive one is hidden. */}
      {Object.entries(audiences).map(([k, a]) => <div key={k} hidden={k !== id}><div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><p className="text-2xl font-black leading-snug text-slate-950 md:text-3xl">{a.lead}</p><div className="mt-8"><Shelf copies={copies} only={a.shelf} height={210} label={`Sample ${a.label.toLowerCase()} shelf`} /></div></div><Points items={a.points} /></div></div>)}
    </div>
  );
}

/* ---------- Roles, with My Library on the phone ---------- */
function MyLibrary({ st, id, setId }) {
  const m = members.find((x) => x.id === id); const mine = st.loans.filter((l) => l.who.id === id); const active = mine.filter((l) => l.status === 'issued');
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div className="overflow-hidden rounded-[2.4rem] border-[9px] border-slate-950 bg-slate-50 text-slate-900 shadow-2xl shadow-slate-900/30">
        <div className="bg-[var(--cloth)] px-5 pb-5 pt-6 text-white"><p className="text-xl font-black">My Library</p><p className="text-sm">{m.name}, {m.detail}</p></div>
        <dl className="grid grid-cols-3 gap-2 p-3 text-center">{[['Issued', active.length], ['Overdue', active.filter((l) => lateDays(l, st.today)).length], ['Returned', mine.filter((l) => l.status === 'returned').length]].map(([k, v]) => <div key={k} className="rounded-xl bg-white py-2 ring-1 ring-slate-200"><dd className="text-xl font-black">{v}</dd><dt className="text-xs text-slate-700">{k}</dt></div>)}</dl>
        <ul className="h-[250px] space-y-2 overflow-y-auto px-3 pb-4" tabIndex={0} aria-label={`Loans of ${m.name}`}>{mine.map((l) => <li key={l.id} className="rounded-xl bg-white p-3 ring-1 ring-slate-200"><div className="flex items-start justify-between gap-2"><b className="leading-5">{bookOf(l.barcode).title}</b><LoanStatus loan={l} today={st.today} /></div><p className="mt-1 text-sm text-slate-700">{l.status === 'returned' ? `Returned ${fmt(l.returned)}` : `Due ${fmt(l.due)}`}{fineOf(l, st.today) ? `, fine ${inr(fineOf(l, st.today))}` : ''}</p></li>)}{!mine.length && <li className="p-3 text-sm text-slate-700">No books issued yet.</li>}</ul>
      </div>
      <label className="mt-4 block text-sm font-bold text-slate-800">Whose phone is it?<select value={id} onChange={(e) => setId(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base">{members.map((x) => <option key={x.id} value={x.id}>{x.name}, {x.detail}</option>)}</select></label>
    </div>
  );
}

export function Roles({ st }) {
  const [on, setOn] = useState('student'); const [id, setId] = useState('EB-1822');
  const choose = (k) => { setOn(k); if (k === 'teacher') setId('EMP-044'); if (k === 'student' || k === 'parent') setId('EB-1822'); };
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a role">{roles.map((x) => <button key={x.id} type="button" aria-pressed={on === x.id} onClick={() => choose(x.id)} className={pill(on === x.id)}>{x.label}</button>)}</div>
        <div aria-live="polite">{roles.map((r) => <div key={r.id} hidden={r.id !== on}><h3 className="mt-8 text-3xl font-black text-slate-950">{r.can}</h3><p className="mt-2 text-lg text-slate-700">{r.where}</p><ul className="mt-6">{r.does.map((x) => <li key={x} className="flex gap-3 border-t border-slate-300 py-3 text-slate-900"><Check size={19} className="mt-0.5 shrink-0 text-[var(--cloth)]" aria-hidden="true" />{x}</li>)}</ul></div>)}</div>
        <p className="mt-6 leading-7 text-slate-700">Issue or return a book in the <a href="#desk" className="font-bold text-slate-950 underline underline-offset-4">live desk</a> and the borrower’s phone follows.</p>
      </div>
      <MyLibrary st={st} id={id} setId={setId} />
    </div>
  );
}

/* ---------- Principal's AI assistant: answers come from the demo loans ---------- */
export function AskAI({ st }) {
  const [on, setOn] = useState('overdue');
  const issued = st.loans.filter((l) => l.status === 'issued').sort((a, b) => a.due.localeCompare(b.due)); const late = issued.filter((l) => lateDays(l, st.today));
  const rows = on === 'overdue' ? late : issued;
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
      <div className="flex flex-col items-start gap-2">{[['overdue', 'Which library books are overdue?'], ['issued', 'Show me the issued books']].map(([k, x]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={`min-h-[48px] rounded-2xl px-5 py-3 text-left font-bold ${on === k ? 'bg-[var(--brass)] text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}`}>{x}</button>)}<p className="mt-4 leading-7 text-white/85">The assistant reads the live loan list and shows where the answer came from. It does not issue, return or decide anything.</p></div>
      <div className="rounded-3xl bg-white p-5 text-slate-900 md:p-6" aria-live="polite"><p className="flex gap-3 text-lg font-bold leading-7"><Bot size={22} className="mt-0.5 shrink-0 text-[var(--cloth)]" aria-hidden="true" />Library has {issued.length} matching issue records. {late.length} currently issued {late.length === 1 ? 'item is' : 'items are'} overdue.</p><ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">{rows.slice(0, 5).map((l) => <li key={l.id} className="flex flex-wrap justify-between gap-x-4 py-2.5"><span><b>{bookOf(l.barcode).title}</b>, {l.who.name}</span><span className={lateDays(l, st.today) ? 'font-bold text-red-700' : 'text-slate-700'}>due {fmt(l.due)}</span></li>)}{!rows.length && <li className="py-3">Nothing to show right now.</li>}</ul><p className="mt-3 text-sm text-slate-600">Source: Library, live issue records. Sample data.</p></div>
    </div>
  );
}

/* ---------- Workflow: one book travels through seven steps ---------- */
export function Flow() {
  const box = useRef(null); const inView = useInView(box, { amount: 0.4 }); const reduce = useReducedMotion();
  const [i, setI] = useState(0); const [auto, setAuto] = useState(true); const run = auto && inView && !reduce;
  useEffect(() => { if (!run) return undefined; const t = setInterval(() => setI((x) => (x + 1) % flow.length), 2600); return () => clearInterval(t); }, [run]);
  return (
    <div ref={box}>
      <div className="relative hidden md:block" aria-hidden="true"><div className="absolute inset-x-[7%] top-7 h-1 rounded bg-slate-200"><div className={`${s.bar} h-full rounded bg-[var(--cloth)]`} style={{ width: `${(i / (flow.length - 1)) * 100}%` }} /></div></div>
      <ol className="relative grid grid-cols-1 gap-1 md:grid-cols-7 md:gap-4">{flow.map(([t, x], n) => <li key={t}><button type="button" aria-current={n === i ? 'step' : undefined} onClick={() => { setAuto(false); setI(n); }} className="flex w-full items-start gap-4 rounded-2xl py-3 text-left md:flex-col md:items-center md:py-0 md:text-center"><span className={`grid h-14 w-11 shrink-0 place-items-center rounded-md text-lg font-black transition ${n <= i ? 'bg-[var(--cloth)] text-white' : 'bg-slate-200 text-slate-800'} ${n === i ? 'md:-translate-y-2 shadow-xl shadow-slate-900/25' : ''}`}>{n + 1}</span><span><b className="block text-lg text-slate-950">{t}</b><span className="block text-sm leading-6 text-slate-700">{x}</span></span></button></li>)}</ol>
      <button type="button" onClick={() => setAuto(!auto)} className="mt-6 hidden min-h-[44px] items-center gap-2 font-bold text-slate-950 motion-safe:md:inline-flex">{auto ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{auto ? 'Pause' : 'Play the steps'}</button>
    </div>
  );
}

export function StatusList() {
  return <dl className="grid gap-x-10 sm:grid-cols-2">{statuses.map(([k, t, x]) => <div key={k} className="border-t border-slate-300 py-4"><dt className="font-black text-slate-950">{t}</dt><dd className="leading-7 text-slate-700">{x}</dd></div>)}</dl>;
}

export function Links({ items }) {
  return <ul className="grid gap-x-12 md:grid-cols-2">{items.map(([href, t, x]) => <li key={href} className="border-t border-slate-300"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-lg text-slate-950 group-hover:text-[var(--cloth)]">{t}</b><span className="leading-6 text-slate-700">{x}</span></span><ArrowRight size={18} className="shrink-0 text-[var(--cloth)]" aria-hidden="true" /></Link></li>)}</ul>;
}
