import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { lessonDrafts } from '../../data/schoolSystem';
import { Panel, Sample, Tabs } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const parts = [['aim', 'Learning aim'], ['open', 'Opening, 5 minutes'], ['work', 'Class work, 25 minutes'], ['check', 'Quick check, 10 minutes']];
const stages = ['Choose a topic', 'AI drafts', 'Teacher edits', 'Approved'];
const uniq = (a) => [...new Set(a)];

// Uses prewritten sample drafts: no request leaves the page.
export function LessonDemo() {
  const [pick, setPick] = useState(lessonDrafts[0]);
  const [stage, setStage] = useState(0);
  const [draft, setDraft] = useState(lessonDrafts[0]);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (k, v) => {
    clearTimeout(timer.current);
    const next = lessonDrafts.find((d) => (k === 'cls' ? d.cls === v : d.cls === pick.cls && d.subject === v));
    setPick(next); setDraft(next); setStage(0);
  };
  const run = () => { setDraft(pick); setStage(1); timer.current = setTimeout(() => setStage(2), 1300); };
  const ready = stage >= 2;

  return (
    <div className={s.studio}>
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-[#0b1736]">Try it: from topic to approved lesson plan</h3><Sample /></div>
      <ol className={s.stages}>{stages.map((t, i) => <li key={t} data-on={i <= stage} aria-current={i === stage ? 'step' : undefined}>{t}</li>)}</ol>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className={s.field}>Class<select value={pick.cls} onChange={(e) => choose('cls', e.target.value)}>{uniq(lessonDrafts.map((d) => d.cls)).map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className={s.field}>Subject<select value={pick.subject} onChange={(e) => choose('subject', e.target.value)}>{lessonDrafts.filter((d) => d.cls === pick.cls).map((d) => <option key={d.subject}>{d.subject}</option>)}</select></label>
        <button type="button" onClick={run} disabled={stage === 1} className="btn-primary min-h-[48px] disabled:opacity-70"><Sparkles size={17} aria-hidden="true" /> {stage === 1 ? 'Drafting' : ready ? 'Draft again' : 'Draft the plan'}</button>
      </div>
      <p className="mt-3 text-sm text-slate-700">Topic: <b className="text-[#0b1736]">{pick.topic}</b></p>
      <div className={s.draft} aria-live="polite">
        {stage === 0 && <div className={s.blank}>{parts.map(([k, l]) => <p key={k}>{l}</p>)}<p>Press “Draft the plan” to fill this in. You can change any line before approving it.</p></div>}
        {stage === 1 && <div className={s.shimmer} role="status" aria-label="Preparing the draft"><i /><i /><i /><i /></div>}
        {ready && (
          <div className={`grid gap-3 ${s.swap}`}>
            {parts.map(([k, l]) => (
              <label key={k} className={s.field}>{l}
                <textarea rows={2} value={draft[k]} readOnly={stage === 3} onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))} />
              </label>
            ))}
            {stage === 2
              ? <button type="button" onClick={() => setStage(3)} className={s.approve}><Check size={17} aria-hidden="true" /> Approve as teacher</button>
              : <p className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-emerald-50 p-3 font-bold text-emerald-900"><Check size={18} aria-hidden="true" /> Approved. It is now in {pick.cls} {pick.subject}, ready to teach. <button type="button" onClick={() => setStage(2)} className="underline underline-offset-4">Edit again</button></p>}
          </div>
        )}
      </div>
    </div>
  );
}

export function AiByRole({ groups: aiGroups }) {
  const [id, setId] = useState(aiGroups[0].id);
  return (
    <div>
      <Tabs items={aiGroups} value={id} onChange={setId} label="AI by role" idBase="ai" className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap" itemClass={s.tabDark} onClass={s.tabDarkOn} />
      {aiGroups.map((g) => (
        <Panel key={g.id} id={g.id} idBase="ai" value={id} className="mt-4">
          <ul>{g.items.map(([t, x, h]) => (
            <li key={t}><Link href={h} className={s.aiRow}><span><b>{t}</b><small>{x}</small></span><ArrowRight size={17} aria-hidden="true" /></Link></li>
          ))}</ul>
        </Panel>
      ))}
    </div>
  );
}
