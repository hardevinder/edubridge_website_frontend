import { useState } from 'react';
import { Lock, ScanLine, Unlock } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import s from '../../styles/CollegeExam.module.css';

const kids = ['Aanya S.', 'Dev R.', 'Fatima N.', 'Kabir M.', 'Meher P.'];
const cols = [['Mid-term', 30], ['Assignment', 10]];
const start = [['24', '8'], ['19', '7'], ['', ''], ['27', '9'], ['', '6']];
const read = [['24', '8'], ['19', '7'], ['22', '9'], ['27', '9'], ['17', '6']];
const progress = [['Computer Science', [['Dr. Iyer', 'Data Structures', 62, 62, true], ['Prof. Das', 'Database Systems', 62, 40, false]]], ['Commerce', [['Dr. Menon', 'Corporate Accounting', 88, 81, false], ['Dr. Pillai', 'Auditing', 88, 88, false]]], ['Science', [['Dr. Khanna', 'Organic Chemistry', 54, 54, true], ['Prof. Roy', 'Linear Algebra', 54, 12, false]]]];

export function MarksDesk() {
  const [m, setM] = useState(start);
  const [locked, setLocked] = useState(false);
  const [check, setCheck] = useState(false);
  const bad = (v, max) => v !== '' && (!/^\d+(\.\d+)?$/.test(v) || Number(v) > max);
  const wrong = m.flatMap((r) => r.map((v, j) => bad(v, cols[j][1]))).filter(Boolean).length;
  const empty = m.flat().filter((v) => v === '').length;
  const note = locked ? 'Locked by the examination manager. Faculty cannot change these marks.' : check ? 'AI read two rows from the photo. One value is unclear: Meher, mid-term. Check it on the paper, then confirm.' : wrong ? `${wrong} value${wrong > 1 ? 's are' : ' is'} not possible. Correct before saving.` : empty ? `${empty} marks are still missing.` : 'All marks are entered. They can be locked.';
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[.7fr_1.3fr]">
      <div><h3 className="font-black text-slate-950">The marks sheet on paper</h3><div role="img" aria-label="Made-up handwritten marks sheet for five students" className={`${s.sheet} mt-3 rounded-lg px-5 pb-8 pt-[34px] shadow-xl`}>{kids.map((k, i) => <p key={k} className={`${s.hand} grid grid-cols-[1fr_3rem_2rem]`}><span>{k}</span><span className={i === 4 && check ? 'rounded bg-orange-300/70 px-1' : 'px-1'}>{read[i][0]}</span><span>{read[i][1]}</span></p>)}</div>
        <button type="button" disabled={locked || check || !empty} onClick={() => { setM(read); setCheck(true); }} className="btn-primary mt-5 w-full disabled:!bg-slate-200 disabled:!text-slate-700 disabled:!shadow-none"><ScanLine size={18} aria-hidden="true" /> Read this sheet</button></div>
      <div className="min-w-0 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">BCA301 Data Structures</h3><SampleTag /></div>
        <table className="mt-4 w-full"><thead><tr className="text-left text-sm text-slate-950"><th scope="col" className="pb-2">Student</th>{cols.map(([c, x]) => <th key={c} scope="col" className="pb-2 pl-3">{c}<span className="block font-semibold">out of {x}</span></th>)}</tr></thead><tbody>{kids.map((k, i) => <tr key={k} className="border-t border-slate-200"><th scope="row" className="py-2 text-left font-bold text-slate-950">{k}</th>{cols.map(([c, x], j) => <td key={c} className="py-2 pl-3"><input inputMode="decimal" maxLength={5} disabled={locked} aria-label={`${c} marks for ${k}, out of ${x}`} aria-invalid={bad(m[i][j], x)} value={m[i][j]} onChange={(e) => setM((r) => r.map((row, a) => (a === i ? row.map((v, b) => (b === j ? e.target.value.trim() : v)) : row)))} className={`${s.field} max-w-[7rem] tabular-nums disabled:bg-slate-100 ${check && i === 4 && j === 0 ? '!border-amber-600 !bg-amber-50' : ''}`} /></td>)}</tr>)}</tbody></table>
        <p role="status" className={`mt-4 min-h-[3rem] font-bold leading-6 ${wrong ? 'text-rose-800' : 'text-slate-950'}`}>{note}</p>
        {check ? <button type="button" disabled={wrong > 0} onClick={() => setCheck(false)} className="btn-primary disabled:opacity-40">I checked the rows</button> : <button type="button" disabled={!locked && (wrong > 0 || empty > 0)} onClick={() => setLocked(!locked)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-6 font-bold text-white disabled:bg-slate-200 disabled:text-slate-700">{locked ? <Unlock size={17} aria-hidden="true" /> : <Lock size={17} aria-hidden="true" />}{locked ? 'Unlock as manager' : 'Lock as manager'}</button>}
      </div>
    </div>
  );
}

export function MarksProgress() {
  const [open, setOpen] = useState('Computer Science');
  return (
    <div><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-black text-slate-950">Whose marks are missing?</h3><SampleTag /></div>
      <ul className="mt-4">{progress.map(([d, rows]) => { const all = rows.reduce((a, r) => a + r[2], 0); const got = rows.reduce((a, r) => a + r[3], 0); const pct = Math.round((got / all) * 100); return <li key={d} className="border-t border-slate-300"><button type="button" aria-expanded={open === d} onClick={() => setOpen(open === d ? '' : d)} className="grid min-h-[64px] w-full grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 py-3 text-left md:grid-cols-[14rem_1fr_9rem]"><b className="text-slate-950">{d}</b><span className="order-3 col-span-2 h-4 overflow-hidden rounded-full bg-slate-200 md:order-none md:col-span-1"><span className={`${s.bar} block h-full bg-orange-500`} style={{ width: `${pct}%` }} /></span><span className="text-right font-black tabular-nums text-slate-950">{pct}% entered</span></button>
        {open === d && <dl className={`${s.pop} pb-4`}>{rows.map(([w, p, n, g, l]) => <div key={p} className="flex flex-wrap justify-between gap-x-6 border-t border-slate-200 py-2.5 md:pl-[14rem]"><dt><b className="text-slate-950">{w}</b>, {p}</dt><dd className="font-semibold">{l ? 'Locked' : g === n ? 'Complete, not locked' : `${n - g} students missing`}</dd></div>)}</dl>}</li>; })}</ul></div>
  );
}
