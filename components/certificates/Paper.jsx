import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Minus, Plus, Printer, X } from 'lucide-react';
import { docOf, personOf } from '../../data/certificates';
import { contrast, inkOn, letters, tones } from '../brandapp/brand';
import Portrait from '../reportcard/Portrait';
import { SAMPLE, TODAY, feeRows, money, numbers, pay, reach, rupees, titles } from './model';
import s from '../../styles/Certificates.module.css';

export const dims = (o) => (o.wide ? [1123, 794] : [794, 1123]);
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export const Logo = ({ o, size = 84 }) => <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white" style={{ width: size, height: size, border: `${Math.max(2, size / 28)}px solid var(--p)`, color: 'var(--pt)', fontSize: size * 0.34, fontWeight: 800, lineHeight: 1 }}>{o.logo ? <img src={o.logo} alt="" className="h-full w-full object-contain" style={{ padding: size * 0.1 }} /> : letters(o)}</span>;
const nameOf = (o) => o.name.trim() || 'Your Institution';

/* E: the ERP fills it in from a record. T: a person types it. The studio can colour both. */
const E = ({ children }) => <b data-by="erp">{children}</b>;
const T = ({ children }) => <b data-by="staff">{children}</b>;
const Sign = ({ names }) => <div className="mt-auto flex w-full items-end justify-between gap-8 pt-12">{names.map((n) => <p key={n} className="flex-1 border-t border-slate-500 pt-1.5 text-center text-[15px] leading-tight text-slate-700">{n}<span className="block text-[13px] text-slate-600">Signature placeholder</span></p>)}</div>;
const Seal = () => <span className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-full border border-dashed border-slate-400 text-center text-[12px] leading-tight text-slate-600">Space for<br />the seal</span>;

function Letterhead({ o }) {
  const small = o.wide ? 74 : 88; const band = o.look === 'band'; const mid = o.look === 'classic';
  const lines = <><p style={{ fontSize: nameOf(o).length > 34 ? 25 : 32, color: band ? 'inherit' : 'var(--pt)' }} className="break-words font-bold leading-[1.12]">{nameOf(o)}</p><p className="mt-1 text-[15px] leading-snug">{[o.address, o.more].filter(Boolean).join('. ')}</p></>;
  if (band) return <header className="flex items-center gap-6 px-[60px] py-7" style={{ background: 'var(--p)', color: 'var(--on)', borderBottom: '7px solid var(--s)' }}><Logo o={o} size={small} /><div className="min-w-0 flex-1">{lines}</div></header>;
  if (mid) return <header className="px-[70px] pt-[50px] text-center"><div className="flex items-center justify-center gap-6"><Logo o={o} size={small} /><div className="min-w-0">{lines}</div></div><div className="mx-auto mt-4 h-[3px] w-full" style={{ background: 'linear-gradient(90deg,transparent,var(--s) 20% 80%,transparent)' }} /></header>;
  return <header className="mx-[60px] flex items-center gap-6 border-b-2 pb-5 pt-11" style={{ borderColor: 'var(--p)' }}><Logo o={o} size={small} /><div className="min-w-0 flex-1">{lines}</div></header>;
}

