import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Camera, CheckCircle2, Clock, Laptop, ScanLine, ShieldCheck, Smartphone } from 'lucide-react';
import s from '../../styles/Assessment.module.css';

const modes = {
  online: {
    label: 'Online test',
    icon: Laptop,
    steps: [
      'Students attempt on the app or web with a timer, attempt limit and shuffled questions and options',
      'Objective questions are checked instantly; written answers get AI-suggested marks',
      'Teacher reviews the topic-wise assessment and approves it',
      'Results appear in the student and parent login only after approval, or at a scheduled time',
    ],
  },
  offline: {
    label: 'Offline paper',
    icon: Camera,
    steps: [
      'Print the same paper and conduct the test in class',
      'Scan the handwritten answer sheets with the EduBridge mobile app',
      'The system reads each answer and suggests question-wise marks with the reason for every mark',
      'Teacher checks, adjusts if needed and publishes the result with remedials',
    ],
  },
};

const ROTATE_MS = 7000;

function OnlinePhone() {
  return (
    <div className={s.phoneScreen}>
      <div className={s.testTop}><b>Unit Test · Maths</b><span><Clock size={10} /> 24:18</span></div>
      <p className={s.qNo}>Question 3 of 16 · 1 mark</p>
      <p className={s.qText}>Which of these is a zero of x² − 5x + 6?</p>
      {['1', '2', '5', '6'].map((o, i) => (
        <motion.span key={o} className={`${s.opt} ${i === 1 ? s.optOn : ''}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
          <i>{String.fromCharCode(65 + i)}</i>{o}
        </motion.span>
      ))}
      <div className={s.progressDots}>{Array.from({ length: 16 }, (_, i) => <i key={i} className={i < 3 ? s.dotOn : ''} />)}</div>
      <motion.div className={s.submitted} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}>
        <CheckCircle2 size={13} /> Submitted · waiting for teacher approval
      </motion.div>
    </div>
  );
}

function OfflinePhone() {
  return (
    <div className={s.phoneScreen}>
      <div className={s.testTop}><b>Scan answer sheet</b><span><ScanLine size={10} /> Page 2/4</span></div>
      <div className={s.sheet}>
        <p className={s.hand}>Q11. p(x) = x² − 5x + 6</p>
        <p className={s.hand}>= (x − 2)(x − 3)</p>
        <p className={s.hand}>zeroes: 2 and 3</p>
        <p className={s.hand}>sum = 5 = −b/a ✓</p>
        <p className={s.hand}>product = 6 = c/a ✓</p>
        <span className={s.beam} aria-hidden="true" />
        <span className={`${s.corner} ${s.c1}`} /><span className={`${s.corner} ${s.c2}`} /><span className={`${s.corner} ${s.c3}`} /><span className={`${s.corner} ${s.c4}`} />
      </div>
      <motion.div className={s.readCard} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }}>
        <b>Q11 · 3 / 3 marks</b>
        <small>Correct factorisation, both zeroes found and the relationship verified.</small>
      </motion.div>
    </div>
  );
}

export default function TakeModes() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState('online');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setTimeout(() => setMode((m) => (m === 'online' ? 'offline' : 'online')), ROTATE_MS);
    return () => clearTimeout(t);
  }, [mode, paused, reduce]);

  const m = modes[mode];
  return (
    <div className={s.modes} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div>
        <div className={s.modeTabs} role="tablist" aria-label="Assessment mode">
          {Object.entries(modes).map(([id, x]) => (
            <button key={id} type="button" role="tab" aria-selected={mode === id} className={mode === id ? s.modeOn : ''} onClick={() => setMode(id)}>
              <x.icon size={16} /> {x.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol key={mode} className={s.modeSteps} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {m.steps.map((x, i) => (
              <li key={x}><span>{i + 1}</span>{x}</li>
            ))}
          </motion.ol>
        </AnimatePresence>
        <p className={s.modeNote}><ShieldCheck size={15} /> Nothing reaches students until the teacher approves it.</p>
      </div>

      <div className={s.phoneWrap} aria-hidden="true">
        <div className={s.phone}>
          <div className={s.notch} />
          <p className={s.phoneHead}><Smartphone size={10} /> {mode === 'online' ? 'Student app' : 'Teacher app'}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {mode === 'online' ? <OnlinePhone /> : <OfflinePhone />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
