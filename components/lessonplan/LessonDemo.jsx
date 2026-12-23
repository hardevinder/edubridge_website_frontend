import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, FlaskConical, Pencil, Sparkles } from 'lucide-react';
import { Tabs, panelProps } from '../invigilation/ui';
import { durations, lessons, methods, planTabs, reflection, timePlan } from '../../data/lessonPlan';
import { track } from '../../utils/track';
import s from '../../styles/LessonPlan.module.css';

const uniq = (list) => [...new Set(list)];
const steps = ['Matching the syllabus topic', 'Setting objectives and outcomes', 'Timing the period', 'Adding checks and homework'];
const start = { id: 'needs', method: 'activity', minutes: 40, goals: [0, 1, 2], support: true, stretch: true };

function Select({ label, value, onChange, options }) {
  const id = useId();
  return <div><label htmlFor={id} className="mb-1 block text-sm font-bold text-slate-800">{label}</label><select id={id} className={s.field} value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{t}</option>; })}</select></div>;
}

// One numbered part of the plan. In edit mode, plain-text parts become text boxes.
function Part({ n, title, text, editing, value, onEdit, children }) {
  return (
    <section className="break-inside-avoid border-t border-slate-200 py-4">
      <h4 className="flex gap-3 text-lg font-black text-slate-950"><span className="w-6 shrink-0 text-right text-orange-800" aria-hidden="true">{n}</span>{title}</h4>
      <div className="mt-1.5 pl-9 leading-7 text-slate-700">
        {text === undefined ? children : editing ? <textarea aria-label={title} rows={3} value={value} onChange={(e) => onEdit(e.target.value)} className={s.field} /> : <p>{value}</p>}
      </div>
    </section>
  );
}
const List = ({ items }) => <ul className="list-disc space-y-1 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