function Tc({ o, p, on }) {
  const rows = [['Name of the student', <E key="a">{p.name}</E>], ...(on('parents') ? [['Mother’s name', <E key="a">{p.mother}</E>], ['Father’s name', <E key="a">{p.father}</E>]] : []), ['Nationality', <E key="a">Indian</E>], ['Date of birth, in figures', <E key="a">{p.dob}</E>], ['Date of birth, in words', <E key="a">{p.dobWords}</E>], ['Date and class of first admission', <span key="a"><E>{p.joined}</E>, <T>{p.first}</T></span>], ['Class last studied', <E key="a">{p.cls}{p.at === 'school' ? ` (${p.clsWords})` : ''}</E>], ['Academic session', <T key="a">{o.session}</T>], ['Result of the last examination', <T key="a">Passed</T>], ['Subjects studied', <T key="a">{p.subjects}</T>], ['Qualified for promotion', <T key="a">Yes</T>], ['Fees paid up to', <T key="a">{o.session === '2026-27' ? 'December 2026' : 'March 2026'}</T>], ['Working days and days present', <T key="a">{p.days[0]} and {p.days[1]}</T>], ['Games and activities', <T key="a">{p.extra}</T>], ['Date of application', <T key="a">22 December 2026</T>], ['Reason for leaving', <T key="a">Family is moving to another city</T>], ['Remarks', <T key="a">None</T>]];
  return <ol className="text-[16px] leading-[1.38]">{rows.map(([k, v], i) => <li key={k} className="flex items-baseline gap-3 border-b border-dotted border-slate-400 py-[5px]"><span className="w-7 shrink-0 tabular-nums text-slate-600">{i + 1}.</span><span className="w-[250px] shrink-0">{k}</span><span className="min-w-0 flex-1">{v}</span></li>)}</ol>;
}
function Fee({ o, p, on }) {
  const r = feeRows(p.id, o.session, o.fee); const [a, z] = reach(o.session); const c = o.fee.concession; const cell = 'border border-slate-300 px-4 py-[9px]';
  return <><p>This is to certify that <E>{p.name}</E>{on('parents') && <>, {p.he} of <E>{p.father}</E> and <E>{p.mother}</E></>}, {p.at === 'school' ? 'Admission' : 'Roll'} No. <E>{p.adm}</E>, <E>{p.cls}</E>, has paid the following fees for the session <E>{o.session}</E>, from <E>{a}</E> to <E>{z}</E>.</p>
    {(on('address') || on('contact')) && <p className="mt-2 text-[16px]">{on('address') && <>Address: <E>{p.address}</E>. </>}{on('contact') && <>Contact: <E>{p.phone}</E>.</>}</p>}
    <table className="mt-5 w-full border-collapse text-[17px] leading-tight"><thead><tr style={{ background: 'var(--p)', color: 'var(--on)' }}><th scope="col" className={`${cell} text-left`}>Fee particulars</th>{c && <th scope="col" className={`${cell} text-right`}>Concession (₹)</th>}<th scope="col" className={`${cell} text-right`}>Amount paid (₹)</th></tr></thead>
      <tbody>{r.rows.map((x) => <tr key={x.key}><th scope="row" className={`${cell} text-left font-normal`}>{x.key === 'group' || o.fee.names[x.key] ? <T>{x.name}</T> : <E>{x.name}</E>}</th>{c && <td className={`${cell} text-right tabular-nums`}>{money(x.off)}</td>}<td className={`${cell} text-right tabular-nums`}><E>{money(x.paid)}</E></td></tr>)}
        <tr className="font-bold" style={{ background: 'color-mix(in srgb,var(--p) 10%,white)' }}><th scope="row" className={`${cell} text-left`}>Total fee paid</th>{c && <td className={`${cell} text-right tabular-nums`}>{money(r.off)}</td>}<td data-total className={`${cell} text-right tabular-nums`}>{money(r.paid)}</td></tr></tbody></table>
    <p className="mt-4">Amount in words: <b>{rupees(r.paid)}</b></p>{c && r.off > 0 && <p className="mt-1 text-[15px]">The concession is shown for information. It is not part of the amount paid.</p>}{on('purpose') && <p className="mt-2">Purpose: <T>Reimbursement of tuition fee</T></p>}</>;
}
function Slip({ p }) {
  const y = pay(p); const col = (t, l, k, v) => <table className="w-full text-[17px]"><caption className="px-3 py-2 text-left font-bold" style={{ background: 'color-mix(in srgb,var(--p) 12%,white)' }}>{t}</caption><tbody>{l.map(([a, b]) => <tr key={a} className="border-b border-slate-200"><th scope="row" className="px-3 py-2 text-left font-normal">{a}</th><td className="px-3 py-2 text-right tabular-nums"><E>{money(b)}</E></td></tr>)}<tr className="font-bold"><th scope="row" className="px-3 py-2 text-left">{k}</th><td className="px-3 py-2 text-right tabular-nums">{money(v)}</td></tr></tbody></table>;
  return <><dl className="grid grid-cols-2 gap-x-8 gap-y-2 text-[17px]">{[['Employee', p.name], ['Employee ID', p.code], ['Designation', p.post], ['Department', p.dept], ['Salary month', 'November 2026'], ['Days paid', '30 of 30']].map(([k, v]) => <div key={k}><dt className="text-[15px] leading-tight text-slate-600">{k}</dt><dd className="leading-snug"><E>{v}</E></dd></div>)}</dl>
    <div className="mt-6 grid grid-cols-2 items-start gap-6">{col('Earnings (₹)', y.earn, 'Gross pay', y.gross)}{col('Deductions (₹)', y.cut, 'Total deductions', y.less)}</div>
    <p className="mt-6 flex items-baseline justify-between px-4 py-3 text-[24px] font-bold" style={{ background: 'var(--p)', color: 'var(--on)' }}><span>Net pay</span><span data-net className="tabular-nums">₹{money(y.net)}</span></p><p className="mt-3">{rupees(y.net)}</p></>;
}
/* eslint-disable react/jsx-key -- Body wraps every item in a keyed paragraph. */
function prose({ o, p, on }) {
  const parents = on('parents') && p.father && <>, {p.he} of <E>{p.father}</E> and <E>{p.mother}</E>,</>; const no = p.at === 'school' ? 'Admission No.' : 'Roll No.'; const us = <E>{nameOf(o)}</E>; const y = p.basic ? pay(p) : null; const first = p.name.split(' ')[0]; const his = p.she === 'He' ? 'his' : 'her';
  return {
    bonafide: () => [<>This is to certify that <E>{p.name}</E>{parents} is a bonafide student of {us}, enrolled in <E>{p.cls}</E> for the academic session <E>{o.session}</E>.</>, <>{no}: <E>{p.adm}</E>. Date of birth in our records: <E>{p.dob}</E> (<E>{p.dobWords}</E>).</>, on('address') && <>Address: <E>{p.address}</E>.</>, <>This certificate is issued at the request of the student{on('purpose') && <> for <T>opening a bank account</T></>}.</>],
    character: () => [<>This is to certify that <E>{p.name}</E>{parents} {no} <E>{p.adm}</E>, has been a student of {us} since <E>{p.joined}</E> and is enrolled in <E>{p.cls}</E> in session <E>{o.session}</E>.</>, <T>To the best of our knowledge, the student’s conduct during this period has been good.</T>, <>We wish <E>{first}</E> success in future studies.</>],
    migration: () => [<>This document records the approved migration request of <E>{p.name}</E>{parents} {no} <E>{p.adm}</E>, enrolled in <E>{p.cls}</E>, session <E>{o.session}</E>.</>, on('purpose') && <>It is issued for <T>admission to another university</T>.</>, <>It is subject to university and statutory requirements.</>, <>Request number: <E>SAMPLE-CSR-000126</E>. Verification code: <E>SAMPLE-CODE</E>.</>],
    appointment: () => [<>Dear <E>{p.name}</E>,</>, <>We are pleased to offer you the post of <E>{p.post}</E> at {us}, with effect from <T>{p.joined}</T>.</>, <T>The appointment carries a probation period of one year. Your duties, working hours and leave follow the service rules of the institution, a copy of which is attached.</T>, <>Please acknowledge this letter to confirm that you accept these terms.</>],
    relieving: () => [<>This is to confirm that <E>{p.name}</E>, <E>{p.post}</E> (<E>{p.code}</E>), served at {us} from <T>{p.joined}</T> to <T>24 December 2026</T>.</>, <T>{first} has handed over all charge and records and is relieved of {his} duties from the close of working hours on 24 December 2026.</T>, <>We thank <E>{first}</E> for {his} service and wish {p.she === 'He' ? 'him' : 'her'} well.</>],
    salary: () => [<>This is to certify that <E>{p.name}</E>, <E>{p.post}</E> (<E>{p.code}</E>), has been employed at {us} since <T>{p.joined}</T>.</>, <>{p.she === 'He' ? 'His' : 'Her'} gross salary for November 2026 was <T>₹{money(y.gross)}</T>. After deductions of <T>₹{money(y.less)}</T>, the net salary was <T>₹{money(y.net)}</T> (<T>{rupees(y.net)}</T>).</>, <>This certificate is issued at the employee’s request for <T>a bank loan application</T>.</>],
    duty: () => [<><E>{p.name}</E>, <E>{p.post}</E>, is assigned invigilation duty as follows.</>, <><E>Term II Mathematics examination</E><br />Date: <E>12 January 2027</E><br />Time: <E>9:30 am to 12:30 pm</E>, reporting at <E>9:00 am</E><br />Room: <E>Hall 2</E></>, <>Please collect the question papers from the examination office. If you cannot attend, inform the examination in-charge so that a replacement can be arranged.</>],
    responsibility: () => [<>Dear <E>{p.name}</E>,</>, <>You are given the responsibility of <T>House In-charge, Blue House</T> at {us} for the session <T>{o.session}</T>, in addition to your work as <E>{p.post}</E>.</>, <T>You will guide the house council, plan the monthly house activity and keep its record.</T>, <>Please acknowledge this letter.</>],
  }[o.doc]?.().filter(Boolean);
}
/* eslint-enable react/jsx-key */
const signs = { tc: ['Prepared by', 'Checked by', 'Principal'], fee: ['Accounts Officer', 'Principal'], bonafide: ['Class Teacher', 'Principal'], payslip: ['Prepared by', 'Accounts'], award: ['Event In-charge', 'Principal'], duty: ['Examination In-charge', 'Principal'] };

