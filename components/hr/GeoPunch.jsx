import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, LogIn, MapPin, Navigation, XCircle } from 'lucide-react';
import s from '../../styles/HR.module.css';

const RADIUS = 150; // default attendance radius in EduBridge (configurable per campus)

// Staff positions in metres from the campus centre (sample).
const scenes = [
  { id: 'inside', label: 'At campus', x: 46, y: -30, dist: 55, time: '07:52 AM' },
  { id: 'outside', label: 'Away from campus', x: 190, y: 95, dist: 212, time: '07:55 AM' },
];

export default function GeoPunch() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % scenes.length), 5200);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  const sc = scenes[i];
  const ok = sc.dist <= RADIUS;
  // map: 300m = 140px
  const px = (m) => (m / 300) * 140;

  return (
    <div className={s.geo} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={s.geoTabs} role="tablist" aria-label="Punch location">
        {scenes.map((x, k) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === k} className={i === k ? s.geoOn : ''} onClick={() => setI(k)}>{x.label}</button>
        ))}
      </div>

      <div className={s.map} aria-hidden="true">
        <div className={s.mapGrid} />
        <span className={s.road1} /><span className={s.road2} />
        <span className={s.radius} style={{ width: px(RADIUS) * 2, height: px(RADIUS) * 2 }} />
        <span className={s.campus}><MapPin size={16} /></span>
        <motion.span className={`${s.staff} ${ok ? s.staffOk : s.staffNo}`} animate={{ x: px(sc.x), y: px(sc.y) }} transition={{ type: 'spring', stiffness: 60, damping: 14 }}>
          <Navigation size={12} />
        </motion.span>
        <span className={s.mapLabel}>Campus · {RADIUS} m radius</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={sc.id} className={`${s.punchCard} ${ok ? s.punchOk : s.punchNo}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {ok ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
          <div>
            <b>{ok ? `Punched in at ${sc.time}` : 'Punch not recorded'}</b>
            <small>{ok ? `${sc.dist} m from campus · location saved with the punch` : `You are outside the campus attendance radius (${sc.dist} m, allowed ${RADIUS} m)`}</small>
          </div>
          <span className={s.punchBtn}><LogIn size={13} /> Punch in</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
