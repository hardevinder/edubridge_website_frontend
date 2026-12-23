import { useState } from 'react';
import { SampleTag } from './ui';

// [day, shift, hall, paper, dept, teacher, duty, present, absent, late, pending]
const duties = [
  ['Today', 'Morning', 'Hall A', 'Mathematics', 'Humanities', 'Mr. Reddy', 'Confirmed', 27, 1, 1, 0],
  ['Today', 'Morning', 'Hall B', 'Mathematics', 'Science & Maths', 'Ms. Fernandes', 'Confirmed', 22, 2, 0, 4],
  ['Today', 'Morning', 'Room 204', 'Physics', 'Languages', 'Ms. Rao', 'Confirmed', 12, 0, 0, 10],
  ['Today', 'Morning', 'Room 207', 'Accountancy', 'Commerce', 'Ms. Kapoor', 'Declined', 0, 0, 0, 20],
  ['Today', 'Afternoon', 'Hall A', 'Hindi', 'Science & Maths', 'Mr. Khan', 'Confirmed', 0, 0, 0, 28],
  ['Today', 'Afternoon', 'Room 204', 'Hindi', 'Humanities', 'Mr. Sethi', 'Waiting', 0, 0, 0, 22],
  ['Tomorrow', 'Morning', 'Hall A', 'Chemistry', 'Languages', 'Ms. Pillai', 'Confirmed', 0, 0, 0, 26],
  ['Tomorrow', 'Morning', 'Hall B', 'History', 'Science & Maths', 'Ms. Dutta', 'Waiting', 0, 0, 0, 24],
  ['Tomorrow', 'Morning', 'Room 204', 'Chemistry', 'Commerce', 'Mr. Menon', 'Confirmed', 0, 0, 0, 21],
  ['Tomorrow', 'Afternoon', 'Hall A', 'Economics', 'Science & Maths', 'Ms. Nair', 'Waiting', 0, 0, 0, 25],
].map(([day, shift, hall, paper, dept, teacher, duty, present, absent, late, pending]) => ({ day, shift, hall, paper, dept, teacher, duty, present, absent, late, pending, total: present + absent + late + pending }));

const dutyTone = { Confirmed: 'bg-emerald-100 text-emerald-900', Waiting: 'bg-amber-100 text-amber-900', Declined: 'bg-rose-100 text-rose-900' };
const parts = [['present', 'Present', 'bg-emerald-600'], ['late', 'Late', 'bg-amber-500'], ['absent', 'Absent', 'bg-rose-600']];
const views = { hall: 'Hall', teacher: 'Teacher', dept: 'Department' };

const Select = ({ label, value, onChange, options }) => (
  <label className="grid gap-1 text-xs font-bold text-slate-600">{label}
    <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900">{options.map((o) => <option key={o}>{o}</option>)}</select>
  </label>
);

export default function ControlRoom() {
  const [day, setDay] = useState('Today');
  const [shift, setShift] = useState('All shifts');
  const [dept, setDept] = useState('All departments');
  const [view, setView] = useState('hall');
  const rows = duties.filter((d) => d.day === day && (shift === 'All shifts' || d.shift === shift) && (dept === 'All departments' || d.dept === dept));
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  const count = (s) => rows.filter((r) => r.duty === s).length;
  const kpis = [['Halls', rows.length], ['Students', sum('total')], ['Duties confirmed', count('Confirmed')], ['Not answered', count('Waiting')], ['Need replacement', count('Declined')], ['Attendance pending', sum('pending')]];
  const groups = Object.entries(rows.reduce((g, r) => { (g[r[view]] ||= []).push(r); return g; }, {})).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-4"><p className="mr-auto text-lg font-black text-slate-950">Examination Head, all halls</p><SampleTag concept /></div>
      <div className="flex flex-wrap items-end gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
        <Select label="Day" value={day} onChange={setDay} options={['Today', 'Tomorrow']} />
        <Select label="Shift" value={shift} onChange={setShift} options={['All shifts', 'Morning', 'Afternoon']} />
        <Select label="Department" value={dept} onChange={setDept} options={['All departments', ...new Set(duties.map((d) => d.dept))]} />
        <div role="group" aria-label="Group rows by" className="flex rounded-full bg-slate-200 p-1 sm:ml-auto">
          {Object.entries(views).map(([id, t]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={`min-h-[40px] rounded-full px-3.5 text-sm font-bold ${view === id ? 'bg-white text-slate-950 shadow' : 'text-slate-600'}`}>{t}</button>)}
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px bg-slate-200 sm:grid-cols-3 lg:grid-cols-6" aria-live="polite">
        {kpis.map(([k, v]) => <div key={k} className="bg-white px-5 py-3"><dt className="text-xs font-semibold text-slate-600">{k}</dt><dd className={`text-2xl font-black tabular-nums ${k === 'Need replacement' && v ? 'text-rose-700' : 'text-slate-950'}`}>{v}</dd></div>)}
      </dl>
      <div className="px-5 pb-5">
        <div className="flex flex-wrap gap-x-4 gap-y-1 py-3 text-xs font-semibold text-slate-600">{[...parts, ['pending', 'Not marked yet', 'bg-slate-200']].map(([k, t, c]) => <span key={k} className="inline-flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-sm ${c}`} /> {t}</span>)}</div>
        {groups.length === 0 && <p className="rounded-2xl bg-slate-50 p-6 text-center text-sm font-semibold text-slate-600">No duties match these filters. Choose another shift or department.</p>}
        {groups.map(([name, list]) => (
          <section key={name} aria-label={name} className="border-t border-slate-200 py-2">
            <h3 className="pt-1 text-sm font-black text-slate-950">{name}</h3>
            <ul>{list.map((r) => (
              <li key={r.shift + r.hall} className="grid items-center gap-x-4 gap-y-1.5 py-2 sm:grid-cols-[1.4fr_1fr_auto]">
                <p className="text-sm leading-5 text-slate-700">{[r.shift, view !== 'hall' && r.hall, r.paper, view !== 'teacher' && r.teacher].filter(Boolean).join(', ')}</p>
                <div className="flex items-center gap-2"><div role="img" aria-label={`${r.present} present, ${r.late} late, ${r.absent} absent, ${r.pending} not marked`} title={`${r.present} present, ${r.late} late, ${r.absent} absent, ${r.pending} not marked`} className="flex h-2.5 flex-1 gap-0.5 overflow-hidden rounded-full">
                  {parts.map(([k, , c]) => r[k] > 0 && <i key={k} className={`${c} transition-all`} style={{ flexGrow: r[k] }} />)}{r.pending > 0 && <i className="bg-slate-200" style={{ flexGrow: r.pending }} />}
                </div><span className="w-12 text-right text-xs font-bold tabular-nums text-slate-600">{r.total - r.pending}/{r.total}</span></div>
                <span className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-bold ${dutyTone[r.duty]}`}>{r.duty}</span>
              </li>
            ))}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}
