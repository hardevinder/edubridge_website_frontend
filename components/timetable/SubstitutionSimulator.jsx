import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, BellRing, BookOpenCheck, CheckCircle2, ListChecks, Sparkles, UserX, XCircle } from 'lucide-react';
import s from '../../styles/Timetable.module.css';

const STEP_MS = 4200;

// Same weighting the EduBridge Smart Pick uses: subject fit first, then lighter
// workload today and this week, then fewer recent covers (fairness).
function smartScore({ fit, day, week, recent }) {
  const fitPts = fit === 'section' ? 60 : fit === 'grade' ? 50 : fit === 'subject' ? 40 : 0;
  return Math.max(1, Math.min(100, Math.round(35 + fitPts - Math.min(20, day * 4) - Math.min(12, week * 0.6) - Math.min(15, recent * 1.5))));
}

const fitLabel = { section: 'Same subject and section', grade: 'Same subject and grade', subject: 'Same subject', none: 'Available cover' };

const candidates = [
  { name: 'Mr. Verma', fit: 'section', day: 3, week: 16, recent: 1, freeBefore: true },
  { name: 'Ms. Iyer', fit: 'grade', day: 4, week: 21, recent: 2 },
  { name: 'Mr. Gill', fit: 'subject', day: 4, week: 22, recent: 5 },
  { name: 'Ms. Mehta', fit: 'none', day: 4, week: 18, recent: 0 },
].map((c) => ({ ...c, score: smartScore(c) }));

const excluded = [
  ['Mr. Singh', 'Already teaching or covering this period'],
  ['Ms. Das', 'Unavailable for this period · on exam duty'],
  ['Mr. Arora', 'Daily substitution limit reached'],
  ['Ms. Sethi', 'Consecutive period limit exceeded'],
];

const steps = [
  { icon: UserX, title: 'Absence detected', text: 'Teachers on leave, absent or on duty are picked up for the day and every affected period is listed.' },
  { icon: ListChecks, title: 'Smart Pick ranks teachers', text: 'Free teachers are scored on subject fit, today’s load, this week’s load and past substitutions.' },
  { icon: BellRing, title: 'Assigned & alerted', text: 'The substitute gets an instant alert on the teacher app and acknowledges the cover.' },
  { icon: BookOpenCheck, title: 'Lesson plan handed over', text: 'The regular teacher’s lesson plan for the day appears in the substitute’s login.' },
  { icon: Award, title: 'Counted in performance', text: 'Every cover is recorded for fairness and adds to the teacher’s performance score.' },
];

