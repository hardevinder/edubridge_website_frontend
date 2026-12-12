import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Award, BookOpenCheck, GraduationCap, Landmark, Lightbulb, Smartphone, UsersRound } from 'lucide-react';
import s from '../../styles/Assessment.module.css';

const ROTATE_MS = 8000;

const views = [
  { id: 'student', label: 'Student', icon: GraduationCap },
  { id: 'class', label: 'Class', icon: UsersRound },
  { id: 'leaders', label: 'Principal & Coordinator', icon: Landmark },
];

// Sample data for one Class 10 Maths unit test (32 marks).
const studentTopics = [['Linear equations', 92], ['Polynomials', 85], ['Pair of linear equations', 58]];
const studentQs = [
  ['Q4', '1/1', 'Correct option.'],
  ['Q12', '2/3', 'Method correct; arithmetic slip in step 3.'],
  ['Q15', '3/5', 'Both equations formed correctly; elimination not completed.'],
];
const remedials = ['Practice set: elimination method (10 questions)', 'Revise worked examples on word problems', 'Re-attempt Q15 type in next practice test'];

const classTopics = [['Linear equations', 81], ['Polynomials', 72], ['Pair of linear equations', 49]];
const histogram = [2, 3, 6, 11, 9, 5];
const attention = [['Riya S.', '41%', 'Pair of linear equations'], ['Kabir M.', '44%', 'Polynomials'], ['Anaya P.', '47%', 'Pair of linear equations']];

const lessonProgress = [['10-A Maths', 78, 68], ['10-B Maths', 71, 74], ['9-A Science', 64, 61], ['9-B Science', 82, 77]];

function Ring({ value, label, size = 96 }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className={s.ring} style={{ width: size, height: size }}>
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r={r} className={s.ringTrack} />
        <motion.circle cx="48" cy="48" r={r} className={s.ringValue} strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1, ease: 'easeOut' }} />
      </svg>
      <p><b>{value}%</b><small>{label}</small></p>
    </div>
  );
}

function Bars({ rows, focusBelow = 60 }) {
  return (
    <div className={s.bars}>
      {rows.map(([t, v], i) => (
        <div key={t}>
          <p><span>{t}</span><b>{v}%</b></p>
          <span className={s.track}>
            <motion.i className={v < focusBelow ? s.barLow : ''} initial={{ scaleX: 0 }} animate={{ scaleX: v / 100 }} transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease: 'easeOut' }} />
          </span>
        </div>
      ))}
    </div>
  );
}

