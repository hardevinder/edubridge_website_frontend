import { useState } from 'react';
import { AlertTriangle, UserRound } from 'lucide-react';
import { SampleTag } from './ui';

const ROWS = 5;
const COLS = 6;
const CAP = ROWS * COLS;
const classes = [
  { cls: '9', paper: 'Science', tone: 'bg-orange-100 text-orange-950 hover:bg-orange-200' },
  { cls: '10', paper: 'Mathematics', tone: 'bg-indigo-100 text-indigo-950 hover:bg-indigo-200' },
  { cls: '11', paper: 'Economics', tone: 'bg-teal-100 text-teal-950 hover:bg-teal-200' },
];

// Mixed: classes alternate so side-by-side and front-to-back neighbours differ.
// Class-wise: each class sits together in roll-number order.
function seatStudents(mode, count) {
  const per = Math.ceil(count / 3);
  if (mode === 'class') return Array.from({ length: count }, (_, i) => ({ c: Math.min(2, Math.floor(i / per)), roll: (i % per) + 1 }));
  const used = [0, 0, 0];
  return Array.from({ length: count }, (_, i) => {
    const c = ((i % COLS) + Math.floor(i / COLS)) % 3;
    used[c] += 1;
    return { c, roll: used[c] };
  });
}

export default function SeatingHall() {
  const [mode, setMode] = useState('mixed');
  const [count, setCount] = useState(26);
  const [sel, setSel] = useState(8);
  const seats = seatStudents(mode, Math.min(count, CAP));
  const over = count - CAP;
  const picked = seats[sel];
  const label = (i) => `${String.fromCharCode(65 + Math.floor(i / COLS))}-0${(i % COLS) + 1}`;
  const same = seats.filter((x, i) => i % COLS !== 0 && seats[i - 1].c === x.c).length;

  return (
    <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2"><p className="mr-auto font-black text-slate-950">Examination Hall B, {ROWS} rows × {COLS} seats</p><SampleTag /></div>
      <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
        <div role="group" aria-label="Seating arrangement" className="flex rounded-full bg-slate-100 p-1">
          {[['mixed', 'Mixed classes'], ['class', 'Class by class']].map(([id, t]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${mode === id ? 'bg-white text-slate-950 shadow' : 'text-slate-600'}`}>{t}</button>)}
        </div>
        <label className="min-w-[12rem] flex-1 text-sm font-bold text-slate-700">Students to seat: <span className="tabular-nums">{count}</span>
          <input type="range" min="12" max="36" value={count} onChange={(e) => setCount(Number(e.target.value))} className="mt-1 block h-6 w-full accent-[#cc4a10]" />
        </label>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 p-3 sm:p-4">
        <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white"><UserRound size={14} /> Invigilator: Ms. Kapoor</div>
        <div className="grid gap-1.5 sm:gap-2" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {Array.from({ length: CAP }, (_, i) => {
            const st = seats[i];
            if (!st) return <span key={i} className="flex h-11 items-center justify-center rounded-lg border border-dashed border-slate-300 text-[11px] text-slate-500 sm:h-12"><span className="sr-only">{`Seat ${label(i)}, `}</span>Free</span>;
            return (
              <button key={i} type="button" aria-pressed={sel === i} aria-label={`Seat ${label(i)}, Class ${classes[st.c].cls}, roll ${st.roll}`} onClick={() => setSel(i)} className={`h-11 rounded-lg text-xs font-black tabular-nums transition sm:h-12 ${classes[st.c].tone} ${sel === i ? 'ring-2 ring-slate-950 ring-offset-1' : ''}`}>
                {classes[st.c].cls}<span className="font-semibold">/{String(st.roll).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-600">{classes.map((c) => <span key={c.cls} className="inline-flex items-center gap-1.5"><i className={`h-3 w-3 rounded ${c.tone.split(' ')[0]} ring-1 ring-slate-300`} /> Class {c.cls}, {c.paper}</span>)}</div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <p className="rounded-2xl border border-slate-200 p-3 text-sm leading-6 text-slate-700">{picked ? <><b className="text-slate-950">Seat {label(sel)}</b><br />Class {classes[picked.c].cls}, roll {picked.roll}, {classes[picked.c].paper}</> : 'Choose an occupied seat to see the student.'}</p>
        {over > 0
          ? <p className="flex items-start gap-2 rounded-2xl bg-rose-50 p-3 text-sm font-semibold leading-6 text-rose-900"><AlertTriangle size={16} className="mt-1 shrink-0" /> {over} more than this hall can hold. Add a room or select fewer students.</p>
          : <p className="rounded-2xl border border-slate-200 p-3 text-sm leading-6 text-slate-700"><b className="text-slate-950">{count} seated, {CAP - count} free</b><br />{same === 0 ? 'No one sits beside their own class.' : `${same} students sit beside their own class.`}</p>}
      </div>
    </div>
  );
}
