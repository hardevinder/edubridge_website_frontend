import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { SampleTag } from '../invigilation/ui';
import { track } from '../../utils/track';
import s from '../../styles/CollegeExam.module.css';

const trail = ['Collected in the hall', 'Received by the exam cell', 'Bundled', 'Issued to evaluator', 'Being checked', 'Returned', 'Closed'];
const actions = ['Receive and match the count', 'Make a bundle', 'Issue to the evaluator', 'Evaluator accepts', 'Check 15 more scripts', 'Close the bundle'];
const start = [
  { id: 'B-04', paper: 'Data Structures', by: 'Dr. Iyer', n: 60, checked: 15, at: 4, due: '1 Dec', re: false },
  { id: 'B-05', paper: 'Corporate Accounting', by: 'Dr. Menon', n: 85, checked: 0, at: 0, due: '4 Dec', re: false },
  { id: 'B-06', paper: 'Organic Chemistry', by: 'Dr. Khanna', n: 53, checked: 53, at: 5, due: '2 Dec', re: false },
];

export default function ScriptTrail() {
  const [list, setList] = useState(start);
  const [sel, setSel] = useState('B-04');
  const b = list.find((x) => x.id === sel);
  const edit = (v) => setList((l) => l.map((x) => (x.id === sel ? { ...x, ...v } : x)));
  const next = () => {
    track('college_exam_script_step', { step: b.at });
    if (b.at === 4) { const c = Math.min(b.n, b.checked + 15); edit(c === b.n ? { checked: c, at: 5 } : { checked: c }); } else edit({ at: b.at + 1, re: false });
  };
  const sum = (f) => list.reduce((a, x) => a + f(x), 0);
  const facts = [['Expected', sum((x) => x.n)], ['Collected in halls', sum((x) => x.n)], ['Received by the cell', sum((x) => (x.at >= 1 ? x.n : 0))], ['With evaluators', sum((x) => (x.at >= 3 && x.at <= 4 ? x.n : 0))], ['Checked', sum((x) => x.checked)], ['Rechecks open', sum((x) => (x.re ? 1 : 0))]];
  return (
    <div className="rounded-3xl bg-white text-slate-700">
      <dl className="grid grid-cols-2 gap-x-6 border-b border-slate-200 p-4 sm:grid-cols-3 md:p-7 lg:grid-cols-6">{facts.map(([k, v]) => <div key={k} className="py-2"><dt className="text-sm">{k}</dt><dd className="text-3xl font-black tabular-nums text-slate-950">{v}</dd></div>)}</dl>
      <div className="p-4 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Bundle {b.id}, {b.paper}</h3><SampleTag /></div>
        <ol className="mt-5 grid gap-1 md:grid-cols-7">{trail.map((t, i) => <li key={t} aria-current={i === b.at ? 'step' : undefined} className="flex items-center gap-3 md:block"><span className={`${s.cell} block h-3 w-14 shrink-0 md:w-full`}><i className={`${s.fill} ${i < b.at || b.at === 6 ? 'bg-emerald-700' : 'bg-orange-500'}`} style={{ transform: `scaleX(${i < b.at || b.at === 6 ? 1 : i === b.at ? (i === 4 ? Math.max(0.08, b.checked / b.n) : 1) : 0})` }} /></span><span className={`block py-1 text-sm leading-5 md:pr-3 md:pt-2 ${i === b.at ? 'font-black text-slate-950' : 'font-semibold'}`}>{t}</span></li>)}</ol>
        <div className="mt-5 flex flex-wrap items-center gap-3">{b.at < 6 ? <button type="button" onClick={next} className="btn-primary">{actions[b.at]} <ArrowRight size={17} aria-hidden="true" /></button> : <button type="button" onClick={() => edit({ at: 5, re: true })} className="btn-primary"><RotateCcw size={17} aria-hidden="true" /> Open an administrative recheck</button>}<p role="status" className="min-w-0 flex-1 basis-56 font-semibold leading-6 text-slate-950">{b.re ? 'A recheck is open. Close the bundle again when it is done.' : b.at === 4 ? `${b.checked} of ${b.n} checked. ${b.n - b.checked} left, due ${b.due}.` : b.at === 6 ? 'All scripts are checked and stored.' : b.at === 0 ? `The invigilator counted ${b.n} scripts for ${b.n} students present.` : `${b.n} scripts, evaluator ${b.by}.`}</p></div>
        <h3 className="mt-9 font-black text-slate-950">Progress by evaluator</h3>
        <ul className="mt-2">{list.map((x) => <li key={x.id} className="border-t border-slate-200"><button type="button" aria-pressed={x.id === sel} onClick={() => setSel(x.id)} className={`grid min-h-[60px] w-full items-center gap-x-5 gap-y-1 px-2 py-3 text-left sm:grid-cols-[1.4fr_1.2fr_.8fr_1fr] ${x.id === sel ? 'bg-orange-50' : 'hover:bg-slate-50'}`}><span><b className="block leading-5 text-slate-950">{x.by}</b><span className="text-sm">{x.paper}</span></span><span className="text-sm"><span className="block h-2.5 overflow-hidden rounded-full bg-slate-200"><span className={`${s.bar} block h-full bg-orange-500`} style={{ width: `${(x.checked / x.n) * 100}%` }} /></span>{x.checked} checked, {x.n - x.checked} pending</span><span className="text-sm">Due {x.due}</span><b className="text-sm text-slate-950">{x.re ? 'Recheck open' : trail[x.at]}</b></button></li>)}</ul>
      </div>
    </div>
  );
}
