import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SampleTag, Tabs, panelProps } from '../invigilation/ui';
import { average, paperResult, scale } from './engine';
import { track } from '../../utils/track';
import s from '../../styles/CollegeExam.module.css';

const th = [{ name: 'Internal', max: 30, weight: 30, min: 0, must: false }, { name: 'End-semester', max: 70, weight: 70, min: 28, must: true }];
const pr = [{ name: 'Internal', max: 20, weight: 40, min: 0, must: false }, { name: 'Practical', max: 30, weight: 60, min: 12, must: true }];
const list = [
  { code: 'BCA301', name: 'Data Structures', cr: 4, parts: th, m: [24, 51] },
  { code: 'BCA302', name: 'Database Systems', cr: 4, parts: th, m: [22, 47] },
  { code: 'BCA303', name: 'Discrete Mathematics', cr: 3, parts: th, m: [18, 40] },
  { code: 'BCA304', name: 'Database Lab', cr: 2, parts: pr, m: [17, 27] },
  { code: 'BCA305', name: 'Web Design (elective)', cr: 3, parts: th, m: [26, 58] },
];
const earlier = [{ sem: 1, credits: 20, points: 150 }, { sem: 2, credits: 21, points: 162 }];
const tabs = [{ id: 'calc', label: 'Calculate SGPA' }, { id: 'card', label: 'Semester grade card' }, { id: 'all', label: 'Transcript' }, { id: 'back', label: 'Backlogs' }];
const f2 = (x) => x.toFixed(2);
const Doc = ({ title, children }) => <div className={`${s.doc} mx-auto max-w-3xl rounded-sm p-5 sm:p-9`}><div className={`${s.serif} border-b-2 border-slate-900 pb-3 text-center`}><p className="text-xl font-bold sm:text-2xl">Sample College of Arts and Science</p><p>Knowledge Road, Sample City</p></div><h3 className="mt-3 text-center text-lg font-black">{title}</h3><dl className="mt-3 grid gap-x-8 text-sm sm:grid-cols-2">{[['Student', 'Sample Student'], ['Program', 'BCA, Semester 3'], ['University roll no.', 'SAMPLE-0301'], ['Academic year', '2026-27']].map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-b border-slate-200 py-1.5"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>{children}<p className="mt-5 text-xs">Document reference: SAMPLE. Not a real academic record.</p></div>;

// One set of marks feeds the calculator, the grade card, the transcript and the backlog list, as published results do in the ERP.
export default function ResultLab() {
  const [marks, setMarks] = useState(list.map((p) => p.m));
  const [tab, setTab] = useState('calc');
  const [again, setAgain] = useState({}); // code → 'registered' | { pct }
  const [score, setScore] = useState(55);
  const rows = list.map((p, i) => {
    const r = paperResult(p.parts, marks[i], p.cr); const re = again[p.code];
    if (!r.passed && re?.pct >= 40) { const [, letter, gp] = scale.find(([min]) => re.pct >= min); return { ...p, ...r, credits: p.cr, pct: re.pct, letter, gp, points: p.cr * gp, passed: true, cleared: true }; }
    return { ...p, ...r, credits: p.cr };
  });
  const sg = average(rows); const cg = average([...earlier, { credits: sg.credits, points: sg.points }]);
  const earned = rows.filter((r) => r.passed).reduce((a, r) => a + r.cr, 0);
  const open = rows.filter((r) => !r.passed); const cleared = rows.filter((r) => r.cleared);
  const set = (i, j, v) => { setMarks((x) => x.map((r, a) => (a === i ? r.map((y, b) => (b === j ? v : y)) : r))); setAgain((x) => ({ ...x, [list[i].code]: undefined })); };
  const demo = (v) => { set(2, 1, v); track('college_exam_result_demo'); };
  const total = <div className="mt-4 grid grid-cols-3 gap-px bg-slate-300 text-center">{[['Credits earned', `${earned} of ${sg.credits}`], ['SGPA', f2(sg.value)], ['Result', open.length ? 'REAPPEAR' : 'PASS']].map(([k, v]) => <div key={k} className="bg-slate-100 px-1 py-3"><p className="text-xs">{k}</p><p className="text-lg font-black sm:text-2xl">{v}</p></div>)}</div>;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><Tabs tabs={tabs} value={tab} onChange={setTab} label="Semester result views" idBase="result" dark /><SampleTag dark /></div>
      <div {...panelProps('result', tab)} className="mt-5">
        {tab === 'calc' && <div className="overflow-hidden rounded-3xl bg-white text-slate-700">
          <div className="grid lg:grid-cols-[1fr_19rem]">
            <ul className="min-w-0 px-4 md:px-7">{rows.map((r, i) => <li key={r.code} className="grid grid-cols-2 items-start gap-x-3 gap-y-2 border-b border-slate-200 py-4 last:border-0 md:grid-cols-[1.5fr_.9fr_.9fr_1.1fr]">
              <p className="col-span-2 md:col-span-1"><b className="block leading-5 text-slate-950">{r.name}</b><span className="text-sm">{r.code}, {r.cr} credits</span></p>
              {r.parts.map((c, j) => { const ab = marks[i][j] === 'AB'; return <div key={c.name}><label className="block text-xs font-bold text-slate-600">{c.name}, of {c.max}<input type="number" inputMode="numeric" disabled={ab} min="0" max={c.max} value={ab ? '' : marks[i][j]} placeholder={ab ? 'Absent' : ''} aria-label={`${r.name}, ${c.name} marks out of ${c.max}`} onChange={(e) => set(i, j, Math.max(0, Math.min(c.max, Number(e.target.value) || 0)))} className={`${s.field} mt-1 text-base disabled:bg-slate-100`} /></label>{j === 1 && <label className="flex min-h-[44px] items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={ab} aria-label={`${r.name}, absent`} onChange={(e) => set(i, j, e.target.checked ? 'AB' : 0)} className="h-5 w-5 accent-[#cc4a10]" /> Absent</label>}</div>; })}
              <p className="col-span-2 flex items-baseline justify-between gap-3 md:col-span-1 md:block md:text-right"><span className={`text-2xl font-black ${r.passed ? 'text-slate-950' : 'text-rose-800'}`}>{r.letter} <span className="text-base font-bold">{r.pct}%</span></span><span className="block text-sm font-semibold">{r.cleared ? 'Cleared on reappear, ' : ''}{r.passed ? `${r.cr} × ${r.gp} = ${r.points}` : `${r.why}, 0 points`}</span></p>
            </li>)}</ul>
            <div className="bg-orange-100 p-5 text-slate-900 md:p-7" role="status">
              <p className="font-bold">SGPA, semester 3</p><p className="text-6xl font-black tabular-nums tracking-tight text-slate-950">{f2(sg.value)}</p><p className="mt-1 leading-6">{sg.points} credit points ÷ {sg.credits} credits attempted</p>
              <p className="mt-6 border-t border-orange-300 pt-5 font-bold">CGPA, three semesters</p><p className="text-4xl font-black tabular-nums text-slate-950">{f2(cg.value)}</p><p className="mt-1 leading-6">{cg.points} ÷ {cg.credits}</p>
              <p className="mt-6 border-t border-orange-300 pt-5 leading-6">{open.length ? `${open.length} backlog${open.length > 1 ? 's' : ''} opened. Credits earned: ${earned} of ${sg.credits}.` : `All ${sg.credits} credits earned.`}</p>
              <button type="button" onClick={() => demo(open.length ? 40 : 21)} className="mt-3 inline-flex min-h-[48px] items-center rounded-full bg-slate-950 px-5 py-2.5 text-left font-bold leading-5 text-white">{open.length && !(open.length === 1 && open[0].code === 'BCA303') ? 'Fix Discrete Mathematics' : open.length ? 'Undo the failed paper' : 'See what a failed paper does'}</button>
            </div>
          </div>
        </div>}
        {tab === 'card' && <Doc title="Semester Grade Card"><div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Grade card table"><table className="w-full min-w-[30rem] text-sm"><thead><tr className="border-y-2 border-slate-900 text-left">{['Paper', 'Credits', 'Int.', 'Ext. / Pr.', '%', 'Grade', 'GP', 'Points'].map((x) => <th key={x} scope="col" className="py-2 pr-2">{x}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={r.code} className="border-b border-slate-200"><th scope="row" className="py-2 pr-2 text-left font-semibold">{r.name}{r.cleared && ' *'}</th><td>{r.cr}</td><td>{marks[i][0]}</td><td>{marks[i][1]}</td><td>{r.pct}</td><td className="font-bold">{r.letter}</td><td>{r.gp}</td><td>{r.points}</td></tr>)}</tbody></table></div>{cleared.length > 0 && <p className="mt-2 text-xs">* Cleared in a reappear attempt.</p>}{total}</Doc>}
        {tab === 'all' && <Doc title="Consolidated Academic Transcript"><table className="mt-4 w-full text-sm"><thead><tr className="border-y-2 border-slate-900 text-left">{['Semester', 'Credits', 'Points', 'SGPA'].map((x) => <th key={x} scope="col" className="py-2">{x}</th>)}</tr></thead><tbody>{[...earlier, { sem: 3, ...sg }].map((x) => <tr key={x.sem} className="border-b border-slate-200"><th scope="row" className="py-2.5 text-left font-semibold">Semester {x.sem}</th><td>{x.credits}</td><td>{x.points}</td><td className="font-bold">{f2(x.points / x.credits)}</td></tr>)}</tbody></table><p className="mt-5 text-center text-lg">CGPA <b className="text-3xl font-black">{f2(cg.value)}</b></p></Doc>}
        {tab === 'back' && <div className="mx-auto max-w-3xl rounded-3xl bg-white p-5 text-slate-700 md:p-8"><h3 className="text-2xl font-black text-slate-950">Backlog and reappear</h3>
          {!open.length && !cleared.length && <div className="mt-3"><p className="leading-7">No open backlogs. A failed or absent paper appears here when the result is published.</p><button type="button" onClick={() => demo(21)} className="btn-primary mt-4">Fail one paper to see it</button></div>}
          <ul className="mt-3">{open.map((r) => { const st = again[r.code]; return <li key={r.code} className="border-t border-slate-200 py-5"><div className="flex flex-wrap items-baseline justify-between gap-3"><b className="text-lg text-slate-950">{r.name}</b><span className="font-bold text-rose-800">{st?.pct !== undefined ? 'Still a backlog' : st ? 'Registered' : 'Pending'}</span></div><p className="leading-7">{st?.pct !== undefined ? `The reappear result was ${st.pct}%. The student can register again.` : `${r.why}.`}</p>
            {st === 'registered' ? <div className="mt-3 flex flex-wrap items-end gap-4"><label className="min-w-[13rem] flex-1 text-sm font-bold text-slate-950">Reappear result: {score}%<input type="range" min="20" max="90" value={score} onChange={(e) => setScore(Number(e.target.value))} className={`${s.range} block`} /></label><button type="button" onClick={() => setAgain((x) => ({ ...x, [r.code]: { pct: score } }))} className="btn-primary">Publish reappear result</button></div> : <button type="button" onClick={() => setAgain((x) => ({ ...x, [r.code]: 'registered' }))} className="btn-primary mt-3">Register for reappear</button>}</li>; })}
            {cleared.map((r) => <li key={r.code} className={`${s.pop} border-t border-slate-200 py-5`}><div className="flex flex-wrap items-baseline justify-between gap-3"><b className="text-lg text-slate-950">{r.name}</b><span className="font-bold text-emerald-800">Cleared with {r.pct}%</span></div><p className="leading-7">Grade {r.letter} replaces the failed result. SGPA is now {f2(sg.value)} and CGPA {f2(cg.value)}.</p></li>)}</ul></div>}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-slate-200"><p className="max-w-3xl leading-7">Sample grade scale: {scale.map(([m, l, g]) => `${l} from ${m}% (${g})`).join(', ')}. Your institution sets its own.</p><button type="button" onClick={() => { setMarks(list.map((p) => p.m)); setAgain({}); setTab('calc'); }} className="inline-flex min-h-[44px] items-center gap-2 font-bold text-orange-300 underline underline-offset-4"><RotateCcw size={16} aria-hidden="true" /> Reset the marks</button></div>
    </div>
  );
}