function StudentDesktop() {
  return (
    <div className={s.dash}>
      <div className={s.dashRow3}>
        <div className={s.card}><p className={s.cardT}>Score</p><Ring value={81} label="26 / 32" /></div>
        <div className={`${s.card} ${s.span2}`}><p className={s.cardT}>Topic-wise performance</p><Bars rows={studentTopics} /></div>
      </div>
      <div className={s.dashRow2}>
        <div className={s.card}>
          <p className={s.cardT}>Question-wise marks and reasons</p>
          <ul className={s.qList}>{studentQs.map(([q, m, r]) => <li key={q}><b>{q}</b><em>{m}</em><span>{r}</span></li>)}</ul>
        </div>
        <div className={`${s.card} ${s.remedial}`}>
          <p className={s.cardT}><Lightbulb size={13} /> Suggested remedials</p>
          <ul>{remedials.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

function ClassDesktop() {
  const max = Math.max(...histogram);
  return (
    <div className={s.dash}>
      <div className={s.kpis}>
        {[['Class average', '68%'], ['Highest', '97%'], ['Below 50%', '5 students'], ['Evaluated', '36 / 36']].map(([k, v]) => (
          <div key={k} className={s.kpi}><small>{k}</small><b>{v}</b></div>
        ))}
      </div>
      <div className={s.dashRow2}>
        <div className={s.card}>
          <p className={s.cardT}>Topics to focus on</p>
          <Bars rows={classTopics} />
          <p className={s.focusTag}><AlertTriangle size={12} /> Re-teach: Pair of linear equations</p>
        </div>
        <div className={s.card}>
          <p className={s.cardT}>Score distribution</p>
          <div className={s.histo}>
            {histogram.map((v, i) => (
              <span key={i}>
                <motion.i initial={{ scaleY: 0 }} animate={{ scaleY: v / max }} transition={{ delay: 0.1 + i * 0.06, duration: 0.6 }} />
                <small>{['0-', '40', '50', '60', '75', '90'][i]}</small>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className={s.card}>
        <p className={s.cardT}>Students who need attention</p>
        <ul className={s.attn}>{attention.map(([n, v, t]) => <li key={n}><b>{n}</b><em>{v}</em><span>Weak topic: {t}</span></li>)}</ul>
      </div>
    </div>
  );
}

function LeadersDesktop() {
  return (
    <div className={s.dash}>
      <div className={s.card}>
        <p className={s.cardT}>Lesson progress vs assessment results</p>
        <table className={s.lpTable}>
          <thead><tr><th>Class · subject</th><th>Lessons completed</th><th>Assessment avg</th></tr></thead>
          <tbody>
            {lessonProgress.map(([c, l, a], i) => (
              <tr key={c}>
                <td>{c}</td>
                <td><span className={s.track}><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: l / 100 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }} /></span><b>{l}%</b></td>
                <td><b className={a < 65 ? s.low : ''}>{a}%</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.dashRow2}>
        <div className={s.card}>
          <p className={s.cardT}><BookOpenCheck size={13} /> This month</p>
          <div className={s.kpis2}>
            {[['Assessments held', '42'], ['Evaluated on time', '95%'], ['Scanned sheets read', '1,180']].map(([k, v]) => <div key={k}><b>{v}</b><small>{k}</small></div>)}
          </div>
        </div>
        <div className={`${s.card} ${s.perf}`}>
          <p className={s.cardT}><Award size={13} /> Added to teacher performance</p>
          <p>Assessments conducted, evaluated and approved on time, and class improvement, count in each teacher’s performance score.</p>
        </div>
      </div>
    </div>
  );
}

function PhoneView({ view }) {
  if (view === 'student') {
    return (
      <>
        <div className={s.pCard}><Ring value={81} label="26 / 32" size={84} /><p className={s.pTitle}>Unit Test · Maths</p></div>
        <Bars rows={studentTopics} />
        <div className={s.pRemedial}><Lightbulb size={11} /> 3 remedials suggested</div>
      </>
    );
  }
  if (view === 'class') {
    return (
      <>
        <div className={s.pStat}><small>10-A · class average</small><b>68%</b></div>
        <Bars rows={classTopics} />
        <div className={s.pRemedial}><AlertTriangle size={11} /> 5 students below 50%</div>
      </>
    );
  }
  return (
    <>
      <div className={s.pStat}><small>Lessons completed · school</small><b>74%</b></div>
      <Bars rows={lessonProgress.map(([c, l]) => [c, l])} focusBelow={0} />
      <div className={s.pRemedial}><Award size={11} /> 42 assessments this month</div>
    </>
  );
}

export default function InsightsShowcase() {
  const reduce = useReducedMotion();
  const [view, setView] = useState('student');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setTimeout(() => setView((v) => views[(views.findIndex((x) => x.id === v) + 1) % views.length].id), ROTATE_MS);
    return () => clearTimeout(t);
  }, [view, paused, reduce]);

  const title = { student: 'Student report · Aarav · Class 10-A', class: 'Class insight · 10-A Mathematics', leaders: 'Academic overview · Principal & Coordinator' }[view];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={s.viewTabs} role="tablist" aria-label="Insight view">
        {views.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={view === id} className={view === id ? s.viewOn : ''} onClick={() => setView(id)}>
            <Icon size={15} /> {label}
            {view === id && !reduce && <i className={s.viewBar} style={{ animationDuration: `${ROTATE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
          </button>
        ))}
      </div>

      <div className={s.showcase}>
        <div className={s.desktop}>
          <div className={s.winBar}>
            <span className={s.dots}><i /><i /><i /></span>
            <b>{title}</b>
            <span className={s.sample}>Sample data</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {view === 'student' ? <StudentDesktop /> : view === 'class' ? <ClassDesktop /> : <LeadersDesktop />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={s.phoneWrap}>
          <div className={s.phone} aria-hidden="true">
            <div className={s.notch} />
            <p className={s.phoneHead}><Smartphone size={10} /> {view === 'student' ? 'Student & parent app' : view === 'class' ? 'Teacher app' : 'Principal app'}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={view} className={s.phoneScreen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <PhoneView view={view} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
