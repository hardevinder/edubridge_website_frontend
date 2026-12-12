import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Printer, Search, X } from 'lucide-react';
import { categories, dayLabel, events, monthLabel, ranges, student } from './data';
import s from '../../styles/Student360.module.css';

export default function TimelineExplorer() {
  const [range, setRange] = useState('365');
  const [picked, setPicked] = useState([]);
  const [q, setQ] = useState('');
  const [routine, setRoutine] = useState(false);

  const days = ranges.find((r) => r.key === range).days;
  const inRange = useMemo(() => events.filter((e) => (days == null || e.d <= days) && (routine || !e.routine)), [days, routine]);

  const counts = useMemo(() => {
    const c = {};
    inRange.forEach((e) => { c[e.cat] = (c[e.cat] || 0) + 1; });
    return c;
  }, [inRange]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return inRange.filter((e) => (!picked.length || picked.includes(e.cat)) && (!needle || `${e.title} ${e.sub} ${e.detail || ''}`.toLowerCase().includes(needle)));
  }, [inRange, picked, q]);

  const groups = useMemo(() => {
    const g = [];
    shown.forEach((e) => {
      const label = monthLabel(e.d);
      if (!g.length || g[g.length - 1].label !== label) g.push({ label, items: [] });
      g[g.length - 1].items.push(e);
    });
    return g;
  }, [shown]);

  const attention = inRange.filter((e) => e.sev === 'warning' || e.sev === 'danger').length;
  const active = Object.values(counts).filter(Boolean).length;
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <div className={s.tl}>
      <div className={s.tlHero}>
        <div className={s.tlId}>
          <span className={s.avatarLg}>{student.initials}</span>
          <div>
            <small>Global Student 360° Timeline</small>
            <b>{student.name}</b>
            <em>Adm. {student.adm} · Roll {student.roll} · {student.cls}</em>
          </div>
        </div>
        <div className={s.tlStats}>
          <div><b>{inRange.length}</b><small>Events</small></div>
          <div><b>{attention}</b><small>Needs attention</small></div>
          <div><b>{active}</b><small>Active areas</small></div>
        </div>
      </div>

      <div className={s.toolbar}>
        <div className={s.rangeBtns} role="group" aria-label="Date range">
          {ranges.map((r) => (
            <button key={r.key} type="button" aria-pressed={range === r.key} className={range === r.key ? s.rangeOn : ''} onClick={() => setRange(r.key)}>{r.label}</button>
          ))}
        </div>
        <label className={s.search}>
          <Search size={14} aria-hidden="true" />
          <span className="sr-only">Search the timeline</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tests, observations, documents…" />
          {q && <button type="button" aria-label="Clear search" onClick={() => setQ('')}><X size={13} /></button>}
        </label>
        <label className={s.switch}>
          <input type="checkbox" checked={routine} onChange={(e) => setRoutine(e.target.checked)} />
          <span aria-hidden="true" />
          Show routine daily records
        </label>
        <span className={s.printBtn}><Printer size={14} /> Print / Save PDF</span>
      </div>

      <div className={s.chips}>
        {Object.entries(categories).map(([k, c]) => (
          <button key={k} type="button" aria-pressed={picked.includes(k)} className={picked.includes(k) ? s.chipOn : ''} style={{ '--tone': c.tone }} onClick={() => toggle(k)}>
            <i /> {c.label} <b>{counts[k] || 0}</b>
          </button>
        ))}
        {picked.length > 0 && <button type="button" className={s.clear} onClick={() => setPicked([])}>Clear filters</button>}
      </div>

      <div className={s.tlBody} aria-live="polite">
        {groups.length === 0 && (
          <div className={s.empty}><b>No matching timeline events</b><span>Try a wider date range, clear the filters or show routine records.</span></div>
        )}
        <AnimatePresence initial={false}>
          {groups.map((g) => (
            <motion.section key={g.label} className={s.month} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className={s.monthLabel}><span>{g.label}</span></p>
              <div className={s.evList}>
                {g.items.map((e) => (
                  <motion.article key={e.title + e.d} className={`${s.ev} ${s[`sev_${e.sev}`]}`} style={{ '--tone': categories[e.cat].tone }} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                    <span className={s.evDot} />
                    <div className={s.evBody}>
                      <p className={s.evTop}><em>{categories[e.cat].label}</em><time>{dayLabel(e.d)}</time></p>
                      <b>{e.title}</b>
                      <small>{e.sub}</small>
                      {e.detail && <span className={s.evDetail}>{e.detail}</span>}
                    </div>
                    {(e.sev === 'warning' || e.sev === 'danger') && <AlertTriangle size={15} className={s.evWarn} aria-label="Needs attention" />}
                  </motion.article>
                ))}
              </div>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
