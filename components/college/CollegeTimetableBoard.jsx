import { useState } from 'react';
import { Building2, CalendarRange, UserRound } from 'lucide-react';

// Sample program-semester timetables, laid out like the EduBridge college timetable
// (department → program/semester → section, day × period, subject + faculty per period).
// Period type follows the ERP's own rule: lab/practical/clinical → practical, tutorial/seminar → tutorial.
// Sample data only, never customer data.
const periods = ['9:00', '10:00', '11:00', '12:00', '1:30', '2:30'];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const departments = {
  'Computer Science': {
    group: 'BCA · Semester 3 · Section A',
    grid: [
      [['Data Structures', 'Dr. Mehta'], ['DBMS', 'Mr. Bansal'], ['Operating Systems', 'Dr. Kaur'], null, ['DBMS Lab', 'Mr. Bansal'], ['DBMS Lab', 'Mr. Bansal']],
      [['Operating Systems', 'Dr. Kaur'], ['Data Structures', 'Dr. Mehta'], ['Maths Tutorial', 'Mr. Gill'], ['DBMS', 'Mr. Bansal'], null, ['Seminar', 'Dr. Mehta']],
      [['DBMS', 'Mr. Bansal'], ['Operating Systems', 'Dr. Kaur'], ['Data Structures', 'Dr. Mehta'], null, ['DS Lab', 'Dr. Mehta'], ['DS Lab', 'Dr. Mehta']],
      [['Data Structures', 'Dr. Mehta'], [['Elective: Python', 'Ms. Arora'], ['Elective: Cloud', 'Mr. Gill']], ['DBMS', 'Mr. Bansal'], ['Operating Systems', 'Dr. Kaur'], null, null],
      [['Operating Systems', 'Dr. Kaur'], ['DBMS', 'Mr. Bansal'], ['OS Tutorial', 'Dr. Kaur'], ['Data Structures', 'Dr. Mehta'], ['OS Lab', 'Dr. Kaur'], ['OS Lab', 'Dr. Kaur']],
    ],
  },
  Nursing: {
    group: 'B.Sc Nursing · Semester 2 · Section A',
    grid: [
      [['Anatomy', 'Dr. Thomas'], ['Physiology', 'Ms. Joseph'], ['Nursing Foundations', 'Ms. Kaur'], null, ['Clinical Practice', 'Ms. Kaur'], ['Clinical Practice', 'Ms. Kaur']],
      [['Physiology', 'Ms. Joseph'], ['Biochemistry', 'Dr. Nair'], ['Anatomy', 'Dr. Thomas'], ['Nutrition', 'Ms. Rani'], ['Nursing Lab', 'Ms. Joseph'], ['Nursing Lab', 'Ms. Joseph']],
      [['Nursing Foundations', 'Ms. Kaur'], ['Anatomy', 'Dr. Thomas'], ['Biochemistry Tutorial', 'Dr. Nair'], null, ['Clinical Practice', 'Ms. Kaur'], ['Clinical Practice', 'Ms. Kaur']],
      [['Biochemistry', 'Dr. Nair'], ['Nutrition', 'Ms. Rani'], ['Physiology', 'Ms. Joseph'], ['Anatomy', 'Dr. Thomas'], null, ['Seminar', 'Ms. Rani']],
      [['Anatomy', 'Dr. Thomas'], ['Nursing Foundations', 'Ms. Kaur'], ['Nutrition', 'Ms. Rani'], ['Physiology', 'Ms. Joseph'], ['Anatomy Lab', 'Dr. Thomas'], ['Anatomy Lab', 'Dr. Thomas']],
    ],
  },
  'Mechanical Engg.': {
    group: 'B.Tech ME · Semester 5 · Section B',
    grid: [
      [['Thermodynamics', 'Dr. Singh'], ['Machine Design', 'Mr. Sharma'], ['Fluid Mechanics', 'Dr. Batra'], null, ['Workshop', 'Mr. Dhillon'], ['Workshop', 'Mr. Dhillon']],
      [['Fluid Mechanics', 'Dr. Batra'], ['Thermodynamics', 'Dr. Singh'], ['Design Tutorial', 'Mr. Sharma'], ['Manufacturing', 'Mr. Dhillon'], ['FM Lab', 'Dr. Batra'], ['FM Lab', 'Dr. Batra']],
      [['Machine Design', 'Mr. Sharma'], ['Manufacturing', 'Mr. Dhillon'], ['Thermodynamics', 'Dr. Singh'], ['Fluid Mechanics', 'Dr. Batra'], null, null],
      [['Manufacturing', 'Mr. Dhillon'], [['Elective: Robotics', 'Ms. Gill'], ['Elective: IC Engines', 'Dr. Singh']], ['Machine Design', 'Mr. Sharma'], null, ['Thermal Lab', 'Dr. Singh'], ['Thermal Lab', 'Dr. Singh']],
      [['Thermodynamics', 'Dr. Singh'], ['Fluid Mechanics', 'Dr. Batra'], ['Thermo Tutorial', 'Dr. Singh'], ['Machine Design', 'Mr. Sharma'], null, ['Seminar', 'Ms. Gill']],
    ],
  },
};

