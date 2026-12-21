import { useState } from 'react';

// Mirrors the EduBridge Faculty Workload screen: weekly lecture, lab and tutorial hours derived
// from timetable assignments, substitution hours this week, and a status against each faculty
// member's minimum/maximum (ERP defaults: target 18, minimum 14, maximum 22 hours). Sample data only.
const rows = [
  ['Dr. Mehta', 'Computer Science', 12, 4, 2, 1],
  ['Mr. Bansal', 'Computer Science', 10, 8, 0, 2],
  ['Ms. Arora', 'Computer Science', 9, 2, 0, 0],
  ['Ms. Kaur', 'Nursing', 6, 16, 0, 1],
  ['Dr. Thomas', 'Nursing', 14, 8, 2, 0],
  ['Dr. Singh', 'Mechanical Engg.', 11, 4, 2, 0],
  ['Mr. Dhillon', 'Mechanical Engg.', 8, 6, 0, 3],
];
const MIN = 14;
const MAX = 22;

const status = (h) => (h < MIN ? 'underloaded' : h > MAX ? 'overloaded' : 'balanced');
const badge = {
  balanced: 'bg-emerald-100 text-emerald-800',
  underloaded: 'bg-amber-100 text-amber-800',
  overloaded: 'bg-rose-100 text-rose-800',
};

export default function FacultyWorkloadPreview() {
  const [dept, setDept] = useState('All');
  const shown = rows.filter((r) => dept === 'All' || r[1] === dept);
  const depts = ['All', ...new Set(rows.map((r) => r[1]))];

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-indigo-950/10">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-3">
        <b className="mr-auto text-sm text-slate-950">Weekly faculty load</b>
        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-800">Sample</span>
      </div>
      <div className="flex flex-wrap gap-1.5 px-4 pt-3" role="group" aria-label="Filter by department">
        {depts.map((d) => (
          <button key={d} type="button" aria-pressed={d === dept} onClick={() => setDept(d)} className={`rounded-full px-3 py-1 text-xs font-black transition ${d === dept ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{d}</button>
        ))}
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[540px] text-left text-xs">
          <caption className="sr-only">Sample faculty workload: weekly lecture, lab and tutorial hours with status</caption>
          <thead className="text-[10px] uppercase tracking-wider text-slate-400">
            <tr>
              <th scope="col" className="pb-2">Faculty</th><th scope="col" className="pb-2">Lecture</th><th scope="col" className="pb-2">Lab</th><th scope="col" className="pb-2">Tutorial</th><th scope="col" className="pb-2">Total h</th><th scope="col" className="pb-2">Cover h</th><th scope="col" className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(([name, d, lec, lab, tut, cover]) => {
              const total = lec + lab + tut;
              const st = status(total);
              return (
                <tr key={name} className="border-t border-slate-100">
                  <th scope="row" className="py-2 pr-2 font-bold text-slate-900"><span className="block">{name}</span><small className="font-semibold text-slate-400">{d}</small></th>
                  <td className="tabular-nums">{lec}</td><td className="tabular-nums">{lab}</td><td className="tabular-nums">{tut}</td>
                  <td className="font-black tabular-nums text-slate-950">{total}</td>
                  <td className="tabular-nums text-slate-500">{cover}</td>
                  <td><span className={`rounded-full px-2 py-0.5 text-[10px] font-black capitalize ${badge[st]}`}>{st}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-[11px] font-semibold text-slate-500">Limits used here: minimum {MIN} h, maximum {MAX} h a week (ERP defaults, set per faculty member).</p>
      </div>
    </div>
  );
}
