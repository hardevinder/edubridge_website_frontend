import { useState } from 'react';
import { SampleTag, Tabs, panelProps } from '../invigilation/ui';
import { activity, campuses, hourLabels } from '../../data/visitorManagement';
import { Columns, Count, Rows } from './parts';

const kpis = [['Visitors today', 'total'], ['Inside now', 'inside'], ['Waiting for host', 'pending'], ['Approved', 'approved'], ['In a meeting', 'meeting'], ['Completed', 'completed'], ['Overdue check-out', 'overdue'], ['Declined or cancelled', 'declined']];

export default function Dashboard() {
  const [id, setId] = useState('all');
  const c = campuses[id];
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-5 py-4 md:px-7"><p className="mr-auto text-lg font-black text-slate-950">Visitors across campus</p><SampleTag concept /><Tabs tabs={Object.entries(campuses).map(([k, v]) => ({ id: k, label: v.label }))} value={id} onChange={setId} label="Campus" idBase="campus" /></div>
      <div {...panelProps('campus', id)}>
        <dl className="grid grid-cols-2 gap-px bg-slate-200 sm:grid-cols-4">{kpis.map(([k, f]) => <div key={f} className="flex flex-col justify-between bg-white px-5 py-4 md:px-7"><dt className="text-sm font-semibold text-slate-600">{k}</dt><dd className={`mt-1 text-3xl font-black ${f === 'overdue' ? 'text-rose-700' : 'text-slate-950'}`}><Count value={c[f]} /></dd></div>)}</dl>
        <div className="grid gap-10 border-t border-slate-200 p-5 md:p-7 lg:grid-cols-[1.4fr_1fr]">
          <Columns label="Arrivals by hour" points={c.hours.map((v, i) => [hourLabels[i], v])} />
          <div><h3 className="text-sm font-black text-slate-950">Recent activity</h3><ol className="mt-3">{activity.filter((a) => id === 'all' || a[0] === id).map(([k, t, a, b]) => <li key={t} className="grid grid-cols-[3.25rem_1fr] border-t border-slate-200 py-2.5"><time className="text-sm font-bold tabular-nums text-orange-800">{t}</time><div><p className="text-sm font-bold text-slate-950">{a}</p><p className="text-sm text-slate-600">{b}{id === 'all' ? `, ${campuses[k].label.toLowerCase()}` : ''}</p></div></li>)}</ol></div>
          <Rows label="Visits by department" items={c.depts} /><Rows label="Who came" items={c.cats} />
        </div>
      </div>
    </div>
  );
}
