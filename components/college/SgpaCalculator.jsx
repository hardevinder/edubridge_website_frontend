import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

// Same rules as the EduBridge college results engine:
// total = internal + external + practical; percentage of the paper's max marks → grade from the (configurable) scale;
// pass = not absent, total ≥ minimum pass marks and grade point > 0; a fail or absence opens a backlog, a later pass clears it;
// SGPA = Σ(grade point × credits) ÷ Σ(registered credits); CGPA = Σ(SGPA × semester credits) ÷ Σ(semester credits).
const SCALE = [
  { min: 90, grade: 'A+', point: 10 }, { min: 80, grade: 'A', point: 9 }, { min: 70, grade: 'B+', point: 8 },
  { min: 60, grade: 'B', point: 7 }, { min: 50, grade: 'C', point: 6 }, { min: 40, grade: 'D', point: 5 }, { min: 0, grade: 'F', point: 0 },
];
const gradeFor = (pct) => SCALE.find((g) => pct >= g.min) || SCALE[SCALE.length - 1];

const papers = [
  { code: 'BCA-301', name: 'Data Structures', cr: 4, max: [40, 60, 0], pass: 40 },
  { code: 'BCA-302', name: 'DBMS', cr: 4, max: [40, 60, 0], pass: 40 },
  { code: 'BCA-303L', name: 'DBMS Lab', cr: 2, max: [20, 0, 30], pass: 20 },
  { code: 'BCA-304', name: 'Operating Systems', cr: 4, max: [40, 60, 0], pass: 40 },
  { code: 'BCA-305', name: 'Discrete Maths', cr: 3, max: [40, 60, 0], pass: 40 },
];
const startMarks = [[34, 49, 0], [31, 47, 0], [17, 0, 25], [22, 14, 0], [29, 38, 0]];
const earlier = [{ sem: 1, sgpa: 7.82, cr: 20 }, { sem: 2, sgpa: 8.1, cr: 21 }];

