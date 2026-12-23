import { useState } from 'react';
import { Bell, Check, GraduationCap, LayoutDashboard, Presentation, Sparkles } from 'lucide-react';
import { SampleTag, Tabs } from '../invigilation/ui';
import { heroRoles } from '../../data/lms';
import s from '../../styles/Lms.module.css';

const icons = { teacher: Presentation, student: GraduationCap, principal: LayoutDashboard };
const tabs = Object.entries(heroRoles).map(([id, r]) => ({ id, label: r.label, icon: icons[id] }));

// Three workspaces of the same class on the same day. All three stay in the HTML.
export default function HeroWorkspace() {
  const [role, setRole] = useState('teacher');
  const [draft, setDraft] = useState(false);
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-2xl shadow-slate-900/15">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 px-3 py-2.5 md:px-5"><Tabs tabs={tabs} value={role} onChange={setRole} label="Preview a workspace" idBase="lms-hero" dark /><SampleTag dark /></div>
      <div role="tabpanel" id="lms-hero-panel" aria-labelledby={`lms-hero-tab-${role}`}>
        {Object.entries(heroRoles).map(([id, r]) => {
          const [barLabel, done, total, unit] = r.bar;
          return (
            <div key={id} hidden={id !== role}>
              <div className="grid lg:grid-cols-[1.25fr_.95fr_.8fr]">
                <div className="p-5 md:p-7">
                  <p className="text-xl font-black text-slate-950">{r.hello}</p><p className="text-sm text-slate-600">{r.sub}</p>
                  <p className="mt-5 font-bold text-slate-950">{r.list[0]}</p>
                  <ul>{r.list[1].map(([a, b, c, d]) => <li key={a + b + d} className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-t border-slate-200 py-2.5 first:mt-2"><b className="text-orange-800">{a}</b><span className="leading-5"><b className="block text-slate-950">{d}</b><span className="text-sm text-slate-600">{b}</span></span><span className="text-sm font-bold text-slate-700">{c}</span></li>)}</ul>
                </div>
                <div className="border-slate-200 bg-orange-50 p-5 md:p-7">
                  <p className="text-sm font-bold text-slate-800">{barLabel}</p>
                  <p className="mt-1 text-3xl font-black tabular-nums text-slate-950">{done} <span className="text-base font-bold text-slate-600">of {total} {unit}</span></p>
                  <div aria-hidden="true" className="mt-3 h-3 overflow-hidden rounded-full bg-orange-200"><div className={`${s.grow} h-full rounded-full bg-[#cc4a10]`} style={{ width: `${(done / total) * 100}%` }} /></div>
                  <dl className="mt-5 grid grid-cols-2 gap-4">{r.stats.map(([k, v]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-5 text-slate-700">{k}</dt><dd className="text-2xl font-black text-slate-950">{v}</dd></div>)}</dl>
                </div>
                <div className="p-5 md:p-7">
                  <p className="flex items-center gap-2 font-bold text-slate-950"><Bell size={17} className="text-orange-700" aria-hidden="true" /> Updates</p>
                  <ul className="mt-2">{r.notices.map((n) => <li key={n} className="border-t border-slate-200 py-2.5 text-sm leading-6 text-slate-700">{n}</li>)}</ul>
                </div>
              </div>
              {id === 'teacher' && (
                <div className="flex min-h-[92px] flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200 px-5 py-4 md:px-7">
                  <button type="button" aria-expanded={draft} onClick={() => setDraft(!draft)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-5 font-bold text-white hover:bg-slate-800"><Sparkles size={17} className="text-orange-300" aria-hidden="true" /> {draft ? 'Clear the draft' : 'Draft tomorrow’s lesson'}</button>
                  <p role="status" className="min-w-[15rem] flex-1 leading-6 text-slate-700">{draft ? <span className={`${s.pop} block`}><Check size={16} className="mr-1 inline text-emerald-700" aria-hidden="true" /><b className="text-slate-950">Photosynthesis, 8 A.</b> Three objectives, a leaf factory activity and homework. Ready for you to edit.</span> : 'AI starts from the topic already in the syllabus.'}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
