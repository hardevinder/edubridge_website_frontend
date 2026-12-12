import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpenCheck, CalendarCheck2, ClipboardCheck, Clock, FileText, MapPin, NotebookPen, Repeat, TrendingUp } from 'lucide-react';
import { components, finalScore, teacher } from './data';
import s from '../../styles/Student360.module.css';
import t from '../../styles/Teacher360.module.css';

const tabs = ['Overview', 'Timetable', 'Attendance & leave', 'Lesson plans', 'Diary', 'Assessments', 'Teaching result', 'Substitutions', 'Duties & awards'];
const ROTATE_MS = 4200;

function Overview() {
  const score = finalScore(components);
  return (
    <div className={t.ovGrid}>
      <div className={t.scoreCard}>
        <small>Professional score</small>
        <b>{score.toFixed(1)}</b>
        <em>Rule-based · 8 of 9 parts with evidence</em>
      </div>
      <div className={s.ov}>
        {[
          [CalendarCheck2, 'Attendance', '96%', 'This month'],
          [BookOpenCheck, 'Syllabus', '81%', 'Due items done'],
          [ClipboardCheck, 'Assessments', '4 / 4', 'Evaluated on time'],
          [TrendingUp, 'Student growth', '+4.2', 'Percentage points'],
        ].map(([Icon, k, v, n], i) => (
          <motion.div key={k} className={s.ovTile} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Icon size={14} /><small>{k}</small><b>{v}</b><em>{n}</em>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Timetable() {
  const p = [['1', '10 - A Physics', '8:00'], ['2', 'Free period', '8:45'], ['3', '11 - B Physics', '9:30'], ['4', '9 - C Science · substitution', '10:30'], ['5', '12 - A Physics lab', '11:15']];
  return (
    <div className={s.rows}>
      {p.map(([n, c, tm]) => (
        <p key={n} className={n === '3' ? s.nowRow : ''}><span><Clock size={12} /> P{n} · {tm}</span><b>{c}</b>{n === '3' ? <em className={s.live}>Now</em> : n === '4' ? <em className={s.warn}>Sub</em> : <em />}</p>
      ))}
    </div>
  );
}

function Attendance() {
  return (
    <div className={s.rows}>
      {[['Punch in today', '07:48 AM · 42 m from campus', 'On campus'], ['This month', '23 of 24 days present', '96%'], ['Casual leave', 'Balance 6 days', 'Available'], ['Leave request · 20 Dec', 'Casual leave · 1 day', 'Pending']].map(([a, b, c]) => (
        <p key={a}><span><MapPin size={12} /> {a}</span><b>{b}</b><em className={c === 'Pending' ? s.warn : s.ok}>{c}</em></p>
      ))}
    </div>
  );
}

function LessonPlans() {
  return (
    <div className={s.rows}>
      {[['10 - A · Light: reflection', 'Week 49', 'Credited'], ['11 - B · Laws of motion', 'Week 49', 'Credited'], ['12 - A · Current electricity', 'Week 50', 'Due Sat']].map(([a, b, c]) => (
        <p key={a}><span><BookOpenCheck size={12} /> {a}</span><b>{b}</b><em className={c === 'Credited' ? s.ok : s.warn}>{c}</em></p>
      ))}
    </div>
  );
}

function Diary() {
  return (
    <div className={s.notes}>
      <p><NotebookPen size={12} /><span><b>10 - A · Homework</b>Draw ray diagrams for concave mirror, Q1–Q5.</span></p>
      <p><NotebookPen size={12} /><span><b>11 - B · Remark</b>Lab practical on friction rescheduled to Friday.</span></p>
    </div>
  );
}

function Assessments() {
  return (
    <div className={s.rows}>
      {[['Unit test 3 · 10 - A', 'Avg 74%', 'Published'], ['Practice quiz · 11 - B', 'Avg 81%', 'Evaluated'], ['Lab worksheet · 12 - A', '18 scanned', 'In review']].map(([a, b, c]) => (
        <p key={a}><span><ClipboardCheck size={12} /> {a}</span><b>{b}</b><em className={c === 'In review' ? s.warn : s.ok}>{c}</em></p>
      ))}
    </div>
  );
}

function Teaching() {
  const g = [['10 - A Physics', 71, 76], ['11 - B Physics', 68, 73], ['12 - A Physics', 79, 81]];
  return (
    <div className={t.growth}>
      {g.map(([c, a, b], i) => (
        <div key={c}>
          <p><span>{c}</span><b>{a}% → {b}% <em>+{b - a}</em></b></p>
          <span className={t.track}><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: b / 100 }} transition={{ delay: i * 0.1, duration: 0.6 }} /><i className={t.prev} style={{ left: `${a}%` }} /></span>
        </div>
      ))}
      <small className={t.note}>Term-on-term class average, weighted by students</small>
    </div>
  );
}

function Substitutions() {
  return (
    <div className={s.rows}>
      {[['9 - C Science', 'Today · P4', 'Assigned'], ['8 - B Science', '9 Dec · P2', 'Completed'], ['10 - B Physics', '4 Dec · P6', 'Completed']].map(([a, b, c]) => (
        <p key={a + b}><span><Repeat size={12} /> {a}</span><b>{b}</b><em className={c === 'Assigned' ? s.live : s.ok}>{c}</em></p>
      ))}
    </div>
  );
}

function Duties() {
  return (
    <div className={s.notes}>
      <p><FileText size={12} /><span><b>Exam duty · Half-yearly</b>Approved rating 92 · added by coordinator</span></p>
      <p><FileText size={12} /><span><b>Science exhibition in-charge</b>Approved rating 88</span></p>
      <p><Award size={12} /><span><b>Achievements</b>No approved rating yet, so it is not counted in the score</span></p>
    </div>
  );
}

const views = [Overview, Timetable, Attendance, LessonPlans, Diary, Assessments, Teaching, Substitutions, Duties];

export default function TeacherPreview() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const id = setTimeout(() => setTab((x) => (x + 1) % tabs.length), tab === 0 ? 5200 : ROTATE_MS);
    return () => clearTimeout(id);
  }, [tab, paused, reduce]);

  const View = views[tab];
  return (
    <div className={s.portal} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>Teacher 360°</b>
        <span className={s.sample}>Sample</span>
      </div>
      <div className={s.idRow}>
        <span className={`${s.avatar} ${t.avatarT}`}>{teacher.initials}</span>
        <div className="min-w-0">
          <b>{teacher.name}</b>
          <small>{teacher.role} · {teacher.extra}</small>
        </div>
        <span className={s.idChips}><em>{teacher.dept}</em></span>
      </div>
      <div className={s.tabs} role="tablist" aria-label="Teacher 360 sections">
        {tabs.map((x, i) => (
          <button key={x} type="button" role="tab" aria-selected={tab === i} className={tab === i ? s.tabOn : ''} onClick={() => setTab(i)}>{x}</button>
        ))}
      </div>
      <div className={s.view}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <View />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
