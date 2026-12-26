import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Pause, Play } from 'lucide-react';
import { tour } from '../../data/cbseErp';
import { Panel, Tabs, useOnScreen, useReducedMotion } from '../school-system/ui';
import s from '../../styles/CbseErp.module.css';

// Line drawings of five workflows. They hold no names, marks or figures on purpose: see data/cbseErp.js.
const Line = ({ w }) => <i className={s.line} style={{ width: `${w}%` }} />;
const Done = ({ children }) => <span className={s.done}><Check size={14} strokeWidth={3} />{children}</span>;

const drawings = {
  syllabus: (
    <div className={s.split}>
      <div className={s.paper}><b>Syllabus file</b>{[90, 70, 82, 60, 88, 74, 52].map((w) => <Line key={w} w={w} />)}<span className={s.scan} /></div>
      <div className={s.card}>
        <p className={s.row3}><b>Unit</b><b>Periods</b><b>Month</b></p>
        {[86, 64, 78, 58].map((w, i) => <p key={w} className={`${s.row3} ${s.in}`} style={{ '--i': i }}><Line w={w} /><Line w={50} /><Line w={66} /></p>)}
        <Done>Coordinator approves</Done>
      </div>
    </div>
  ),
  lesson: (
    <div className={s.card}>
      {[['Objectives', [84, 66]], ['Class activity', [92, 58]], ['Homework', [74]]].map(([t, l], i) => <div key={t} className={`${s.block} ${s.in}`} style={{ '--i': i }}><b>{t}</b><span>{l.map((w) => <Line key={w} w={w} />)}</span></div>)}
      <div className="flex flex-wrap gap-2"><span className={s.ai}>AI drafts</span><Done>Teacher edits</Done></div>
    </div>
  ),
  test: (
    <div className={s.split}>
      <div className={s.paper}><b>Answer sheet</b>{[0, 1, 2, 3, 4].map((n) => <svg key={n} viewBox="0 0 120 12" className={s.ink}><path d={n % 2 ? 'M2 7q5-8 9 0t9 0 9 0 9 0 9 0 9 0 9 0 9 0' : 'M2 7q4-7 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0'} /></svg>)}<span className={s.scan} /></div>
      <div className={s.card}>
        {['Question 1', 'Question 2', 'Question 3'].map((t, i) => <p key={t} className={`${s.mark} ${s.in}`} style={{ '--i': i }}><b>{t}</b><span className={s.ai}>AI suggests</span></p>)}
        <Done>Teacher decides</Done>
      </div>
    </div>
  ),
  exam: (
    <div className={s.card}>
      <p className={s.board}>Front of the hall</p>
      <div className={s.seats}>{Array.from({ length: 24 }, (_, i) => <i key={i} data-b={(i + Math.floor(i / 6)) % 2 ? '' : undefined} className={s.in} style={{ '--i': (i % 6) * 0.5 }} />)}</div>
      <p className={s.legend}><span><i />One class</span><span><i data-b="" />Another class</span></p>
    </div>
  ),
  report: (
    <div className={s.card}>
      <div className={s.repHead}><i /><span><Line w={70} /><Line w={44} /></span></div>
      <p className={s.row3}><b>Subject</b><b>Theory</b><b>Internal</b></p>
      {[72, 88, 60, 80].map((w, i) => <p key={w} className={`${s.row3} ${s.in}`} style={{ '--i': i }}><Line w={w} /><Line w={48} /><Line w={48} /></p>)}
      <p className={s.sign}><span>Class teacher</span><span>Principal</span></p>
    </div>
  ),
};

export default function WorkflowTour() {
  const [cur, setCur] = useState(tour[0].id);
  const [play, setPlay] = useState(true);
  const [hold, setHold] = useState(false); // pointer or keyboard is inside
  const [ref, seen] = useOnScreen();
  const reduce = useReducedMotion();
  const running = play && seen && !hold && !reduce;
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setCur(tour[(tour.findIndex((x) => x.id === cur) + 1) % tour.length].id), 4800);
    return () => clearTimeout(t);
  }, [running, cur]);
  return (
    <div
      ref={ref} className={s.tour} data-moving={play && seen ? '' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
    >
      <Tabs items={tour} value={cur} onChange={(id) => { setCur(id); setPlay(false); }} label="From syllabus to report card" idBase="tour" className={s.steps} itemClass={s.step} onClass={s.stepOn} />
      {tour.map((t) => (
        <Panel key={t.id} id={t.id} idBase="tour" value={cur} className={s.stage}>
          <div className={s.drawing} aria-hidden="true">{drawings[t.id]}</div>
          <div className={s.caption}>
            <p className="font-black text-[#0b1736]">{t.title}</p>
            <p className="mt-1 leading-6">{t.text}</p>
            <Link href={t.href} className={s.link}>{t.link} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </Panel>
      ))}
      <div className={s.tourFoot}>
        <span>Illustration, not a product screen</span>
        {!reduce && <button type="button" onClick={() => setPlay(!play)}>{play ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{play ? 'Pause' : 'Play'} tour</button>}
      </div>
    </div>
  );
}
