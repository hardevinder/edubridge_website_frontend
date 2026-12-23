import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Ban, Check, Lock, RotateCcw, Sparkles, UserCheck } from 'lucide-react';
import { defaultRules, evaluate, slots, teachers } from './engine';
import { SampleTag, StatusTag } from './ui';

const slot = slots[0];
const hall = slot.halls[0];
const ruleList = [
  ['ownSubject', 'Avoid the teacher’s own subject', 'setup'],
  ['sameClass', 'Prefer teachers who know the class', 'setup'],
  ['fairness', 'Fewer earlier duties first', 'setup'],
  ['leave', 'Skip teachers on approved leave', 'planned'],
];

export default function AssignmentLab() {
  const [rules, setRules] = useState(defaultRules);
  const [choice, setChoice] = useState(null);
  const [approved, setApproved] = useState(false);
  const { eligible, blocked } = useMemo(() => evaluate(slot, hall, rules), [rules]);
  const suggested = eligible[0];
  const current = eligible.find((t) => t.id === choice) || suggested;
  const change = (fn) => { fn(); setApproved(false); };

  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl shadow-black/40">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div className="mr-auto"><p className="text-lg font-black text-slate-950">{slot.subject}, {hall.name}</p><p className="text-sm text-slate-600">{slot.time}. Class {hall.classes.join(' and ')}, {hall.students} students.</p></div>
        <SampleTag />
      </div>
      <div className="grid lg:grid-cols-[17rem_1fr_19rem]">
        <fieldset className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-r">
          <legend className="float-left mb-3 w-full text-sm font-black text-slate-950">Rules for this examination</legend>
          <ul className="clear-both grid gap-1">
            <li className="flex items-start gap-3 rounded-xl p-2"><Lock size={18} className="mt-0.5 shrink-0 text-slate-500" /><span className="text-sm font-semibold leading-5">No overlapping duties, one hall per shift<span className="mt-1 block"><StatusTag status="live" /></span></span></li>
            {ruleList.map(([key, label, status]) => (
              <li key={key}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-slate-50">
                  <input type="checkbox" checked={rules[key]} onChange={() => change(() => { setRules((r) => ({ ...r, [key]: !r[key] })); setChoice(null); })} className="mt-0.5 h-5 w-5 shrink-0 accent-[#cc4a10]" />
                  <span className="text-sm font-semibold leading-5">{label}<span className="mt-1 block"><StatusTag status={status} /></span></span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        <div className="min-w-0 p-5">
          <h3 className="text-sm font-black text-slate-950">{eligible.length} of {teachers.length} teachers can be considered</h3>
          <ol className="mt-3 grid gap-1.5">
            {eligible.map((t) => {
              const on = t.id === current.id;
              return (
                <motion.li layout key={t.id} transition={{ duration: 0.35 }}>
                  <button type="button" aria-pressed={on} onClick={() => change(() => setChoice(t.id))} className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${on ? 'border-orange-600 bg-orange-50' : 'border-transparent hover:bg-slate-50'}`}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black ${on ? 'bg-[#cc4a10] text-white' : 'bg-slate-100 text-slate-600'}`} aria-hidden="true">{on ? <Check size={16} /> : t.name.split(' ')[1].slice(0, 2)}</span>
                    <span className="min-w-0 flex-1"><b className="block text-sm text-slate-950">{t.name}</b><small className="block text-xs text-slate-600">{t.subject}, {t.past} earlier {t.past === 1 ? 'duty' : 'duties'}</small></span>
                    {t.id === suggested.id && <span className="rounded-full bg-slate-950 px-2 py-0.5 text-[11px] font-bold text-white">Suggested</span>}
                    {t.tier === 2 && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">Last resort</span>}
                  </button>
                </motion.li>
              );
            })}
          </ol>
          <h3 className="mt-4 text-sm font-black text-slate-950">Not offered</h3>
          <ul className="mt-2 grid gap-1.5">
            {blocked.map((t) => <li key={t.id} className="flex items-start gap-2 text-sm leading-5 text-slate-600"><Ban size={15} className="mt-0.5 shrink-0 text-rose-600" /><span><b className="text-slate-800">{t.name}.</b> {t.reason}</span></li>)}
          </ul>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-5 lg:border-l lg:border-t-0" aria-live="polite">
          <p className="flex items-center gap-1.5 text-sm font-bold text-orange-800">{current.id === suggested.id ? <><Sparkles size={15} /> Suggested invigilator</> : <><UserCheck size={15} /> Your choice</>}</p>
          <p className="mt-1 text-2xl font-black text-slate-950">{current.name}</p>
          <ul className="mt-3 grid gap-2">{current.why.map((w) => <li key={w} className="flex items-start gap-2 text-sm leading-5 text-slate-700"><Check size={15} className="mt-0.5 shrink-0 text-emerald-700" /> {w}</li>)}</ul>
          {current.own && <p className="mt-3 rounded-xl bg-amber-100 p-3 text-sm font-semibold leading-5 text-amber-950">This teacher teaches the paper being held. Check your policy before approving.</p>}
          {slot.leave.includes(current.id) && <p className="mt-3 rounded-xl bg-amber-100 p-3 text-sm font-semibold leading-5 text-amber-950">This teacher is on approved leave.</p>}
          <button type="button" onClick={() => setApproved(true)} disabled={approved} className={`mt-5 min-h-[44px] w-full rounded-full text-sm font-bold text-white transition ${approved ? 'bg-emerald-700' : 'bg-[#cc4a10] hover:bg-[#b8400c]'}`}>{approved ? 'Approved by Examination Head' : 'Approve this duty'}</button>
          <button type="button" onClick={() => { setRules(defaultRules); setChoice(null); setApproved(false); }} className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-slate-700 hover:bg-slate-200"><RotateCcw size={15} /> Start again</button>
        </div>
      </div>
    </div>
  );
}
