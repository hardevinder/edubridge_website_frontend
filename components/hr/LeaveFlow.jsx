import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck2, Check, Clock3, FileText, Smartphone, UserCheck } from 'lucide-react';
import s from '../../styles/HR.module.css';

const steps = [
  { icon: FileText, title: 'Teacher applies', text: 'Casual leave · 2 days · from the app' },
  { icon: Clock3, title: 'Request pending', text: 'Routed to HR, HOD or principal' },
  { icon: UserCheck, title: 'Approved', text: 'Reviewer and time are recorded' },
  { icon: CalendarCheck2, title: 'Balance & attendance update', text: 'Balance reduces; days marked as leave' },
];

// Leave types are configurable: accrual monthly, yearly or per days worked, a yearly cap and carry-forward.
const balances = [
  ['Casual leave', 'Monthly accrual', 8, 2],
  ['Medical leave', 'Yearly', 10, 0],
  ['Earned leave', 'Per days worked · carry forward', 12, 0],
];

export default function LeaveFlow() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? steps.length - 1 : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setStep((x) => (x + 1) % steps.length), step === steps.length - 1 ? 4500 : 1800);
    return () => clearTimeout(t);
  }, [step, reduce]);

  const applied = step >= 3;

  return (
    <div className={s.leave}>
      <ol className={s.leaveSteps}>
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={i < step ? s.lsDone : i === step ? s.lsNow : ''}>
            <span>{i < step ? <Check size={15} /> : <Icon size={15} />}</span>
            <div><b>{title}</b><small>{text}</small></div>
          </li>
        ))}
      </ol>

      <div className={s.leaveCard}>
        <p className={s.phoneHeadDark}><Smartphone size={11} /> Leave balance · Rahul Mehta <span className={s.sample}>Sample</span></p>
        {balances.map(([name, rule, bal, req], i) => {
          const now = applied ? bal - req : bal;
          return (
            <div key={name} className={s.bal}>
              <div><b>{name}</b><small>{rule}</small></div>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.em key={now} className={i === 0 && applied ? s.balChanged : ''} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>{now}</motion.em>
              </AnimatePresence>
            </div>
          );
        })}
        <div className={s.calStrip} aria-hidden="true">
          {['M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className={applied && (i === 2 || i === 3) ? s.calLeave : i === 5 ? s.calOff : ''}><small>{d}</small>{14 + i}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