export default function SgpaCalculator() {
  const [marks, setMarks] = useState(startMarks);
  const [absent, setAbsent] = useState(papers.map(() => false));
  const [backlogs, setBacklogs] = useState([]); // codes that ever failed this session

  const rows = useMemo(() => papers.map((p, i) => {
    const total = marks[i].reduce((a, b) => a + b, 0);
    const max = p.max.reduce((a, b) => a + b, 0);
    const pct = max ? (total / max) * 100 : 0;
    const g = gradeFor(pct);
    const ab = absent[i];
    const pass = !ab && total >= p.pass && g.point > 0;
    return { ...p, total, maxM: max, grade: ab ? 'AB' : g.grade, point: ab ? 0 : g.point, status: ab ? 'absent' : pass ? 'pass' : 'fail' };
  }), [marks, absent]);

  const registered = rows.reduce((a, r) => a + r.cr, 0);
  const earned = rows.reduce((a, r) => a + (r.status === 'pass' ? r.cr : 0), 0);
  const sgpa = registered ? (rows.reduce((a, r) => a + r.point * r.cr, 0) / registered) : 0;
  const all = [...earlier, { sem: 3, sgpa: Number(sgpa.toFixed(2)), cr: registered }];
  const cgpa = all.reduce((a, s) => a + s.sgpa * s.cr, 0) / all.reduce((a, s) => a + s.cr, 0);
  const failing = rows.filter((r) => r.status !== 'pass').map((r) => r.code);
  const backlogList = [...new Set([...backlogs, ...failing])];

  const set = (i, j, v) => {
    const max = papers[i].max[j];
    const n = Math.max(0, Math.min(max, Number(v) || 0));
    setMarks((m) => m.map((row, a) => (a === i ? row.map((x, b) => (b === j ? n : x)) : row)));
    setBacklogs((b) => [...new Set([...b, ...failing])]);
  };
  const reset = () => { setMarks(startMarks); setAbsent(papers.map(() => false)); setBacklogs([]); };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_.55fr]">
      <div className="min-w-0 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="border-b border-slate-100 px-4 py-3 text-left text-xs font-bold text-slate-500">BCA · Batch 2025–28 · Semester 3 · sample student. Change any mark.</caption>
          <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
            <tr><th scope="col" className="p-3 text-left">Paper</th><th scope="col" className="p-3">Cr</th><th scope="col" className="p-3">Internal</th><th scope="col" className="p-3">External</th><th scope="col" className="p-3">Practical</th><th scope="col" className="p-3">Total</th><th scope="col" className="p-3">Grade</th><th scope="col" className="p-3">Absent</th></tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.code} className={`border-t border-slate-100 ${r.status !== 'pass' ? 'bg-red-50/60' : ''}`}>
                <th scope="row" className="p-3 text-left"><b className="block text-slate-950">{r.name}</b><small className="font-semibold text-slate-500">{r.code}</small></th>
                <td className="p-3 text-center font-bold">{r.cr}</td>
                {[0, 1, 2].map((j) => (
                  <td key={j} className="p-2 text-center">
                    {r.max[j] ? (
                      <input type="number" min="0" max={r.max[j]} value={marks[i][j]} disabled={absent[i]} onChange={(e) => set(i, j, e.target.value)} aria-label={`${r.name} ${['internal', 'external', 'practical'][j]} marks out of ${r.max[j]}`} className="w-16 rounded-lg border border-slate-200 px-2 py-1.5 text-center font-bold tabular-nums focus:border-indigo-500 focus:outline-none disabled:bg-slate-100" />
                    ) : <span className="text-slate-300">—</span>}
                    {r.max[j] ? <small className="block text-[10px] text-slate-400">/ {r.max[j]}</small> : null}
                  </td>
                ))}
                <td className="p-3 text-center font-black tabular-nums">{r.total}<small className="block text-[10px] font-semibold text-slate-400">/ {r.maxM}</small></td>
                <td className="p-3 text-center"><span className={`inline-block min-w-[38px] rounded-full px-2 py-1 text-xs font-black ${r.status === 'pass' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}`}>{r.grade}</span><small className="block text-[10px] text-slate-500">{r.point} pts</small></td>
                <td className="p-3 text-center"><input type="checkbox" checked={absent[i]} onChange={(e) => { const v = e.target.checked; setAbsent((a) => a.map((x, k) => (k === i ? v : x))); setBacklogs((b) => [...new Set([...b, ...failing])]); }} aria-label={`${r.name} absent`} className="h-4 w-4 accent-indigo-600" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
          <span className="font-bold">Grade scale (configurable):</span>
          {SCALE.map((g) => <span key={g.grade} className="rounded-full bg-slate-100 px-2 py-0.5 font-bold text-slate-700">{g.grade} ≥{g.min}% · {g.point}</span>)}
          <button type="button" onClick={reset} className="ml-auto inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline"><RotateCcw size={13} /> Reset</button>
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900 to-violet-700 p-6 text-white shadow-xl">
          <p className="text-xs font-black uppercase tracking-[.16em] text-indigo-200">Semester 3</p>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div><small className="text-xs font-bold text-indigo-200">SGPA</small><b className="block text-4xl font-black tabular-nums">{sgpa.toFixed(2)}</b></div>
            <div><small className="text-xs font-bold text-indigo-200">CGPA (Sem 1–3)</small><b className="block text-4xl font-black tabular-nums">{cgpa.toFixed(2)}</b></div>
          </div>
          <p className="mt-3 text-sm text-indigo-100">Credits earned {earned} of {registered}</p>
          <p className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black ${failing.length ? 'bg-amber-300 text-amber-950' : 'bg-emerald-300 text-emerald-950'}`}>
            {failing.length ? <><AlertTriangle size={13} /> Result: Reappear</> : <><CheckCircle2 size={13} /> Result: Pass</>}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="font-black text-slate-950">Backlog / reappear register</p>
          <ul className="mt-3 grid gap-2">
            {backlogList.length === 0 && <li className="text-sm text-slate-500">No backlogs.</li>}
            {backlogList.map((c) => {
              const open = failing.includes(c);
              const p = papers.find((x) => x.code === c);
              return (
                <li key={c} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs">
                  <b className="text-slate-900">{p.name}</b>
                  <span className={`ml-auto rounded-full px-2 py-0.5 font-black ${open ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'}`}>{open ? 'Pending' : 'Cleared'}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs leading-5 text-slate-500">A fail or absence opens a backlog automatically. Enter passing marks on the reappear attempt and it clears.</p>
        </div>
      </div>
    </div>
  );
}