export default function SubstitutionSimulator() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setTimeout(() => setStep((x) => (x + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, paused, reduce]);

  return (
    <div className={s.sim} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className={s.simSteps}>
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <button type="button" onClick={() => setStep(i)} className={`${s.simStep} ${i === step ? s.simStepOn : ''} ${i < step ? s.simStepDone : ''}`} aria-current={i === step ? 'step' : undefined}>
              <span className={s.simStepIcon}><Icon size={17} /></span>
              <span>
                <b>{i + 1}. {title}</b>
                <small>{text}</small>
              </span>
              {i === step && !reduce && <i className={s.simStepBar} style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
            </button>
          </li>
        ))}
      </ol>

      <div className={s.simStage} aria-live="polite">
        <div className={s.simStageBar}>
          <b>Smart Substitution · Monday</b>
          <span><Sparkles size={12} /> Sample data</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} className={s.simBody} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
            {step === 0 && (
              <>
                <div className={s.absentCard}>
                  <span><UserX size={18} /></span>
                  <p><b>Ms. Kaur · Mathematics</b><small>Full-day leave approved · 7:05 AM</small></p>
                  <em>On leave</em>
                </div>
                <div className={s.absentCard}>
                  <span><UserX size={18} /></span>
                  <p><b>Ms. Das · Science</b><small>Exam invigilation duty · P4 – P5</small></p>
                  <em className={s.dutyTag}>On duty</em>
                </div>
                <p className={s.simLabel}>Periods that need cover</p>
                <ul className={s.affected}>
                  {[['P2', '9-A', 'Maths'], ['P4', '8-B', 'Maths'], ['P6', '8-A', 'Maths'], ['P4', '10-A', 'Chemistry'], ['P5', '8-B', 'Science']].map(([p, c, sub]) => (
                    <li key={p + c}><b>{p}</b> {c} · {sub}</li>
                  ))}
                </ul>
              </>
            )}

            {step === 1 && (
              <>
                <p className={s.simLabel}>P4 · Class 8-B · Maths — ranked suggestions</p>
                <ul className={s.cands}>
                  {candidates.map((c, i) => (
                    <li key={c.name} className={i === 0 ? s.candTop : ''}>
                      <div className={s.candRow}>
                        <b>{c.name}</b>
                        {i === 0 && <em>Smart Pick</em>}
                        <strong>{c.score}</strong>
                      </div>
                      <span className={s.candTrack}><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: c.score / 100 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }} /></span>
                      <small>{[fitLabel[c.fit], `${c.day} regular + 0 cover periods today`, `${c.recent} cover${c.recent === 1 ? "" : "s"} in previous 28 days`, ...(c.freeBefore ? ['Free before this period'] : [])].join(' • ')}</small>
                    </li>
                  ))}
                </ul>
                <p className={s.simLabel}>Not suggested, with the reason</p>
                <ul className={s.excluded}>
                  {excluded.map(([n, r]) => <li key={n}><XCircle size={13} /> <b>{n}</b> {r}</li>)}
                </ul>
              </>
            )}

            {step === 2 && (
              <div className={s.alertStage}>
                <div className={s.assignCard}>
                  <CheckCircle2 size={18} />
                  <p><b>Mr. Verma assigned</b><small>P4 · Class 8-B · Maths · published by coordinator</small></p>
                </div>
                <div className={s.phoneMini}>
                  <div className={s.phoneNotch} />
                  <div className={s.push}>
                    <span><BellRing size={13} /> EduBridge · now</span>
                    <b>Substitution Assigned</b>
                    <small>Monday: P4, Class 8-B. Please review your updated cover schedule.</small>
                  </div>
                  <motion.div className={s.ackBtn} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                    <CheckCircle2 size={13} /> Acknowledged
                  </motion.div>
                </div>
                <ul className={s.miniList}>
                  <li>Ms. Kaur is told her class is covered</li>
                  <li>Changes and cancellations send fresh alerts</li>
                  <li>Every assignment is kept in the audit trail</li>
                </ul>
              </div>
            )}

            {step === 3 && (
              <div className={s.lessonCard}>
                <p className={s.simLabel}>Mr. Verma’s login · P4 · Class 8-B</p>
                <div className={s.lessonHead}>
                  <BookOpenCheck size={18} />
                  <p><b>Today’s lesson plan</b><small>Prepared by Ms. Kaur (regular teacher)</small></p>
                </div>
                <dl className={s.lessonBody}>
                  <div><dt>Chapter</dt><dd>7 · Linear equations in one variable</dd></div>
                  <div><dt>Objective</dt><dd>Solve equations with variables on both sides</dd></div>
                  <div><dt>Class activity</dt><dd>Worked examples 7.3 – 7.5, then pair practice</dd></div>
                  <div><dt>Homework</dt><dd>Exercise 7.2, Q1 – Q6 (goes to the digital diary)</dd></div>
                </dl>
                <p className={s.lessonNote}><CheckCircle2 size={13} /> The class continues the syllabus instead of a free period.</p>
              </div>
            )}

            {step === 4 && (
              <div className={s.perfCard}>
                <p className={s.simLabel}>Teacher performance · Mr. Verma</p>
                <div className={s.perfRow}>
                  <span>Substitutions covered this term</span>
                  <b><motion.span initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>8</motion.span><small> +1 today</small></b>
                </div>
                <div className={s.perfRow}><span>Covers in previous 28 days</span><b>2</b></div>
                <div className={s.perfRow}><span>Teaching load this week</span><b>17 periods</b></div>
                <p className={s.lessonNote}><Award size={13} /> Each cover adds to his performance score, and the fairness history means the next cover goes to someone who has done fewer.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
