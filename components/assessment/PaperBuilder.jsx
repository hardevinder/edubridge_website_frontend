import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, FileText, Loader2, Sparkles, Wand2 } from 'lucide-react';
import s from '../../styles/Assessment.module.css';

// The same generation stages the EduBridge assessment builder shows (sample paper).
const stages = [
  'Preparing syllabus & blueprint',
  'Analyzing unit & topics',
  'Generating questions',
  'Balancing marks & difficulty',
  'Preparing answers & explanations',
  'Finalizing',
];

const topics = [
  ['Linear equations', true],
  ['Polynomials', true],
  ['Coordinate geometry', false],
  ['Pair of linear equations', true],
];

const blueprint = [
  ['MCQ', 6, 1, 'Easy'],
  ['Fill in the blank', 4, 1, 'Easy'],
  ['Short answer', 4, 3, 'Medium'],
  ['Long answer', 2, 5, 'Hard'],
];

const questions = [
  { n: 1, type: 'MCQ', marks: 1, text: 'If 3x − 7 = 11, the value of x is:', topic: 'Linear equations' },
  { n: 11, type: 'Short answer', marks: 3, text: 'Find the zeroes of p(x) = x² − 5x + 6 and verify the relationship with the coefficients.', topic: 'Polynomials' },
  { n: 15, type: 'Long answer', marks: 5, text: 'A boat goes 30 km upstream and 44 km downstream in 10 hours, and 40 km upstream and 55 km downstream in 13 hours. Find the speed of the boat and the stream.', topic: 'Pair of linear equations' },
];

const STAGE_MS = 900;

export default function PaperBuilder() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? stages.length : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const done = stage >= stages.length;
    const t = setTimeout(() => setStage((x) => (x >= stages.length ? 0 : x + 1)), done ? 7000 : stage === 0 ? 2600 : STAGE_MS);
    return () => clearTimeout(t);
  }, [stage, reduce]);

  const total = blueprint.reduce((n, [, q, m]) => n + q * m, 0);
  const done = stage >= stages.length;

  return (
    <div className={s.builder}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>Smart Assessment · AI paper builder</b>
        <span className={s.sample}>Sample</span>
      </div>

      <div className={s.builderGrid}>
        <div className={s.builderLeft}>
          <p className={s.label}>Class 10 · Mathematics · Unit test</p>
          <p className={s.subLabel}><BookOpen size={12} /> Topics from syllabus</p>
          <ul className={s.topicList}>
            {topics.map(([t, on]) => (
              <li key={t} className={on ? s.topicOn : ''}><span>{on && <Check size={10} />}</span>{t}</li>
            ))}
          </ul>
          <p className={s.subLabel}><FileText size={12} /> Blueprint · {total} marks</p>
          <table className={s.bpTable}>
            <thead><tr><th>Type</th><th>Qs</th><th>Marks</th><th>Level</th></tr></thead>
            <tbody>
              {blueprint.map(([t, q, m, d]) => (
                <tr key={t}><td>{t}</td><td>{q}</td><td>{q * m}</td><td><em className={s[`lvl${d}`]}>{d}</em></td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={s.builderRight}>
          <AnimatePresence mode="wait" initial={false}>
            {!done ? (
              <motion.ol key="stages" className={s.stages} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <li className={s.stageHead}><Wand2 size={14} /> Generating with AI…</li>
                {stages.map((x, i) => (
                  <li key={x} className={i < stage ? s.stageDone : i === stage ? s.stageNow : ''}>
                    <span>{i < stage ? <Check size={11} /> : i === stage ? <Loader2 size={11} className={s.spin} /> : null}</span>
                    {x}
                  </li>
                ))}
              </motion.ol>
            ) : (
              <motion.div key="paper" className={s.paper} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className={s.paperHead}><Sparkles size={13} /> Paper ready · 16 questions · {total} marks</p>
                {questions.map((q, i) => (
                  <motion.div key={q.n} className={s.q} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.15 }}>
                    <p><b>Q{q.n}.</b> {q.text}</p>
                    <span><em>{q.type}</em><em>{q.marks} mark{q.marks > 1 ? 's' : ''}</em><em>{q.topic}</em></span>
                  </motion.div>
                ))}
                <div className={s.paperActions}>
                  <span>Teacher can edit any question</span>
                  <b>Assign online</b>
                  <b className={s.ghost}>Print for offline</b>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