function Body({ o, p, on }) {
  const x = { o, p, on };
  if (o.doc === 'award') return <div className="flex flex-1 flex-col items-center justify-center text-center"><p className="text-[22px]">This certificate is presented to</p><p className="mt-3 text-[58px] font-semibold italic leading-tight" style={{ color: 'var(--pt)' }}><E>{p.name}</E></p><p className="mt-2 text-[20px]"><E>{p.cls}</E></p><p className="mt-6 max-w-[640px] text-[22px] leading-snug">for <T>{p.at === 'school' ? 'first place in the Inter-House Science Quiz' : 'first place in the Commerce Case Study Contest'}</T>, held on <T>18 December 2026</T>.</p></div>;
  if (o.doc === 'tc') return <Tc {...x} />; if (o.doc === 'fee') return <Fee {...x} />; if (o.doc === 'payslip') return <Slip {...x} />;
  return <div className="space-y-7 text-[22px] leading-[1.75]">{prose(x).map((t, i) => <p key={i}>{t}</p>)}</div>;
}
export function Page({ o }) {
  const fit = useRef(null); const [w, h] = dims(o); const p = personOf(o.person); const on = (k) => !o.hide.includes(k); const t = tones({ p: o.p, s: o.s, name: o.name, dark: false }); const d = docOf(o.doc); const award = o.doc === 'award'; const toWhom = ['bonafide', 'fee', 'salary', 'character', 'relieving'].includes(o.doc);
  // Long names or extra rows: the page is laid out a little larger and scaled down, so nothing is cut off.
  useLayout(() => { const el = fit.current; let live = true; const run = () => { if (!live) return; for (let f = 1; f > 0.66; f -= 0.02) { Object.assign(el.style, { width: `${w / f}px`, height: `${h / f}px`, transform: `scale(${f})` }); if (el.scrollHeight <= el.clientHeight + 1) break; } }; run(); document.fonts?.ready.then(run); return () => { live = false; }; }, [o, w, h]);
  return (
    <div data-page data-doc={o.doc} className={`${s.page} ${o.trace ? s.trace : ''} ${o.look === 'band' ? '' : s[o.look]}`} style={{ width: w, height: h, '--p': t['--p'], '--on': t['--on'], '--s': o.s, '--pt': contrast(o.p, '#ffffff') > 4.6 ? o.p : t['--pw'], '--os': inkOn(o.s) }}>
      <span aria-hidden="true" className={s.void}>SAMPLE</span>
      <div ref={fit} className={s.fit} style={{ width: w, height: h }}>
        <Letterhead o={o} />
        <div className={`flex min-h-0 flex-1 flex-col px-[70px] pt-5 ${o.wide ? "pb-[70px]" : "pb-[46px]"}`}>
          <p className="text-center font-sans text-[15px] font-extrabold tracking-[.06em] text-[#c81f35]">{SAMPLE}</p>
          <p className={`mt-4 text-balance text-center font-bold leading-[1.1] ${award ? 'text-[46px]' : 'text-[36px]'}`} style={{ color: 'var(--pt)' }}>{o.heading.trim() || titles[o.doc]}</p>
          <div className="mt-4 flex justify-between gap-6 text-[16px]"><span>No. <E>SAMPLE-{numbers[o.doc]}</E></span><span>Date: <E>{TODAY}</E></span></div>
          {toWhom && !(o.wide && o.doc === 'fee') && <p className="mt-6 text-center text-[17px] font-bold tracking-wide">To whom it may concern</p>}
          <div className={`mt-5 flex flex-col ${award ? 'flex-1' : ''}`}>{on('photo') && d.fields.some((f) => f[0] === 'photo') && !award ? <div className="flex gap-8"><div className="min-w-0 flex-1"><Body o={o} p={p} on={on} /></div><Portrait look={p.look} name={p.name} className="h-[165px] w-[132px] shrink-0 border border-slate-400 p-1" /></div> : <Body o={o} p={p} on={on} />}</div>
          <div className="mt-auto flex items-end gap-8 pt-6">{on('seal') && <Seal />}<div className="flex flex-1"><Sign names={signs[o.doc] || ['Principal']} /></div></div>
        </div>
      </div>
    </div>
  );
}
export const describe = (o) => `Sample ${titles[o.doc].toLowerCase()} for ${personOf(o.person).name}, a fictional ${personOf(o.person).kind}, on the letterhead of ${nameOf(o)}. Marked as a sample, not an official document.`;

