import { useState } from 'react';
import { SampleTag } from './ui';

// [teacher, department, completed, upcoming, reserve] in duties; a duty in this sample is 3 hours.
const staff = [
  ['Ms. Pillai', 'Languages', 5, 2, 0], ['Ms. Nair', 'Science & Maths', 4, 2, 1], ['Ms. Dutta', 'Science & Maths', 3, 1, 1], ['Ms. Rao', 'Languages', 2, 2, 0],
  ['Ms. Kapoor', 'Commerce', 2, 1, 1], ['Mr. Sethi', 'Humanities', 2, 1, 0], ['Mr. Khan', 'Science & Maths', 1, 1, 0], ['Mr. Reddy', 'Humanities', 0, 1, 1],
];
const series = [['Completed', 'bg-[#ea580c]', 2], ['Upcoming', 'bg-[#4f46e5]', 3], ['Reserve', 'bg-[#0d9488]', 4]];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const heat = [['Science & Maths', [4, 2, 5, 3, 6, 1]], ['Languages', [2, 3, 2, 4, 3, 1]], ['Humanities', [1, 2, 2, 1, 2, 0]], ['Commerce', [1, 0, 2, 1, 3, 1]]];
const need = [['Mon', 9], ['Tue', 8], ['Wed', 12], ['Thu', 10], ['Fri', 16], ['Sat', 4]];
const FREE = 14;
const steps = ['bg-orange-50 text-slate-900', 'bg-orange-100 text-slate-900', 'bg-orange-200 text-slate-900', 'bg-orange-300 text-slate-950', 'bg-orange-400 text-slate-950', 'bg-orange-700 text-white', 'bg-orange-800 text-white'];
const Tip = ({ children }) => <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-white group-hover:block group-focus:block">{children}</span>;

export default function DutyAnalytics() {
  const [dept, setDept] = useState('All departments');
  const [table, setTable] = useState(false);
  const rows = staff.filter((r) => dept === 'All departments' || r[1] === dept);
  const total = (r) => r[2] + r[3] + r[4];
  const sorted = [...rows].sort((a, b) => total(b) - total(a));
  const top = sorted[0];
  const low = sorted[sorted.length - 1];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5" aria-label="Duties by teacher">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="mr-auto font-black text-slate-950">Duties by teacher</h3>
          <label><span className="sr-only">Department</span><select value={dept} onChange={(e) => setDept(e.target.value)} className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold">{['All departments', ...new Set(staff.map((r) => r[1]))].map((d) => <option key={d}>{d}</option>)}</select></label>
          <button type="button" aria-pressed={table} onClick={() => setTable((t) => !t)} className="min-h-[40px] rounded-xl border border-slate-300 px-3 text-sm font-bold hover:bg-slate-50">{table ? 'Show chart' : 'Show table'}</button>
        </div>
        {table ? (
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[430px] text-left text-sm"><thead className="text-slate-600"><tr>{['Teacher', 'Completed', 'Upcoming', 'Reserve', 'Hours'].map((h) => <th key={h} scope="col" className="py-2 font-bold">{h}</th>)}</tr></thead>
            <tbody>{sorted.map((r) => <tr key={r[0]} className="border-t border-slate-100"><th scope="row" className="py-2 font-bold text-slate-950">{r[0]}</th>{[2, 3, 4].map((i) => <td key={i} className="tabular-nums">{r[i]}</td>)}<td className="tabular-nums">{(r[2] + r[3]) * 3}</td></tr>)}</tbody></table></div>
        ) : (
          <>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-600">{series.map(([n, c]) => <span key={n} className="inline-flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-sm ${c}`} /> {n}</span>)}</div>
            <ul className="mt-3 grid gap-2.5">{sorted.map((r) => (
              <li key={r[0]} tabIndex={0} className="group relative grid grid-cols-[5.5rem_1fr] items-center gap-3 rounded outline-offset-4">
                <span className="text-sm font-semibold text-slate-800">{r[0]}</span>
                <span className="flex items-center gap-2"><span className="flex h-4 gap-0.5" style={{ width: `${(total(r) / 8) * 100}%` }}>{series.map(([n, c, i]) => r[i] > 0 && <i key={n} className={`${c} transition-all last:rounded-r`} style={{ flexGrow: r[i] }} />)}</span><b className="text-sm tabular-nums text-slate-950">{total(r)}</b></span>
                <Tip>{r[2]} completed, {r[3]} upcoming, {r[4]} reserve</Tip>
              </li>
            ))}</ul>
          </>
        )}
        <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700" aria-live="polite">
          <b className="text-slate-950">What this suggests</b><br />
          {total(top) - total(low) >= 3 ? `${top[0]} has ${total(top)} duties and ${low[0]} has ${total(low)}. Offer the next duty to ${low[0]} first.` : 'Duties are spread fairly evenly in this group.'}
        </div>
      </section>

      <div className="grid min-w-0 gap-5">
        <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5" aria-label="Duties by department and day">
          <h3 className="font-black text-slate-950">Duties by department and day</h3>
          <table className="mt-3 w-full table-fixed border-separate border-spacing-0.5 text-center text-sm"><thead><tr><th className="w-[34%]"><span className="sr-only">Department</span></th>{days.map((d) => <th key={d} scope="col" className="pb-1 text-xs font-bold text-slate-600">{d}</th>)}</tr></thead>
            <tbody>{heat.map(([d, v]) => <tr key={d}><th scope="row" className="pr-2 text-left text-xs font-semibold leading-4 text-slate-700">{d}</th>{v.map((n, i) => <td key={days[i]} title={`${d}, ${days[i]}: ${n} duties`} className={`h-9 rounded font-bold tabular-nums ${steps[n]}`}>{n}</td>)}</tr>)}</tbody></table>
        </section>
        <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5" aria-label="Invigilators needed each day">
          <h3 className="font-black text-slate-950">Invigilators needed each day</h3>
          <div className="relative mt-7 flex h-32 items-end justify-around border-b border-slate-300">
            <span className="absolute inset-x-0 border-t-[1.5px] border-dashed border-slate-600" style={{ bottom: `${(FREE / 18) * 100}%` }}><span className="absolute -top-5 left-0 text-xs font-bold text-slate-700">Teachers free: {FREE}</span></span>
            {need.map(([d, n]) => <span key={d} tabIndex={0} aria-label={`${d}: ${n} needed`} className="group relative flex h-full w-8 items-end justify-center"><i className="block w-5 rounded-t bg-[#ea580c]" style={{ height: `${(n / 18) * 100}%` }} /><Tip>{d}: {n} needed</Tip></span>)}
          </div>
          <div className="flex justify-around pt-1 text-xs font-semibold text-slate-600" aria-hidden="true">{need.map(([d]) => <span key={d} className="w-8 text-center">{d}</span>)}</div>
          <p className="mt-3 text-sm leading-6 text-slate-700">Friday needs 16 and has 14 free. Two more teachers or one fewer hall would close the gap.</p>
        </section>
      </div>
      <p className="flex flex-wrap items-center gap-2 text-sm leading-6 text-slate-600 lg:col-span-2"><SampleTag concept /> Duty counts help share work. They are not a performance rating.</p>
    </div>
  );
}
