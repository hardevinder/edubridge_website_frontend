import { useState } from 'react';
import { Check } from 'lucide-react';
import { SampleTag, Tabs } from '../invigilation/ui';
import { roles } from '../../data/lessonPlan';

// Every role stays in the HTML; only the chosen one is visible.
export default function RoleViews() {
  const [id, setId] = useState('teacher');
  return (
    <div>
      <Tabs tabs={roles} value={id} onChange={setId} label="Choose a role" idBase="lp-role" />
      <div role="tabpanel" id="lp-role-panel" aria-labelledby={`lp-role-tab-${id}`} className="mt-6">
        {roles.map((r) => (
          <div key={r.id} hidden={r.id !== id}>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
              <div><h3 className="text-balance text-2xl font-black leading-tight text-slate-950 md:text-3xl">{r.head}</h3><p className="mt-2 font-semibold text-orange-800">{r.where}</p><ul className="mt-6">{r.does.map((t) => <li key={t} className="flex gap-3 border-t border-slate-200 py-3.5 text-lg leading-7"><Check size={20} className="mt-1 shrink-0 text-orange-700" aria-hidden="true" />{t}</li>)}</ul></div>
              <div className="self-start rounded-3xl bg-slate-950 p-6 text-white"><div className="flex items-center justify-between gap-3"><p className="font-black">{r.next[0]}</p><SampleTag dark /></div><dl className="mt-3">{r.next[1].map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-4 border-t border-white/20 py-4"><dt className="text-slate-200">{k}</dt><dd className="text-right text-lg font-black text-orange-300">{v}</dd></div>)}</dl></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
