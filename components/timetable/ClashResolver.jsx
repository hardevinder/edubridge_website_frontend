import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, MousePointerClick, Wand2 } from 'lucide-react';
import s from '../../styles/Timetable.module.css';

// A teacher-wise week for one teacher. The demo drops a new class into P2 on
// Tuesday, flags the clash and applies the suggested fix.
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const base = {
  Mon: ['9-A', '', '10-A', '', '9-B', ''],
  Tue: ['', '9-A', '', '10-A', '', '9-B'],
  Wed: ['10-A', '', '9-A', '', '', '9-B'],
  Thu: ['', '9-B', '', '9-A', '10-A', ''],
  Fri: ['9-A', '', '9-B', '', '10-A', ''],
};

const phases = [
  { id: 'drop', label: 'Assign 7-A Physics to Mr. Singh · Tue P2', icon: MousePointerClick },
  { id: 'clash', label: 'Clash found before saving', icon: AlertTriangle },
  { id: 'fixed', label: 'Suggested fix applied', icon: CheckCircle2 },
];

export default function ClashResolver() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setPhase((p) => (p + 1) % phases.length), phase === 1 ? 3600 : 2600);
    return () => clearTimeout(t);
  }, [phase, reduce]);

  const cell = (day, i) => {
    const regular = base[day][i];
    if (phases[phase].id === 'clash' && day === 'Tue' && i === 1) return { text: '9-A + 7-A', clash: true };
    if (phases[phase].id === 'drop' && day === 'Tue' && i === 1) return { text: regular, dropping: true };
    if (phases[phase].id === 'fixed' && day === 'Tue' && i === 2) return { text: '7-A', fixed: true };
    return { text: regular };
  };

  return (
    <div className={s.clash}>
      <div className={s.clashHead}>
        <b>Mr. Singh · Physics · teacher-wise week</b>
        <span>Weekly load: {phases[phase].id === 'fixed' ? 16 : 15} / 30 periods</span>
      </div>
      <div className={s.clashGrid} role="table" aria-label="Teacher-wise weekly timetable (sample)">
        <div role="row" className={s.clashRow}>
          <span role="columnheader" />
          {['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].map((p) => <span role="columnheader" key={p} className={s.clashTh}>{p}</span>)}
        </div>
        {days.map((day) => (
          <div role="row" key={day} className={s.clashRow}>
            <span role="rowheader" className={s.clashTh}>{day}</span>
            {base[day].map((_, i) => {
              const c = cell(day, i);
              return (
                <span role="cell" key={i} className={`${s.clashCell} ${c.text ? s.clashBusy : ''} ${c.clash ? s.clashBad : ''} ${c.fixed ? s.clashGood : ''} ${c.dropping ? s.clashDrop : ''}`}>
                  {c.text}
                  {c.dropping && !reduce && (
                    <motion.span className={s.dragChip} initial={{ x: 140, y: -70, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: 'easeOut' }}>
                      7-A
                    </motion.span>
                  )}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={phases[phase].id} className={`${s.clashMsg} ${s[`clashMsg_${phases[phase].id}`]}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {phases[phase].id === 'drop' && <p><MousePointerClick size={15} /> Assigning 7-A Physics to Mr. Singh on Tuesday, P2…</p>}
          {phases[phase].id === 'clash' && (
            <>
              <p><AlertTriangle size={15} /> <b>Clash:</b> Mr. Singh already teaches 9-A in Tuesday P2.</p>
              <ul>
                <li><Wand2 size={13} /> Move 7-A to Tuesday P3 — Mr. Singh is free</li>
                <li><Wand2 size={13} /> Give 7-A Tuesday P2 to Ms. Das — science teacher, free</li>
              </ul>
            </>
          )}
          {phases[phase].id === 'fixed' && <p><CheckCircle2 size={15} /> 7-A moved to Tuesday P3. No clashes left · the week is balanced.</p>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