/* Scales an A4 page to its container. The CSS formula works before JavaScript. */
export function Sheet({ o, className = '', label = true }) {
  const ref = useRef(null); const [w, h] = dims(o); const [k, setK] = useState(null);
  useEffect(() => { const el = ref.current; const f = () => setK(el.clientWidth / w); f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect(); }, [w]);
  return <div ref={ref} data-nosnippet="" className={`${s.sheet} ${className}`} style={{ aspectRatio: `${w} / ${h}` }} {...(label ? { role: 'img', 'aria-label': describe(o) } : { 'aria-hidden': true })}><div className={s.scaler} style={{ '--w': `${w}px`, ...(k ? { transform: `scale(${k})` } : {}) }}><Page o={o} /></div></div>;
}
export function LazySheet(props) {
  const ref = useRef(null); const [on, setOn] = useState(false); const [w, h] = dims(props.o);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '600px' }); io.observe(ref.current); return () => io.disconnect(); }, []);
  return <div ref={ref} className="w-full bg-white" style={{ aspectRatio: `${w} / ${h}` }}>{on && <Sheet {...props} />}</div>;
}
export function PaperButton({ o, onOpen, className = '' }) {
  return <button type="button" onClick={() => onOpen(o)} aria-label={`Open the sample ${titles[o.doc].toLowerCase()} in full screen`} className={`group/p relative block w-full ${className}`}><LazySheet o={o} label={false} /><span aria-hidden="true" className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#24134f] text-white transition group-hover/p:scale-110"><Maximize2 size={18} /></span></button>;
}
/* Prints only the page. "Save as PDF" in the print window makes the PDF, with the visitor's own branding, on their own device. */
export function usePrint() {
  const [job, setJob] = useState(null);
  useEffect(() => {
    if (!job) return undefined;
    const title = document.title; document.title = job.node ? 'Sample ID cards' : `Sample ${titles[job.doc]}`; const done = () => setJob(null); window.addEventListener('afterprint', done);
    const t = setTimeout(async () => { await Promise.all([...document.querySelectorAll('[data-print] img')].map((i) => i.decode?.().catch(() => {}))); window.print(); }, 120);
    return () => { clearTimeout(t); document.title = title; window.removeEventListener('afterprint', done); };
  }, [job]);
  const node = job && createPortal(<div data-print className={`${s.root} ${s.print}`}><style>{`@media print{@page{size:A4 ${job.wide ? 'landscape' : 'portrait'};margin:0}body>*:not([data-print]){display:none!important}html,body{margin:0!important;padding:0!important;background:#fff!important}}`}</style>{job.node || <Page o={job} />}</div>, document.body);
  return [setJob, node];
}
export function Viewer({ o, onClose, onPrint, onEdit }) {
  const ref = useRef(null); const box = useRef(null); const [z, setZ] = useState(1); const [fit, setFit] = useState(700); const [w, h] = o ? dims(o) : [794, 1123];
  useEffect(() => { const d = ref.current; if (o && !d.open) d.showModal(); if (!o && d.open) d.close(); }, [o]);
  useEffect(() => { if (!o) return undefined; setZ(1); const f = () => { const r = box.current; if (r) setFit(Math.max(240, window.innerWidth < 768 ? r.clientWidth - 24 : Math.min(r.clientWidth - 24, ((r.clientHeight - 24) * w) / h))); }; f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, [o, w, h]);
  const b = 'inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full px-3 font-semibold hover:bg-white/15 disabled:opacity-40'; const step = (n) => setZ((x) => Math.min(4, Math.max(1, x + n)));
  return <dialog ref={ref} className={s.viewer} aria-label="Sample document, full screen" onClose={onClose}>{o && <div className="flex h-full flex-col"><div className="flex flex-wrap items-center justify-between gap-1 px-3 py-2 text-white md:px-6"><p className="font-bold">{titles[o.doc]}<span className="ml-2 hidden font-normal text-white/85 sm:inline">Sample, fictional details</span></p>
    <div className="flex items-center"><button type="button" className={b} onClick={() => step(-0.5)} disabled={z <= 1} aria-label="Zoom out"><Minus size={19} aria-hidden="true" /></button><output className="w-14 text-center text-sm tabular-nums" aria-live="polite">{Math.round(z * 100)}%</output><button type="button" className={b} onClick={() => step(0.5)} disabled={z >= 4} aria-label="Zoom in"><Plus size={19} aria-hidden="true" /></button><button type="button" className={b} onClick={() => onPrint(o)} aria-label="Print or save as PDF"><Printer size={18} aria-hidden="true" /><span className="hidden md:inline">Print or save PDF</span></button>{onEdit && <button type="button" className={b} onClick={() => onEdit(o)}>Edit</button>}<button type="button" className={b} onClick={onClose} aria-label="Close"><X size={21} aria-hidden="true" /></button></div></div>
    <div ref={box} className="flex-1 overflow-auto overscroll-contain p-3" tabIndex={0} role="region" aria-label="Document page"><div className="mx-auto" style={{ width: fit * z }}><Sheet o={o} label={false} /></div></div></div>}</dialog>;
}
