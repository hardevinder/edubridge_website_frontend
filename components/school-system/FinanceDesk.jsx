import { useState } from 'react';
import { feeStudents } from '../../data/schoolSystem';
import { Sample } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
const start = 186000;
const classes = ['All classes', ...new Set(feeStudents.map((f) => f.cls))];

// Collect a sample due and watch the ledger, receipt list and totals change together.
export default function FinanceDesk() {
  const [cls, setCls] = useState(classes[0]);
  const [mode, setMode] = useState('Online');
  const [paid, setPaid] = useState([]);
  const got = paid.reduce((a, p) => a + p.due, 0);
  const rows = feeStudents.filter((f) => cls === classes[0] || f.cls === cls);
  const dues = feeStudents.reduce((a, f) => a + f.due, 0) - got;
  const collected = start + got;
  const target = 250000;

  return (
    <div className={s.desk}>
      <div className="min-w-0">
        <div className="flex flex-wrap items-end gap-3">
          <label className={s.field}>Class<select value={cls} onChange={(e) => setCls(e.target.value)}>{classes.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className={s.field}>Paid by<select value={mode} onChange={(e) => setMode(e.target.value)}>{['Online', 'UPI at counter', 'Cash', 'Cheque'].map((c) => <option key={c}>{c}</option>)}</select></label>
          <span className="ml-auto"><Sample /></span>
        </div>
        <ul className={`${s.rows} mt-4`}>
          {rows.map((f) => {
            const done = paid.some((p) => p.id === f.id);
            return (
              <li key={f.id} className="flex items-center gap-3">
                <span className="min-w-0 flex-1"><b className="block text-[#0b1736]">{f.name}</b><small className="block text-slate-600">{f.cls}</small></span>
                <b className="tabular-nums text-[#0b1736]">{done ? 'Paid' : inr(f.due)}</b>
                <button type="button" disabled={done} aria-label={`Collect ${inr(f.due)} from ${f.name}`} onClick={() => setPaid((p) => [{ ...f, mode, no: 8515 + p.length }, ...p])} className={`${s.act} ${done ? s.actOn : ''}`}>{done ? 'Receipt sent' : 'Collect'}</button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={s.deskSide} aria-live="polite">
        <p>Collected today</p>
        <b className="block text-4xl font-black tabular-nums">{inr(collected)}</b>
        <i className={s.meter}><u style={{ width: `${Math.min(100, (collected / target) * 100)}%` }} /></i>
        <dl><div><dt>Still due in this list</dt><dd>{inr(dues)}</dd></div><div><dt>Receipts from this demo</dt><dd>{paid.length}</dd></div></dl>
        <ul>{paid.slice(0, 3).map((p) => <li key={p.id} className={s.swap}><b>FR/{p.no}</b> {p.name}, {inr(p.due)}, {p.mode.toLowerCase()}</li>)}</ul>
        {paid.length === 0 && <p className="mt-4 text-sm leading-6 text-slate-300">Collect a fee from the list. The receipt, the dues and the day’s total change together.</p>}
        {paid.length > 0 && <button type="button" onClick={() => setPaid([])} className="mt-4 font-bold text-amber-300 underline underline-offset-4">Reset the demo</button>}
      </div>
    </div>
  );
}
