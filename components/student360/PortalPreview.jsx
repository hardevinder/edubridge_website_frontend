import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Bus, CalendarCheck2, ClipboardList, Clock, Eye, FileText, IndianRupee, Megaphone, NotebookPen, Sparkles, TrendingUp } from 'lucide-react';
import { categories, dayLabel, events, student } from './data';
import s from '../../styles/Student360.module.css';

// The same tabs as the read-only Student 360° view in EduBridge.
const tabs = ['Overview', '360° Timeline', 'Fees', 'Attendance', 'Assignments', 'Diary', 'Circulars', 'Timetable', 'Library'];
const ROTATE_MS = 4200;

const att = 'PPPPPAPPPPPPPPPPHPPPPAPPP'; // P present, A absent, H holiday (sample month)

function Overview() {
  return (
    <div className={s.ov}>
      {[
        [CalendarCheck2, 'Attendance', '94%', 'This session'],
        [IndianRupee, 'Fees', 'Q3 due', '₹12,500 · 15 Jan'],
        [TrendingUp, 'Average score', '82%', 'Last 5 assessments'],
        [BookOpen, 'Library', '2 books', 'Due 18 Dec'],
      ].map(([Icon, k, v, n], i) => (
        <motion.div key={k} className={s.ovTile} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
          <Icon size={14} /><small>{k}</small><b>{v}</b><em>{n}</em>
        </motion.div>
      ))}
      <div className={s.ovWide}>
        <p><Sparkles size={12} /> Needs attention</p>
        <span>Late to class 3 times this month · follow-up done</span>
        <span>Q3 fee instalment due in 34 days</span>
      </div>
    </div>
  );
}

function Timeline() {
  return (
    <ul className={s.miniTl}>
      {events.filter((e) => !e.routine).slice(0, 5).map((e, i) => (
        <motion.li key={e.title + e.d} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
          <i style={{ background: categories[e.cat].tone }} />
          <div><b>{e.title}</b><small>{categories[e.cat].label} · {dayLabel(e.d)}</small></div>
        </motion.li>
      ))}
    </ul>
  );
}

function Fees() {
  return (
    <div className={s.rows}>
      {[['Q1 · Apr–Jun', '₹12,500', 'Paid'], ['Q2 · Jul–Sep', '₹12,500', 'Paid'], ['Q3 · Oct–Dec', '₹12,500', 'Due 15 Jan'], ['Transport · Q3', '₹4,200', 'Paid']].map(([a, b, c]) => (
        <p key={a}><span>{a}</span><b>{b}</b><em className={c === 'Paid' ? s.ok : s.warn}>{c}</em></p>
      ))}
    </div>
  );
}

function Attendance() {
  return (
    <div>
      <p className={s.miniHead}>November 2026 · 22 of 24 working days present</p>
      <div className={s.cal}>
        {att.split('').map((c, i) => <span key={i} className={c === 'A' ? s.calA : c === 'H' ? s.calH : s.calP}>{i + 1}</span>)}
      </div>
      <p className={s.legend}><i className={s.calP} /> Present <i className={s.calA} /> Absent <i className={s.calH} /> Holiday</p>
    </div>
  );
}

function Assignments() {
  return (
    <div className={s.rows}>
      {[['Fractions worksheet', 'Maths', 'Checked 8/10'], ['My favourite festival', 'English', 'Submitted'], ['Plant cell diagram', 'Science', 'Due 15 Dec']].map(([a, b, c]) => (
        <p key={a}><span><ClipboardList size={12} /> {a}</span><b>{b}</b><em className={c.startsWith('Due') ? s.warn : s.ok}>{c}</em></p>
      ))}
    </div>
  );
}

function Diary() {
  return (
    <div className={s.notes}>
      <p><NotebookPen size={12} /><span><b>Science · remark</b>Excellent participation in today’s science quiz.</span></p>
      <p><NotebookPen size={12} /><span><b>Homework · English</b>Read chapter 6 and write a 100-word summary.</span></p>
    </div>
  );
}

function Circulars() {
  return (
    <div className={s.notes}>
      <p><Megaphone size={12} /><span><b>Winter break schedule</b>School closed 25 Dec – 2 Jan.</span></p>
      <p><Megaphone size={12} /><span><b>Annual day rehearsal</b>Participants stay till 3:30 PM on Friday.</span></p>
    </div>
  );
}

function Timetable() {
  const periods = [['1', 'English', '8:00'], ['2', 'Mathematics', '8:45'], ['3', 'Science', '9:30'], ['4', 'Hindi', '10:30'], ['5', 'Social Science', '11:15']];
  return (
    <div className={s.rows}>
      {periods.map(([n, sub, t]) => (
        <p key={n} className={n === '3' ? s.nowRow : ''}><span><Clock size={12} /> P{n} · {t}</span><b>{sub}</b>{n === '3' ? <em className={s.live}>Now</em> : <em />}</p>
      ))}
    </div>
  );
}

function Library() {
  return (
    <div className={s.rows}>
      {[['Wings of Fire', 'Issued 4 Dec', 'Due 18 Dec'], ['The Jungle Book', 'Issued 4 Dec', 'Due 18 Dec'], ['Malgudi Days', 'Returned', 'On time']].map(([a, b, c]) => (
        <p key={a}><span><BookOpen size={12} /> {a}</span><b>{b}</b><em className={c === 'On time' ? s.ok : s.warn}>{c}</em></p>
      ))}
    </div>
  );
}

const views = [Overview, Timeline, Fees, Attendance, Assignments, Diary, Circulars, Timetable, Library];

export default function PortalPreview() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setTimeout(() => setTab((x) => (x + 1) % tabs.length), tab === 0 ? 5200 : ROTATE_MS);
    return () => clearTimeout(t);
  }, [tab, paused, reduce]);

  const View = views[tab];
  return (
    <div className={s.portal} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>360° Student View</b>
        <span className={s.ro}><Eye size={11} /> Read only</span>
        <span className={s.sample}>Sample</span>
      </div>
      <div className={s.idRow}>
        <span className={s.avatar}>{student.initials}</span>
        <div className="min-w-0">
          <b>{student.name}</b>
          <small>Adm. {student.adm} · Roll {student.roll} · {student.cls}</small>
        </div>
        <span className={s.idChips}><em><Bus size={11} /> Route 4</em><em><FileText size={11} /> 6 docs</em></span>
      </div>
      <div className={s.tabs} role="tablist" aria-label="Student 360 sections">
        {tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={tab === i} className={tab === i ? s.tabOn : ''} onClick={() => setTab(i)}>{t}</button>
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
