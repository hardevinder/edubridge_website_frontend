import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { MONTH, SHORT_LEAVE_FRACTION, WORKING_DAYS, inr, structure } from './payrollData';
import s from '../../styles/HR.module.css';

const controls = [
  { id: 'leave', label: 'Paid leave days', hint: 'Approved leave, no deduction', max: 5 },
  { id: 'absent', label: 'Absent days', hint: '1 LOP day each', max: 5 },
  { id: 'half', label: 'Half day without pay', hint: '0.5 LOP day each', max: 4 },
  { id: 'short', label: 'Short leaves', hint: `${SHORT_LEAVE_FRACTION} LOP day each (configurable)`, max: 6 },
];

function Stepper({ value, max, onChange, label }) {
  return (
    <span className={s.stepper}>
      <button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0}><Minus size={13} /></button>
      <b aria-live="polite">{value}</b>
      <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(Math.min(max, value + 1))} disabled={value === max}><Plus size={13} /></button>
    </span>
  );
}

export default function PayslipCalculator() {
  const [v, setV] = useState({ leave: 1, absent: 1, half: 0, short: 2 });
  const set = (id) => (n) => setV((x) => ({ ...x, [id]: n }));

  const gross = structure.earnings.reduce((n, [, a]) => n + a, 0);
  const statutory = structure.deductions.reduce((n, [, a]) => n + a, 0);
  const lopDays = v.absent + 0.5 * v.half + SHORT_LEAVE_FRACTION * v.short;
  const perDayGross = gross / WORKING_DAYS;
  const lopAmount = Math.round(perDayGross * lopDays);
  const net = gross - lopAmount - statutory;
  const present = Math.max(0, WORKING_DAYS - v.leave - v.absent - v.half - v.short);

  return (
    <div className={s.calc}>
      <div className={s.calcControls}>
        <p className={s.calcHead}>Rahul Mehta · TGT Mathematics · {MONTH}</p>
        <p className={s.calcSub}>Change the attendance and watch the payslip update. <span className={s.sampleInline}>Sample data</span></p>
        {controls.map((c) => (
          <div key={c.id} className={s.ctrl}>
            <div><b>{c.label}</b><small>{c.hint}</small></div>
            <Stepper value={v[c.id]} max={c.max} onChange={set(c.id)} label={c.label} />
          </div>
        ))}
        <div className={s.lopBox}>
          <span>Loss-of-pay days</span><b>{lopDays}</b>
          <small>= {v.absent} absent + {v.half} × 0.5 half day + {v.short} × {SHORT_LEAVE_FRACTION} short leave</small>
        </div>
      </div>

      <div className={s.slip}>
        <div className={s.slipTop}>
          <div><b>Payslip</b><small>{MONTH}</small></div>
          <span>Your school letterhead</span>
        </div>
        <div className={s.slipDays}>
          {[['Working', WORKING_DAYS], ['Present', present], ['Paid leave', v.leave], ['LOP', lopDays]].map(([k, n]) => (
            <div key={k}><b>{n}</b><small>{k} days</small></div>
          ))}
        </div>
        <div className={s.slipCols}>
          <div>
            <p className={s.slipT}>Earnings</p>
            {structure.earnings.map(([k, a]) => <p key={k} className={s.line}><span>{k}</span><b>{inr(a)}</b></p>)}
            <p className={`${s.line} ${s.lineTotal}`}><span>Gross earnings</span><b>{inr(gross)}</b></p>
          </div>
          <div>
            <p className={s.slipT}>Deductions</p>
            {structure.deductions.map(([k, a]) => <p key={k} className={s.line}><span>{k}</span><b>{inr(a)}</b></p>)}
            <p className={`${s.line} ${s.lineLop}`}><span>Loss of pay ({lopDays} d)</span><motion.b key={lopAmount} initial={{ scale: 1.25 }} animate={{ scale: 1 }}>{inr(lopAmount)}</motion.b></p>
            <p className={`${s.line} ${s.lineTotal}`}><span>Total deductions</span><b>{inr(statutory + lopAmount)}</b></p>
          </div>
        </div>
        <div className={s.netRow}>
          <span>Net salary</span>
          <motion.b key={net} initial={{ y: -6, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }}>{inr(net)}</motion.b>
        </div>
        <p className={s.slipNote}>Per-day gross = {inr(gross)} ÷ {WORKING_DAYS} working days = {inr(perDayGross)}</p>
      </div>
    </div>
  );
}