function Timeline({ minutes, big }) {
  const plan = timePlan(minutes);
  const tones = ['bg-slate-400', 'bg-slate-700', 'bg-[#cc4a10]', 'bg-amber-500', 'bg-slate-950'];
  return (
    <div>
      <div aria-hidden="true" className={`flex gap-0.5 overflow-hidden rounded-lg ${big ? 'h-6' : 'h-3'}`}>{plan.map(([k, m], i) => <span key={k} className={`${s.bar} ${tones[i]}`} style={{ width: `${(m / minutes) * 100}%` }} />)}</div>
      <dl className={`mt-3 grid gap-x-8 ${big ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-1'}`}>{plan.map(([k, m], i) => <div key={k} className="flex items-center gap-2 py-0.5"><span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-sm ${tones[i]}`} /><dt className="flex-1">{k}</dt><dd className="whitespace-nowrap font-bold tabular-nums text-slate-950">{m} min</dd></div>)}</dl>
    </div>
  );
}

export default function LessonDemo() {
  const [form, setForm] = useState(start);
  const [plan, setPlan] = useState({ ...start, run: 0 });
  const [stage, setStage] = useState(-1); // -1 = ready, otherwise the running step
  const [tab, setTab] = useState('plan');
  const [answers, setAnswers] = useState(false);
  const [editing, setEditing] = useState(false);
  const [full, setFull] = useState(false); // phones start with a shortened plan
  const [edits, setEdits] = useState({});
  const reduce = useReducedMotion();
  const out = useRef(null);

  const lesson = lessons.find((l) => l.id === form.id);
  const pick = (match) => { const l = lessons.find(match); setForm((f) => ({ ...f, id: l.id, goals: [0, 1, 2] })); };
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleGoal = (i) => setForm((f) => ({ ...f, goals: f.goals.includes(i) ? (f.goals.length > 1 ? f.goals.filter((g) => g !== i) : f.goals) : [...f.goals, i].sort() }));

  useEffect(() => {
    if (stage < 0) return undefined;
    const t = setTimeout(() => {
      if (stage < steps.length - 1) { setStage(stage + 1); return; }
      setPlan((p) => ({ ...form, run: p.run + 1 }));
      setEdits({}); setEditing(false); setAnswers(false); setTab('plan'); setStage(-1);
    }, reduce ? 150 : 480);
    return () => clearTimeout(t);
  }, [stage, form, reduce]);

  const generate = () => {
    track('lesson_demo_generate', { lesson: form.id, method: form.method, minutes: form.minutes });
    setStage(0);
    if (window.innerWidth < 1024) out.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const x = lessons.find((l) => l.id === plan.id);
  const goals = plan.goals.map((i) => x.goals[i]);
  const [actName, actText] = x.methods[plan.method];
  const methodName = methods.find((m) => m[0] === plan.method)[1];
  const val = (k, d) => edits[k] ?? d;
  const text = (k, d) => ({ text: d, value: val(k, d), editing, onEdit: (v) => setEdits((e) => ({ ...e, [k]: v })) });
  const main = timePlan(plan.minutes)[2][1];
  const busy = stage >= 0;
  const extra = [plan.support && ['Support', val('support', x.support)], plan.stretch && ['Enrichment', val('stretch', x.stretch)]].filter(Boolean);
  const Questions = () => <ol className="space-y-4">{goals.map(([, , q, a], i) => <li key={q}><p className="font-semibold text-slate-950">{i + 1}. {q}</p>{answers && <p className={`${s.pop} mt-1 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-900`}>{a}</p>}</li>)}</ol>;
  const AnswerButton = () => <button type="button" aria-pressed={answers} onClick={() => setAnswers(!answers)} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-bold text-slate-900 hover:bg-slate-50">{answers ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />} {answers ? 'Hide answers' : 'Show answers'}</button>;

  return (
    <div className="grid items-start overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl shadow-black/30 lg:grid-cols-[340px_1fr]">
      <form onSubmit={(e) => { e.preventDefault(); if (!busy) generate(); }} aria-label="Lesson details" className="space-y-4 bg-orange-50 p-5 md:p-7 lg:self-stretch">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-white"><FlaskConical size={13} aria-hidden="true" /> Interactive Product Demo</p>
        <div className="grid grid-cols-2 gap-3">
          <Select label="Class" value={lesson.cls} onChange={(v) => pick((l) => l.cls === v)} options={uniq(lessons.map((l) => l.cls))} />
          <Select label="Subject" value={lesson.subject} onChange={(v) => pick((l) => l.subject === v)} options={uniq(lessons.map((l) => l.subject))} />
        </div>
        <Select label="Chapter" value={lesson.chapter} onChange={(v) => pick((l) => l.chapter === v)} options={uniq(lessons.map((l) => l.chapter))} />
        <Select label="Topic" value={form.id} onChange={(v) => pick((l) => l.id === v)} options={lessons.filter((l) => l.chapter === lesson.chapter).map((l) => [l.id, l.topic])} />
        <div className="grid grid-cols-[.8fr_1.2fr] gap-3">
          <Select label="Period" value={form.minutes} onChange={(v) => set('minutes')(Number(v))} options={durations.map((m) => [m, `${m} min`])} />
          <Select label="Teaching method" value={form.method} onChange={set('method')} options={methods} />
        </div>
        <fieldset><legend className="mb-1 text-sm font-bold text-slate-800">Learning objectives</legend>{lesson.goals.map((g, i) => <label key={g[0]} className="flex min-h-[44px] cursor-pointer items-center gap-3 border-t border-orange-200 py-2 text-sm font-semibold leading-5"><input type="checkbox" checked={form.goals.includes(i)} onChange={() => toggleGoal(i)} className="h-5 w-5 shrink-0 accent-[#cc4a10]" />{g[0]}</label>)}</fieldset>
        <fieldset><legend className="mb-1 text-sm font-bold text-slate-800">Plan for different learners</legend><div className="grid grid-cols-2 gap-3">{[['support', 'Extra support'], ['stretch', 'Enrichment']].map(([k, t]) => <label key={k} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={form[k]} onChange={(e) => set(k)(e.target.checked)} className="h-5 w-5 shrink-0 accent-[#cc4a10]" />{t}</label>)}</div></fieldset>
        <button type="submit" aria-disabled={busy} className="btn-primary w-full"><Sparkles size={18} aria-hidden="true" /> {busy ? 'Preparing the plan' : 'Generate Lesson Plan'}</button>
        <p className="text-sm leading-6 text-slate-700">This demo assembles sample content written by our team. No AI service is called and nothing you choose is sent or saved.</p>
      </form>

      <div ref={out} className="relative min-w-0 scroll-mt-24 p-5 md:p-8" aria-busy={busy}>
        <p className="sr-only" role="status">{busy ? steps[stage] : plan.run ? `Lesson plan ready: ${x.topic}` : ''}</p>
        {busy && (
          <div className="absolute inset-x-5 top-24 z-10 flex flex-col md:inset-x-8" aria-hidden="true">
            <div className={`${s.sheet} mx-auto w-full max-w-md rounded-xl pr-4`}>{steps.map((t, i) => <p key={t} className={i <= stage ? `${s.write} font-bold text-slate-950` : 'text-slate-500'}>{t}</p>)}</div>
            <div className="mx-auto mt-6 h-2 w-full max-w-md overflow-hidden rounded-full bg-slate-200"><div className={`${s.bar} h-full bg-[#cc4a10]`} style={{ width: `${((stage + 1) / steps.length) * 100}%` }} /></div>
          </div>
        )}
          <div key={plan.run} inert={busy} className={`${plan.run ? s.pop : ''} ${busy ? 'opacity-20' : ''}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><p className="text-sm font-bold text-orange-800">{x.cls}, {x.subject}, {x.chapter}</p><h3 className="mt-1 text-2xl font-black leading-tight text-slate-950 md:text-3xl">{x.topic}</h3><p className="mt-1 text-sm font-semibold text-slate-600">{plan.minutes}-minute period, {methodName.toLowerCase()}. Draft for teacher review.</p></div>
              <button type="button" aria-pressed={editing} onClick={() => { setTab('plan'); setEditing(!editing); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white hover:bg-slate-800"><Pencil size={15} aria-hidden="true" /> {editing ? 'Done editing' : 'Edit the draft'}</button>
            </div>
            <div className="mt-5"><Tabs tabs={planTabs.map(([id, label]) => ({ id, label }))} value={tab} onChange={setTab} label="Parts of the lesson plan" idBase="lp-demo" /></div>
            <div {...panelProps('lp-demo', tab)} className="mt-6">
              {tab === 'plan' && <><div id="lp-full-plan" className={`xl:columns-2 xl:gap-8 ${full || editing ? '' : 'relative max-h-[760px] overflow-hidden after:absolute after:inset-x-0 after:bottom-0 after:h-24 after:bg-gradient-to-t after:from-white md:max-h-none md:overflow-visible md:after:hidden'}`}>
                <Part n={1} title="Topic introduction" {...text('intro', x.intro)} />
                <Part n={2} title="Prerequisite knowledge"><List items={x.before} /></Part>
                <Part n={3} title="Learning objectives"><List items={goals.map((g) => g[0])} /></Part>
                <Part n={4} title="Expected learning outcomes"><List items={goals.map((g) => g[1])} /></Part>
                <Part n={5} title="Teaching methodology"><p>{methodName}. {plan.method === 'direct' ? 'The teacher explains in short steps and checks after each one.' : plan.method === 'inquiry' ? 'Students predict and investigate first. The teacher names the idea after they have met it.' : 'A short explanation comes first, then students use the idea together.'}</p></Part>
                <Part n={6} title="Classroom activities" {...text('activity', `${actName}. ${actText}`)} />
                <Part n={7} title="Teaching and learning resources"><List items={x.aids} /></Part>
                <Part n={8} title="Time allocation"><Timeline minutes={plan.minutes} /></Part>
                <Part n={9} title="Formative assessment questions"><List items={goals.map((g) => g[2])} /></Part>
                <Part n={10} title="Recapitulation" {...text('recap', x.recap)} />
                <Part n={11} title="Homework or follow-up activity" {...text('homework', x.homework)} />
                <Part n={12} title="Differentiated learning suggestions">{extra.length ? extra.map(([k, v]) => <p key={k} className="mb-2"><b className="text-slate-950">{k}:</b> {v}</p>) : <p>None requested for this plan.</p>}</Part>
                <Part n={13} title="Teacher reflection"><List items={reflection} /><p className="mt-2 text-sm text-slate-600">Left for the teacher to fill in after the lesson.</p></Part>
              </div>
              {!editing && <button type="button" aria-expanded={full} aria-controls="lp-full-plan" onClick={() => setFull(!full)} className="mt-4 min-h-[48px] w-full rounded-full border border-slate-400 font-bold text-slate-950 md:hidden">{full ? 'Show less' : 'Show all 13 parts'}</button>}</>}
              {tab === 'activities' && <div className="space-y-6"><div><h4 className="text-lg font-black text-slate-950">{actName}</h4><p className="mt-1 leading-7">{val('activity', actText)}</p><p className="mt-2 font-bold text-slate-950">Set aside {main} minutes.</p></div><Timeline minutes={plan.minutes} big /><div><h4 className="text-lg font-black text-slate-950">Other ways to teach it</h4>{methods.filter((m) => m[0] !== plan.method).map(([k, t]) => <p key={k} className="mt-2 leading-7"><b className="text-slate-950">{t}: {x.methods[k][0]}.</b> {x.methods[k][1]}</p>)}</div></div>}
              {tab === 'assessment' && <div><h4 className="mb-4 text-lg font-black text-slate-950">One question for each objective</h4><Questions /><AnswerButton /></div>}
              {tab === 'homework' && <div className="space-y-5 leading-7"><div><h4 className="text-lg font-black text-slate-950">For everyone</h4><p>{val('homework', x.homework)}</p></div>{extra.map(([k, v]) => <div key={k}><h4 className="text-lg font-black text-slate-950">{k}</h4><p>{v}</p></div>)}</div>}
              {tab === 'outcomes' && <ol className="space-y-5">{goals.map(([o, r, q], i) => <li key={o} className="grid gap-x-6 gap-y-1 border-t border-slate-200 pt-4 leading-7 sm:grid-cols-3"><p><b className="block text-sm text-orange-800">Objective {i + 1}</b><span className="font-semibold text-slate-950">{o}</span></p><p><b className="block text-sm text-orange-800">What you will see</b>{r}</p><p><b className="block text-sm text-orange-800">How you will check</b>{q}</p></li>)}</ol>}
            </div>
          </div>
      </div>
    </div>
  );
}
