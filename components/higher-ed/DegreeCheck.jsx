import { useState } from 'react';
import { Check } from 'lucide-react';
import { Sample } from '../school-system/ui';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';

// Same checks as the ERP: credits, backlogs, project, internship, then five no-dues clearances.
const checks = [
  ['credits', '132 of 132 credits earned', 'Earned credits are below the requirement', true],
  ['backlogs', 'No pending backlogs', 'One backlog is still pending', true],
  ['project', 'Project completed', 'The required project is not completed', true],
  ['internship', 'Internship completed', 'The required internship is not completed', true],
  ['department', 'Department clearance', 'Department clearance is pending', true],
  ['accounts', 'Accounts clearance', 'Accounts clearance is pending', false],
  ['library', 'Library clearance', 'Library clearance is pending', false],
  ['hostel', 'Hostel clearance', 'Hostel clearance is pending', true],
  ['lab', 'Laboratory clearance', 'Laboratory clearance is pending', true],
];

export default function DegreeCheck() {
  const [ok, setOk] = useState(Object.fromEntries(checks.map((c) => [c[0], c[3]])));
  const left = checks.filter((c) => !ok[c[0]]);
  return (
    <div className={s.desk} role="group" aria-label="Interactive graduation eligibility check, with sample data">
      <div>
        <div className="mb-4 flex items-start justify-between gap-3"><div><p className="text-xl font-black text-[#0b1736]">Harleen S.</p><p>B.Com, batch 2023 to 2026, CGPA 8.12</p></div><Sample /></div>
        <ul className={h.checks}>{checks.map(([k, yes, no]) => <li key={k}><button type="button" aria-pressed={ok[k]} onClick={() => setOk((o) => ({ ...o, [k]: !o[k] }))}><span>{ok[k] && <Check size={15} aria-hidden="true" />}</span>{ok[k] ? yes : no}</button></li>)}</ul>
      </div>
      <div className={s.deskSide} aria-live="polite">
        <p>Graduation status</p>
        <b className="block text-3xl font-black">{left.length ? 'Not ready yet' : 'Eligible'}</b>
        {left.length ? <ul>{left.map((c) => <li key={c[0]}>{c[2]}</li>)}</ul> : <p className="mt-4 leading-7">The student can register for convocation. The office can issue the provisional certificate and record the degree number.</p>}
        <p className="mt-6 text-sm leading-6">Click any line to change it, as each department would.</p>
      </div>
    </div>
  );
}
