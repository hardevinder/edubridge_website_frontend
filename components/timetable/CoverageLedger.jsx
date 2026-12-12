import { motion } from 'framer-motion';
import { History } from 'lucide-react';
import s from '../../styles/Timetable.module.css';

// Sample session record for one class-subject after a mid-session timetable change.
const rows = [
  { name: 'Ms. Kaur', role: 'Regular teacher · 1 Apr – 14 Sep', days: 96, tone: 'a' },
  { name: 'Mr. Verma', role: 'Regular teacher · from 15 Sep', days: 48, tone: 'b' },
  { name: 'Substitutes', role: 'Covers on 6 days (Mr. Gill, Ms. Iyer)', days: 6, tone: 'c' },
];
const total = rows.reduce((n, r) => n + r.days, 0);

export default function CoverageLedger() {
  return (
    <div className={s.ledger}>
      <div className={s.ledgerHead}>
        <History size={17} />
        <p><b>Class 9-A · Mathematics · Session 2026-27</b><small>{total} teaching days so far (sample)</small></p>
      </div>

      <div className={s.ledgerBar} aria-hidden="true">
        {rows.map((r, i) => (
          <motion.i
            key={r.name}
            className={s[`tone_${r.tone}`]}
            initial={{ flexGrow: 0 }}
            whileInView={{ flexGrow: r.days }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.8, ease: 'easeOut' }}
          />
        ))}
      </div>

      <table className={s.ledgerTable}>
        <caption className="sr-only">Who taught Class 9-A Mathematics, with days and percentage (sample data)</caption>
        <thead><tr><th scope="col">Teacher</th><th scope="col">Days taught</th><th scope="col">Share</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row"><span className={`${s.dot} ${s[`tone_${r.tone}`]}`} /><b>{r.name}</b><small>{r.role}</small></th>
              <td>{r.days}</td>
              <td><b>{Math.round((r.days / total) * 100)}%</b></td>
            </tr>
          ))}
        </tbody>
      </table>

      <ol className={s.ledgerTimeline}>
        <li><b>1 Apr</b> Session timetable published</li>
        <li><b>15 Sep</b> Timetable updated mid-session · effective from 15 Sep</li>
        <li><b>Today</b> History kept — no past record overwritten</li>
      </ol>
    </div>
  );
}
