import Reveal from '../home/Reveal';
import s from '../../styles/Timetable.module.css';

// Default substitution policy values from EduBridge (each branch can change them).
const rules = [
  { value: 6, unit: 'periods', title: 'Daily teaching limit', text: 'A teacher is never given more periods in a day than the limit.', max: 8 },
  { value: 2, unit: 'covers', title: 'Daily substitution limit', text: 'Covers are spread out instead of falling on the same teacher.', max: 4 },
  { value: 3, unit: 'in a row', title: 'Consecutive period limit', text: 'No teacher is pushed into a long run of back-to-back periods.', max: 5 },
  { value: 1, unit: 'free', title: 'Free periods protected', text: 'Each teacher keeps at least the minimum free periods in the day.', max: 3 },
  { value: 28, unit: 'days', title: 'Fairness window', text: 'Recent covers lower a teacher’s rank so duties rotate fairly.', max: 90 },
];

export default function SubstitutionRules() {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {rules.map((r, i) => (
        <Reveal key={r.title} delay={i * 0.06} className={s.rule}>
          <b>{r.value}<small>{r.unit}</small></b>
          <h3>{r.title}</h3>
          <p>{r.text}</p>
          <span className={s.ruleMeter} aria-hidden="true">
            {Array.from({ length: 6 }, (_, k) => <i key={k} className={k < Math.max(1, Math.round((r.value / r.max) * 6)) ? s.on : ''} />)}
          </span>
        </Reveal>
      ))}
    </div>
  );
}
