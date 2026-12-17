import { useMemo, useState } from 'react';
import { ArrowDownUp, CalendarPlus, Check, ClipboardCheck, GraduationCap, MapPin, Receipt, Users } from 'lucide-react';

// Illustrative manager dashboard and activity assignment. All people and numbers are fictional.
const TEAM = {
  week: [
    { name: 'Aman (Exec)', enquiries: 34, admissions: 3, visits: 6, target: 40, area: 'Samplepur' },
    { name: 'Neha (Exec)', enquiries: 41, admissions: 5, visits: 8, target: 40, area: 'Testnagar' },
    { name: 'Ravi (Exec)', enquiries: 19, admissions: 1, visits: 2, target: 40, area: 'Demoganj' },
  ],
  month: [
    { name: 'Aman (Exec)', enquiries: 128, admissions: 14, visits: 22, target: 160, area: 'Samplepur' },
    { name: 'Neha (Exec)', enquiries: 152, admissions: 19, visits: 27, target: 160, area: 'Testnagar' },
    { name: 'Ravi (Exec)', enquiries: 87, admissions: 6, visits: 11, target: 160, area: 'Demoganj' },
  ],
};

export function TeamDemo() {
  const [period, setPeriod] = useState('month');
  const [sort, setSort] = useState('enquiries');
  const rows = useMemo(() => [...TEAM[period]].sort((a, b) => b[sort] - a[sort]), [period, sort]);
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  const totals = [[Users, 'Team enquiries', sum('enquiries')], [GraduationCap, 'Admissions', sum('admissions')], [MapPin, 'Field visits', sum('visits')], [ClipboardCheck, 'Pending approvals', period === 'month' ? 5 : 2]];

  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-2xl md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-black uppercase tracking-[.18em] text-orange-300">Field Manager · team performance</p><p className="mt-1 text-xs text-slate-400">Illustrative dashboard with fictional data</p></div>
        <div role="group" aria-label="Period" className="flex rounded-full bg-white/10 p-1">
          {[['week', 'This week'], ['month', 'This month']].map(([k, l]) => <button key={k} type="button" aria-pressed={period === k} onClick={() => setPeriod(k)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${period === k ? 'bg-white text-slate-950' : 'text-slate-300'}`}>{l}</button>)}
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {totals.map(([Icon, l, v]) => <div key={l} className="rounded-2xl bg-white/5 p-4"><dt className="flex items-center gap-1.5 text-xs text-slate-400"><Icon size={14} className="text-orange-300" />{l}</dt><dd className="mt-1 text-3xl font-black tabular-nums">{v}</dd></div>)}
      </dl>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <caption className="sr-only">Executive leaderboard</caption>
          <thead><tr className="text-xs text-slate-400">
            <th scope="col" className="py-2 font-bold">Executive</th>
            {[['enquiries', 'Enquiries'], ['admissions', 'Admissions'], ['visits', 'Visits']].map(([k, l]) => <th key={k} scope="col" aria-sort={sort === k ? 'descending' : 'none'} className="py-2 font-bold"><button type="button" onClick={() => setSort(k)} className={`inline-flex items-center gap-1 ${sort === k ? 'text-white' : ''}`}>{l}<ArrowDownUp size={12} /></button></th>)}
            <th scope="col" className="py-2 font-bold">Enquiry target</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => {
              const pct = Math.min(100, Math.round((r.enquiries / r.target) * 100));
              return (
                <tr key={r.name} className="border-t border-white/10">
                  <td className="py-3"><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs font-black">{i + 1}</span><b>{r.name}</b><span className="block pl-8 text-xs text-slate-400">{r.area}</span></td>
                  <td className="tabular-nums">{r.enquiries}</td><td className="tabular-nums">{r.admissions}</td><td className="tabular-nums">{r.visits}</td>
                  <td><div className="flex items-center gap-2"><span className="h-2 w-24 overflow-hidden rounded-full bg-white/10"><span className={`block h-full rounded-full ${pct >= 90 ? 'bg-emerald-400' : pct >= 60 ? 'bg-amber-400' : 'bg-rose-400'}`} style={{ width: `${pct}%` }} /></span><span className="text-xs tabular-nums text-slate-300">{pct}%</span></div></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="mt-4 space-y-2 text-xs">
        <li className="flex items-center gap-2 rounded-xl bg-amber-400/10 p-2.5 text-amber-200"><MapPin size={14} /> 1 executive logged no visits in 3 days: Ravi (Exec)</li>
        <li className="flex items-center gap-2 rounded-xl bg-white/5 p-2.5 text-slate-300"><Receipt size={14} /> {period === 'month' ? 3 : 1} expense claim(s) await approval · {period === 'month' ? 2 : 1} scanned register(s) await import approval</li>
      </ul>
    </div>
  );
}

const TYPES = ['School visit', 'College visit', 'Coaching visit', 'Principal meeting', 'Presentation', 'Education fair', 'Student counselling', 'Follow-up'];

export function AssignDemo() {
  const [plan, setPlan] = useState({ exec: 'Neha (Exec)', place: 'Green Valley Public School (fictional)', type: 'Presentation', date: 'Tomorrow', time: '10:30', objective: 'Class XII career session', expected: '25' });
  const [assigned, setAssigned] = useState(null);
  const set = (k) => (e) => { setPlan({ ...plan, [k]: e.target.value.slice(0, 80) }); setAssigned(null); };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
      <form onSubmit={(e) => { e.preventDefault(); setAssigned({ ...plan }); }} className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl md:p-6">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-indigo-700"><CalendarPlus size={14} /> Field Manager · plan an activity</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold text-slate-600">Field executive<select value={plan.exec} onChange={set('exec')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900">{TEAM.month.map((t) => <option key={t.name}>{t.name}</option>)}</select></label>
          <label className="block text-xs font-bold text-slate-600">Activity type<select value={plan.type} onChange={set('type')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900">{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="block text-xs font-bold text-slate-600 sm:col-span-2">Institution<input value={plan.place} onChange={set('place')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900" /></label>
          <label className="block text-xs font-bold text-slate-600">Date<select value={plan.date} onChange={set('date')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900"><option>Tomorrow</option><option>Day after tomorrow</option><option>Next Monday</option></select></label>
          <label className="block text-xs font-bold text-slate-600">Time<input type="time" value={plan.time} onChange={set('time')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900" /></label>
          <label className="block text-xs font-bold text-slate-600">Objective<input value={plan.objective} onChange={set('objective')} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900" /></label>
          <label className="block text-xs font-bold text-slate-600">Expected enquiries<input inputMode="numeric" value={plan.expected} onChange={(e) => { setPlan({ ...plan, expected: e.target.value.replace(/\D/g, '').slice(0, 3) }); setAssigned(null); }} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 text-sm text-slate-900" /></label>
        </div>
        <button type="submit" className="mt-5 w-full rounded-xl bg-indigo-700 py-3 text-sm font-bold text-white hover:bg-indigo-800">Assign activity</button>
        <p className="mt-2 text-center text-[11px] text-slate-500">Illustrative demo · nothing is saved</p>
      </form>

      <div className="mx-auto w-full max-w-[300px] rounded-[2.4rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl" aria-live="polite">
        <div className="min-h-[430px] overflow-hidden rounded-[1.8rem] bg-slate-50 p-4">
          <p className="text-sm font-black text-slate-900">Field planner · {plan.exec.split(' ')[0]}</p>
          <p className="text-[11px] text-slate-500">Field Executive app</p>
          {assigned ? (
            <div className="eb-msg-in mt-4 rounded-2xl border border-indigo-200 bg-white p-4 shadow-sm">
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-indigo-700"><Check size={13} /> New · planned</p>
              <p className="mt-2 font-black text-slate-950">{assigned.type}</p>
              <p className="text-sm text-slate-700">{assigned.place}</p>
              <p className="mt-2 text-xs text-slate-500">{assigned.date} · {assigned.time}</p>
              <p className="mt-2 rounded-lg bg-slate-50 p-2 text-xs text-slate-600">{assigned.objective} · expected {assigned.expected || 0} enquiries</p>
              <div className="mt-3 flex gap-2 text-[11px] font-bold"><span className="rounded-lg border border-slate-200 px-2 py-1 text-slate-600">Postpone</span><span className="rounded-lg border border-slate-200 px-2 py-1 text-slate-600">Cancel</span></div>
            </div>
          ) : <p className="mt-10 text-center text-xs text-slate-500">Assign an activity to see it arrive in the executive’s planner.</p>}
          <div className="mt-4 rounded-2xl bg-white p-3 text-xs text-slate-600 shadow-sm"><b className="text-slate-900">Today</b> · School visit · Sunrise Sr. Sec. School <span className="float-right font-bold text-emerald-700">Completed</span></div>
        </div>
      </div>
    </div>
  );
}
