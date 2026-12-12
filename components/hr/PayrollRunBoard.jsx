import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Mail, Wallet } from 'lucide-react';
import { MONTH, WORKING_DAYS, employees, inr, netOf } from './payrollData';
import s from '../../styles/HR.module.css';

const STATUSES = ['Draft', 'Published', 'Paid'];
const STEP_MS = 650;

export default function PayrollRunBoard() {
  const reduce = useReducedMotion();
  // tick 0..n = rows appearing, then 2 status steps, then hold and restart
  const total = employees.length + 3;
  const [tick, setTick] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const holding = tick >= total;
    const t = setTimeout(() => setTick((x) => (x >= total ? 0 : x + 1)), holding ? 6000 : tick === 0 ? 2400 : tick >= employees.length ? 1400 : STEP_MS);
    return () => clearTimeout(t);
  }, [tick, total, reduce]);

  const rows = employees.slice(0, Math.min(tick, employees.length));
  const statusIdx = Math.max(0, Math.min(2, tick - employees.length));
  const status = STATUSES[statusIdx];
  const gross = rows.reduce((n, e) => n + e.gross, 0);
  const net = rows.reduce((n, e) => n + netOf(e), 0);
  const emailed = statusIdx >= 1 ? rows.length : 0;

  return (
    <div className={s.board}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>Payroll run · {MONTH}</b>
        <span className={`${s.status} ${s[`st${status}`]}`}>{status}</span>
        <span className={s.sample}>Sample</span>
      </div>

      <div className={s.kpis}>
        <div><small>Employees</small><b>{rows.length}</b></div>
        <div><small>Working days</small><b>{WORKING_DAYS}</b></div>
        <div><small>Gross</small><b>{inr(gross)}</b></div>
        <div className={s.kpiNet}><small>Net payable</small><b>{inr(net)}</b></div>
      </div>

      <div className={s.tableWrap}>
        <table className={s.runTable}>
          <thead><tr><th>Employee</th><th>Gross</th><th>LOP days</th><th>Net</th></tr></thead>
          <tbody>
            {rows.map((e) => (
              <motion.tr key={e.name} initial={reduce ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>
                <td><b>{e.name}</b><small>{e.role}</small></td>
                <td>{inr(e.gross)}</td>
                <td><em className={e.lop ? s.lopOn : ''}>{e.lop}</em></td>
                <td><b>{inr(netOf(e))}</b></td>
              </motion.tr>
            ))}
            {rows.length < employees.length && (
              <tr className={s.ghostRow}><td colSpan={4}><span className={s.shimmer} /> Calculating from attendance, leave and holidays…</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={s.boardFoot}>
        <span className={statusIdx >= 1 ? s.footOn : ''}><Mail size={13} /> Payslips emailed {emailed}/{employees.length}</span>
        <span className={statusIdx >= 2 ? s.footOn : ''}><Wallet size={13} /> Marked paid</span>
        <span className={statusIdx >= 2 ? s.footOn : ''}><CheckCircle2 size={13} /> In My Payslips</span>
      </div>
    </div>
  );
}
