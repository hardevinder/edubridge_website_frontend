import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, CheckCircle2, ClipboardList, FileCheck2, ScanLine } from 'lucide-react';
import s from '../../styles/AiSchool.module.css';

// Sample documents and what EduBridge AI reads from them. Everything stays a draft until staff confirm.
const modes = {
  marks: {
    label: 'Marks register',
    icon: ClipboardList,
    doc: 'Handwritten marks register · 7-A · Science UT-2',
    cols: ['Roll', 'Student', 'Marks / 25'],
    rows: [['1', 'Aanya Gupta', '22'], ['2', 'Arjun Mehta', '18'], ['3', 'Bhavya Rao', '24'], ['4', 'Dev Malhotra', 'AB'], ['5', 'Ishita Verma', '19']],
    flag: 'Roll 4 marked absent: check before saving',
    done: 'Marks filled into marks entry for 7-A',
  },
  answer: {
    label: 'Answer sheet',
    icon: FileCheck2,
    doc: 'Scanned answer sheet · Rohan K · Maths UT-3',
    cols: ['Q', 'Marks', 'Reason'],
    rows: [['Q1', '2 / 2', 'Correct'], ['Q2', '3 / 4', 'Units missing in final answer'], ['Q3', '5 / 5', 'Correct method and answer'], ['Q4', '1 / 3', 'Formula right, substitution wrong'], ['Q5', '4 / 4', 'Correct']],
    flag: 'Total 15 / 18 · remedial: substitution practice',
    done: 'Sent to the teacher for approval before students see it',
  },
  calendar: {
    label: 'Academic calendar',
    icon: CalendarDays,
    doc: 'Academic calendar PDF · Session 2026–27',
    cols: ['Date', 'Event', 'Type'],
    rows: [['14 Nov', 'Children’s Day celebration', 'Event'], ['15–23 Dec', 'Half-yearly examinations', 'Exam'], ['25 Dec–2 Jan', 'Winter break', 'Holiday'], ['26 Jan', 'Republic Day', 'Holiday'], ['10 Feb', 'Annual sports day', 'Event']],
    flag: '5 events found · review before import',
    done: 'Imported into the ERP academic calendar',
  },
};

export default function ScanToErp() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState('marks');
  const [rows, setRows] = useState(0);
  const [saved, setSaved] = useState(false);
  const run = useRef(0);
  const m = modes[mode];

  useEffect(() => {
    setSaved(false);
    setRows(0);
    if (reduce) { setRows(m.rows.length); return undefined; }
    const id = ++run.current;
    const timers = m.rows.map((_, i) => setTimeout(() => { if (run.current === id) setRows(i + 1); }, 1100 + i * 380));
    return () => timers.forEach(clearTimeout);
  }, [mode, m.rows, reduce]);

  const scanning = rows < m.rows.length;

  return (
    <div className={s.scan}>
      <div className={s.scanTabs} role="tablist" aria-label="Choose a document">
        {Object.entries(modes).map(([k, x]) => (
          <button key={k} type="button" role="tab" aria-selected={mode === k} className={mode === k ? s.scanOn : ''} onClick={() => setMode(k)}>
            <x.icon size={15} /> {x.label}
          </button>
        ))}
      </div>
      <div className={s.scanGrid}>
        <div className={s.paper}>
          <p className={s.paperHead}>{m.doc}</p>
          {m.rows.map((r) => (
            <p key={r.join()} className={s.hand}>{r.join('   ')}</p>
          ))}
          {scanning && <motion.span className={s.scanLine} animate={{ top: ['8%', '92%', '8%'] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }} />}
          <span className={s.paperTag}><ScanLine size={12} /> {scanning ? 'AI is reading…' : 'Read'}</span>
        </div>
        <div className={s.extract}>
          <div className={s.winBar}><span className={s.dots}><i /><i /><i /></span><b>EduBridge · {m.label}</b><span className={s.sample}>Sample</span></div>
          <table>
            <thead><tr>{m.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              <AnimatePresence initial={false}>
                {m.rows.slice(0, rows).map((r) => (
                  <motion.tr key={`${mode}-${r[0]}`} initial={{ opacity: 0, backgroundColor: '#ede9fe' }} animate={{ opacity: 1, backgroundColor: '#ffffff' }} transition={{ duration: 0.6 }}>
                    {r.map((c, i) => <td key={i}>{c}</td>)}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          <div className={s.extractFoot}>
            {saved ? (
              <p className={s.savedMsg}><CheckCircle2 size={15} /> {m.done}</p>
            ) : (
              <>
                <p className={s.flag}>{scanning ? 'Reading the document…' : m.flag}</p>
                <button type="button" className={s.confirm} disabled={scanning} onClick={() => setSaved(true)}>Review &amp; confirm</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
