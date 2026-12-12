import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, CalendarClock, GraduationCap, Landmark, RefreshCw } from 'lucide-react';
import { DAY_END, DAY_START, classes, clock, currentSlot, periods, teachingIndex } from './schoolDay';
import s from '../../styles/Timetable.module.css';

const START = 9 * 60 + 33; // sample "now" so the first paint shows a running period
const SIM_STEP_MS = 450; // one simulated minute

const views = [
  { id: 'principal', label: 'Principal', icon: Landmark },
  { id: 'teacher', label: 'Teacher', icon: BookOpen },
  { id: 'parent', label: 'Parent', icon: GraduationCap },
];

function teacherDay(name) {
  return periods.map((p, slot) => {
    const ti = teachingIndex(slot);
    if (ti < 0) return { p, rest: true };
    const hit = classes.find((c) => (c.cells[ti][2] || c.cells[ti][1]) === name);
    return { p, cls: hit?.name, subject: hit?.cells[ti][0], sub: hit ? Boolean(hit.cells[ti][2]) : false };
  });
}

export default function LiveTimetableBoard() {
  const reduce = useReducedMotion();
  const [now, setNow] = useState(START);
  const [view, setView] = useState('principal');

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => {
      if (document.hidden) return;
      setNow((m) => (m + 1 >= DAY_END ? DAY_START : m + 1));
    }, SIM_STEP_MS);
    return () => clearInterval(t);
  }, [reduce]);

  const slot = currentSlot(now);
  const period = periods[slot];
  const ti = teachingIndex(slot);
  const progress = period ? ((now - period.start) / (period.end - period.start)) * 100 : 0;
  const nextTeaching = periods.findIndex((p, i) => i > slot && !p.rest);

  return (
    <div className={s.board}>
      <div className={s.boardBar}>
        <span className={s.boardDots}><i /><i /><i /></span>
        <b>Live timetable · Today</b>
        <span className={s.liveTag}><i /> Live</span>
      </div>

      <div className={s.boardHead}>
        <div className={s.clockBox}>
          <CalendarClock size={18} />
          <span>
            <small>School time (sample)</small>
            <b>{clock(now)}</b>
          </span>
        </div>
        <div className={s.nowBox}>
          <small>{period?.rest ? 'Now' : 'Running now'}</small>
          <b>{period ? `${period.name}${period.rest ? '' : ' period'} · ${clock(period.start)} – ${clock(period.end)}` : 'School closed'}</b>
          <span className={s.nowTrack}><i style={{ width: `${progress}%` }} /></span>
        </div>
      </div>

      <div className={s.viewTabs} role="tablist" aria-label="Who is viewing the live timetable">
        {views.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={view === id} className={view === id ? s.viewOn : ''} onClick={() => setView(id)}>
            <Icon size={13} /> {label} view
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
          {view === 'principal' && (
            <div className={s.gridWrap}>
              <table className={s.grid}>
                <caption className="sr-only">Class-wise live timetable with the running period highlighted (sample data)</caption>
                <thead>
                  <tr>
                    <th scope="col">Class</th>
                    {periods.map((p, i) => (
                      <th scope="col" key={p.id} className={`${p.rest ? s.restCol : ''} ${i === slot ? s.nowCol : ''}`}>{p.rest ? p.name[0] : p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {classes.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th>
                      {periods.map((p, i) => {
                        if (p.rest) return <td key={p.id} className={`${s.restCol} ${i === slot ? s.nowCol : ''}`} />;
                        const cell = c.cells[teachingIndex(i)];
                        const done = i < slot;
                        return (
                          <td key={p.id} className={`${i === slot ? s.nowCell : ''} ${done ? s.doneCell : ''} ${cell[2] ? s.subCell : ''}`}>
                            <b>{cell[0]}</b>
                            <small>{(cell[2] || cell[1]).replace(/^(Mr|Ms)\. /, '')}</small>
                            {cell[2] && <em>SUB</em>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={s.gridNote}>
                <span className={s.legendNow} /> Running period
                <span className={s.legendSub} /> Substitute in class (Ms. Kaur on leave)
              </p>
            </div>
          )}

          {view === 'teacher' && (
            <div className={s.personView}>
              <p className={s.personHead}><BookOpen size={15} /> Mr. Verma · Mathematics · today</p>
              <ul className={s.dayList}>
                {teacherDay('Mr. Verma').filter((x) => !x.rest).map(({ p, cls, subject, sub }) => {
                  const i = periods.indexOf(p);
                  const state = i === slot ? 'now' : i < slot ? 'done' : 'next';
                  return (
                    <li key={p.id} className={`${s[`day_${state}`]} ${cls ? '' : s.dayFree}`}>
                      <span className={s.dayTime}>{p.name}<small>{clock(p.start)}</small></span>
                      <span className={s.dayBody}>
                        {cls ? <b>{subject} · {cls}</b> : <b>Free period</b>}
                        {sub && <small><RefreshCw size={10} /> Substitution · lesson plan from Ms. Kaur attached</small>}
                      </span>
                      {state === 'now' && <em>Now</em>}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {view === 'parent' && (
            <div className={s.personView}>
              <p className={s.personHead}><GraduationCap size={15} /> Aarav · Class 8-B · parent app</p>
              {(() => {
                const c = classes.find((x) => x.name === '8-B');
                const cur = ti >= 0 ? c.cells[ti] : null;
                const nxt = nextTeaching >= 0 ? c.cells[teachingIndex(nextTeaching)] : null;
                return (
                  <div className={s.parentCards}>
                    <div className={s.parentNow}>
                      <small>{cur ? `In class now · ${period.name}` : period?.rest ? `${period.name} time` : 'School day over'}</small>
                      <b>{cur ? cur[0] : period?.rest ? 'Students are on a break' : '—'}</b>
                      {cur && <span>{cur[2] ? `${cur[2]} (substitute for ${cur[1]})` : cur[1]}</span>}
                    </div>
                    <div className={s.parentNext}>
                      <small>Up next{nxt ? ` · ${periods[nextTeaching].name} at ${clock(periods[nextTeaching].start)}` : ''}</small>
                      <b>{nxt ? nxt[0] : 'Home time'}</b>
                      {nxt && <span>{nxt[2] || nxt[1]}</span>}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
