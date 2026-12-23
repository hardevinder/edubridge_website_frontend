import { useState } from 'react';
import { FileText } from 'lucide-react';
import { demoEvidence, statusLabel } from '../../data/accreditation';
import { Sample } from '../school-system/ui';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';

const filters = [['dept', 'Department'], ['year', 'Academic year'], ['type', 'Document type'], ['status', 'Review status']];
const none = { dept: '', year: '', type: '', status: '' };

export default function EvidenceFinder() {
  const [f, setF] = useState(none);
  const rows = demoEvidence.filter((d) => filters.every(([k]) => !f[k] || d[k] === f[k]));
  return (
    <div className={s.console} role="group" aria-label="Interactive evidence repository demonstration, with sample data">
      <div className={s.consoleBar}><b>Evidence by department and year</b><Sample /></div>
      <div className="p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filters.map(([k, label]) => (
            <label key={k} className={s.field}>{label}
              <select value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}>
                <option value="">All</option>
                {[...new Set(demoEvidence.map((d) => d[k]))].map((v) => <option key={v} value={v}>{k === 'status' ? statusLabel[v] : v}</option>)}
              </select>
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm font-bold text-[#0b1736]" role="status">{rows.length} of {demoEvidence.length} records</p>
        <ul className={h.files}>
          {rows.map((d) => (
            <li key={d.title}><FileText size={18} aria-hidden="true" /><span className="min-w-0 flex-1"><b>{d.title}</b><small>{d.dept}, {d.year}, {d.type}</small></span><span className={h.status} data-tone={d.status}>{statusLabel[d.status]}</span></li>
          ))}
        </ul>
        {!rows.length && <p className="rounded-xl bg-white p-5 leading-7">Nothing matches. <button type="button" onClick={() => setF(none)} className={s.link}>Clear the filters</button></p>}
      </div>
    </div>
  );
}