const typeOf = (name) => {
  const t = name.toLowerCase();
  if (/\b(lab|laboratory|practical|studio|workshop|clinical)\b/.test(t)) return 'practical';
  if (/\b(tutorial|tut|seminar)\b/.test(t)) return 'tutorial';
  return 'lecture';
};

const tone = {
  lecture: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  practical: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  tutorial: 'border-amber-200 bg-amber-50 text-amber-900',
};
const legend = [['lecture', 'Lecture'], ['practical', 'Lab / practical'], ['tutorial', 'Tutorial / seminar']];

// A cell holds one [subject, faculty] pair, or several pairs for a combined/elective period.
const entries = (cell) => (cell ? (Array.isArray(cell[0]) ? cell : [cell]) : []);

export default function CollegeTimetableBoard() {
  const [dept, setDept] = useState('Computer Science');
  const [faculty, setFaculty] = useState(null);
  const d = departments[dept];
  const facultyList = [...new Set(d.grid.flatMap((row) => row.flatMap((c) => entries(c).map((e) => e[1]))))];
  const facultyHours = faculty ? d.grid.flat().filter((c) => entries(c).some((e) => e[1] === faculty)).length : 0;

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_40px_90px_rgba(30,27,75,.22)]">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
        <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-indigo-500" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /></span>
        <b className="mr-auto truncate text-slate-900">College timetable</b>
        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-800">Sample</span>
      </div>

      <div className="flex flex-wrap gap-1.5 px-4 pt-3" role="tablist" aria-label="Department">
        {Object.keys(departments).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={k === dept} onClick={() => { setDept(k); setFaculty(null); }} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black transition ${k === dept ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            <Building2 size={12} /> {k}
          </button>
        ))}
      </div>

      <div className="mx-4 mt-3 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-indigo-900 to-violet-700 px-4 py-3 text-white">
        <span className="min-w-0"><small className="block text-[10px] font-black uppercase tracking-[.18em] text-indigo-200">Program · Semester · Section</small><b className="block truncate">{d.group}</b></span>
        <CalendarRange size={22} className="shrink-0 text-indigo-200" />
      </div>

      <div className="overflow-x-auto px-4 pt-3">
        <table className="w-full min-w-[560px] table-fixed border-separate border-spacing-1 text-left text-[11px]">
          <caption className="sr-only">Sample weekly timetable for {d.group}</caption>
          <thead>
            <tr><th scope="col" className="w-10 text-slate-400">Day</th>{periods.map((p) => <th key={p} scope="col" className="font-black text-slate-500">{p}</th>)}</tr>
          </thead>
          <tbody>
            {d.grid.map((row, r) => (
              <tr key={days[r]}>
                <th scope="row" className="font-black text-slate-500">{days[r]}</th>
                {row.map((cell, c) => {
                  const list = entries(cell);
                  if (!list.length) return <td key={c} className="rounded-lg border border-dashed border-slate-200 text-center text-slate-300">Free</td>;
                  const dim = faculty && !list.some((e) => e[1] === faculty);
                  return (
                    <td key={c} className={`rounded-lg border p-1.5 align-top transition ${tone[typeOf(list[0][0])]} ${dim ? 'opacity-25' : ''}`}>
                      {list.map(([sub, fac]) => (
                        <span key={sub} className="block leading-tight"><b className="block truncate">{sub}</b><small className="block truncate opacity-75">{fac}</small></span>
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3 px-4 pt-2 text-[10px] font-bold text-slate-500">
        {legend.map(([k, l]) => <span key={k} className="inline-flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded border ${tone[k]}`} /> {l}</span>)}
      </div>

      <div className="border-t border-slate-100 p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[.14em] text-indigo-700"><UserRound size={13} /> Faculty view: tap a name</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {facultyList.map((f) => (
            <button key={f} type="button" aria-pressed={faculty === f} onClick={() => setFaculty(faculty === f ? null : f)} className={`rounded-full border px-2.5 py-1 text-xs font-bold transition ${faculty === f ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200 text-slate-600 hover:border-indigo-300'}`}>{f}</button>
          ))}
        </div>
        <p className="mt-2 min-h-[1.25rem] text-xs font-semibold text-slate-500" aria-live="polite">
          {faculty ? `${faculty} teaches ${facultyHours} periods a week in this section.` : 'Select a faculty member to highlight their periods.'}
        </p>
      </div>
    </div>
  );
}
