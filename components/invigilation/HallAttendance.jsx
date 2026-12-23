import { useState } from 'react';
import { CheckCheck, Send } from 'lucide-react';
import { hallStudents, slots } from './engine';
import { SampleTag } from './ui';

const states = [['present', 'P', 'Present', 'bg-emerald-700'], ['absent', 'A', 'Absent', 'bg-rose-700'], ['late', 'L', 'Late', 'bg-amber-700']];
export const attendanceCounts = (students, marks) => states.reduce((o, [k]) => ({ ...o, [k]: students.filter((s) => marks[s.id] === k).length }), { total: students.length });

// Used on its own in the attendance section and, with shared marks, inside the examination-day demo.
export default function HallAttendance({ hall = slots[0].halls[3], subject = slots[0].subject, marks: outer, onMarks, onSubmit, submitted: outerSubmitted }) {
  const [inner, setInner] = useState({});
  const [innerDone, setInnerDone] = useState(false);
  const marks = outer || inner;
  const done = onSubmit ? outerSubmitted : innerDone;
  const set = (next) => { (onMarks || setInner)(next); if (!onSubmit) setInnerDone(false); };
  const students = hallStudents(hall);
  const c = attendanceCounts(students, marks);
  const pending = c.total - c.present - c.absent - c.late;

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-4"><p className="mr-auto font-black text-slate-950">{hall.name}, {subject}</p><SampleTag /></div>
      <div className="flex flex-wrap items-center gap-3 bg-slate-50 px-5 py-3">
        <p className="mr-auto text-sm font-semibold tabular-nums text-slate-700" aria-live="polite"><b className="text-emerald-800">{c.present} present</b>, <b className="text-rose-800">{c.absent} absent</b>, <b className="text-amber-800">{c.late} late</b>, {pending} to mark</p>
        <button type="button" onClick={() => set(Object.fromEntries(students.map((s) => [s.id, marks[s.id] || 'present'])))} disabled={!pending} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-50"><CheckCheck size={16} /> Mark the rest present</button>
      </div>
      <ul className="max-h-[22rem] divide-y divide-slate-100 overflow-y-auto px-5" tabIndex={0} aria-label="Students in this hall">
        {students.map((s) => (
          <li key={s.id} className="flex items-center gap-3 py-2">
            <span className="w-11 shrink-0 text-sm font-black tabular-nums text-slate-950">{s.seat}</span>
            <span className="min-w-0 flex-1 text-sm leading-5"><b className="block truncate text-slate-900">{s.name}</b><span className="text-xs text-slate-600">Class {s.cls}, roll {s.roll}</span></span>
            <span role="group" aria-label={`Attendance for ${s.name}, seat ${s.seat}`} className="flex gap-1">
              {states.map(([k, short, long, tone]) => <button key={k} type="button" aria-pressed={marks[s.id] === k} aria-label={long} title={long} onClick={() => set({ ...marks, [s.id]: k })} className={`h-10 w-10 rounded-xl text-sm font-black transition ${marks[s.id] === k ? `${tone} text-white` : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{short}</button>)}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 px-5 py-4">
        <p className="mr-auto text-sm font-semibold text-slate-600" aria-live="polite">{done ? 'Submitted. The examination team can see these counts.' : pending ? 'Mark every student before submitting.' : 'Ready to submit.'}</p>
        <button type="button" disabled={pending > 0 || done} onClick={() => (onSubmit ? onSubmit() : setInnerDone(true))} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#cc4a10] px-5 text-sm font-bold text-white hover:bg-[#b8400c] disabled:bg-slate-200 disabled:text-slate-600"><Send size={15} /> Submit attendance</button>
      </div>
    </div>
  );
}
