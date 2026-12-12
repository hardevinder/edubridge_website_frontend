import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Boxes, IndianRupee, PackageOpen, UserCheck } from 'lucide-react';
import { feed, inr, locations, typeTone } from './data';
import s from '../../styles/Inventory.module.css';

const TICK_MS = 2600;

export default function InventoryBoard() {
  const reduce = useReducedMotion();
  const [loc, setLoc] = useState('all');
  const [head, setHead] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setStarted(true), 3000);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (!started) return undefined;
    const t = setInterval(() => setHead((h) => (h + 1) % feed.length), TICK_MS);
    return () => clearInterval(t);
  }, [started]);

  const l = locations.find((x) => x.id === loc);
  const rows = [3, 2, 1, 0].map((i) => ({ ...feed[(head + i) % feed.length], k: (head + i) % feed.length }));

  return (
    <div className={s.board}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>Inventory · {l.name}</b>
        <span className={s.sample}>Sample</span>
      </div>

      <div className={s.locs} role="tablist" aria-label="Inventory location">
        {locations.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={loc === x.id} className={loc === x.id ? s.locOn : ''} onClick={() => setLoc(x.id)}>
            {x.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={loc} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <p className={s.incharge}><UserCheck size={13} /> {l.type} · {l.incharge}</p>
          <div className={s.kpis}>
            <div><Boxes size={14} /><small>Items</small><b>{l.items}</b></div>
            <div><IndianRupee size={14} /><small>Stock value</small><b>{inr(l.value)}</b></div>
            <div><PackageOpen size={14} /><small>Issued out</small><b>{l.issued}</b></div>
            <div className={l.low ? s.kpiLow : ''}><AlertTriangle size={14} /><small>Low stock</small><b>{l.low}</b></div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className={s.feed}>
        <p className={s.feedHead}><span className={s.pulse} /> Live stock movements</p>
        <ul>
          <AnimatePresence initial={false}>
            {rows.map((r) => (
              <motion.li key={r.k} layout initial={reduce ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <em style={{ background: `${typeTone[r.type]}18`, color: typeTone[r.type] }}>{r.type}</em>
                <div><b>{r.text}</b><small>{r.meta}</small></div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
