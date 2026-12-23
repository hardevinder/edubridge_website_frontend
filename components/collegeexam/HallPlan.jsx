import { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import s from '../../styles/CollegeExam.module.css';

const COLS = 6; const ROWS = 6; const CAP = COLS * ROWS;
const groups = [
  { k: 'BCA', sem: 3, paper: 'Data Structures', short: 'BCA', tone: 'bg-orange-500 text-slate-950' },
  { k: 'B.Com', sem: 5, paper: 'Corporate Accounting', short: 'COM', tone: 'bg-violet-700 text-white' },
  { k: 'B.Sc', sem: 3, paper: 'Organic Chemistry', short: 'BSC', tone: 'bg-teal-700 text-white' },
];
const seatName = (i) => `${String.fromCharCode(65 + Math.floor(i / COLS))}-${String((i % COLS) + 1).padStart(2, '0')}`;

// Mixed: programs rotate along each row and shift by one on the next, so neighbours differ while numbers last.
function fill(counts, mixed) {
  const left = [...counts]; const used = [0, 0, 0]; const seats = [];
  const total = Math.min(CAP, counts.reduce((a, b) => a + b, 0));
  for (let i = 0; i < total; i += 1) {
    let g;
    if (!mixed) g = left.findIndex((x) => x > 0);
    else {
      const side = i % COLS ? seats[i - 1].g : -1; const front = i >= COLS ? seats[i - COLS].g : -1;
      const open = [0, 1, 2].filter((x) => left[x] > 0).sort((a, b) => left[b] - left[a]);
      g = open.find((x) => x !== side && x !== front) ?? open.find((x) => x !== side) ?? open[0];
    }
    left[g] -= 1; used[g] += 1; seats.push({ g, roll: used[g] });
  }
  return seats;
}

export default function HallPlan() {
  const [counts, setCounts] = useState([12, 12, 8]);
  const [mixed, setMixed] = useState(true);
  const [sel, setSel] = useState(9);
  const seats = fill(counts, mixed);
  const want = counts.reduce((a, b) => a + b, 0);
  const over = want - CAP;
  const i = Math.min(sel, seats.length - 1);
  const me = seats[i]; const grp = groups[me.g];
  const pairs = seats.filter((x, n) => n % COLS && seats[n - 1].g === x.g).length;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_290px]">
      <div className="min-w-0 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Hall A, {CAP} seats</h3><SampleTag /></div>
        <div role="group" aria-label="Seating arrangement" className="mt-4 flex flex-wrap gap-2">{[[true, 'Mix the programs'], [false, 'Program by program']].map(([v, t]) => <button key={t} type="button" aria-pressed={mixed === v} onClick={() => setMixed(v)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${mixed === v ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{t}</button>)}</div>
        <div className="mt-3 grid gap-x-6 sm:grid-cols-3">{groups.map((g, n) => <label key={g.k} className="text-sm font-bold text-slate-950"><i className={`mr-1.5 inline-block h-3 w-3 rounded-sm ${g.tone}`} />{g.k} semester {g.sem}: {counts[n]}<input type="range" min="0" max="18" value={counts[n]} onChange={(e) => { const c = counts.map((x, y) => (y === n ? Number(e.target.value) : x)); if (c.some((x) => x > 0)) setCounts(c); }} className={`${s.range} block`} /></label>)}</div>
        <div className="mt-3 rounded-2xl bg-slate-100 p-3 sm:p-5">
          <p className="mx-auto mb-4 w-fit rounded-md bg-slate-950 px-8 py-1.5 text-sm font-bold text-white">Invigilator: Prof. Das</p>
          <div className="grid gap-1.5 sm:gap-2.5" style={{ gridTemplateColumns: `repeat(${COLS},minmax(0,1fr))` }}>{Array.from({ length: CAP }, (_, n) => { const x = seats[n]; return x ? <button key={n} type="button" aria-pressed={n === i} aria-label={`Seat ${seatName(n)}, ${groups[x.g].k}, roll ${x.roll}`} onClick={() => setSel(n)} className={`h-12 rounded-t-lg rounded-b-sm text-[11px] font-bold leading-4 sm:text-sm ${groups[x.g].tone} ${n === i ? 'outline outline-[3px] outline-offset-1 outline-slate-950' : ''}`}><span className="block">{groups[x.g].short}</span>{String(x.roll).padStart(2, '0')}</button> : <span key={n} className="grid h-12 place-items-center rounded-t-lg rounded-b-sm border-2 border-dashed border-slate-400 text-xs">Free</span>; })}</div>
        </div>
        <p role="status" className={`mt-4 flex items-start gap-2 font-bold leading-6 ${over > 0 ? 'text-rose-800' : 'text-slate-950'}`}>{over > 0 ? <><TriangleAlert size={19} className="mt-0.5 shrink-0" aria-hidden="true" />{over} student{over === 1 ? ' does' : 's do'} not fit. Add another hall.</> : `${want} seated, ${CAP - want} free. ${pairs ? `${pairs} side-by-side pair${pairs === 1 ? '' : 's'} from the same program.` : 'No one sits beside a student from the same program.'}`}</p>
      </div>
      <Phone label="Student seat on a phone"><p className="text-sm">{grp.k}, semester {grp.sem}</p><h3 className="text-xl font-black text-slate-950">My Exam Seat</h3><div key={`${i}${me.g}`} className={`${s.pop} mt-3 rounded-2xl bg-slate-950 p-5 text-center text-white`}><p>Hall A</p><p className="text-5xl font-black tracking-tight text-orange-300">{seatName(i)}</p><p className="mt-1 font-bold">Roll {me.roll}</p></div><dl className="mt-3 text-sm">{[['Paper', grp.paper], ['Date', '23 Nov'], ['Time', '9:30 am']].map(([k, v]) => <div key={k} className="flex justify-between gap-2 border-t border-slate-200 py-2"><dt>{k}</dt><dd className="text-right font-bold text-slate-950">{v}</dd></div>)}</dl></Phone>
    </div>
  );
}
