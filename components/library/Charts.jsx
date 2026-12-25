import { useState } from 'react';
import { bookOf } from './store';
import { books, statuses } from '../../data/library';
import s from '../../styles/Library.module.css';

// Copies by status. Choosing a bar lists the copies behind it.
export function StatusBars({ st }) {
  const [on, setOn] = useState('issued');
  const all = Object.keys(st.copies); const count = (k) => all.filter((c) => st.copies[c] === k).length;
  const max = Math.max(...statuses.map(([k]) => count(k)));
  const list = all.filter((c) => st.copies[c] === on);
  return (
    <div>
      <h3 className="text-lg font-black text-slate-950">Copy status</h3>
      <div className="mt-3" role="group" aria-label="Copies by status. Choose one to list its copies.">{statuses.map(([k, label]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={`grid min-h-[44px] w-full grid-cols-[86px_1fr_2rem] items-center gap-3 rounded-lg px-2 text-left ${on === k ? 'bg-[var(--tint)]' : 'hover:bg-slate-50'}`}><span className={`text-sm ${on === k ? 'font-black text-slate-950' : 'text-slate-700'}`}>{label}</span><span className="block h-5"><span className={`${s.bar} block h-full rounded-r bg-[var(--cloth)]`} style={{ width: `${(count(k) / max) * 100}%` }} /></span><b className="text-right tabular-nums text-slate-950">{count(k)}</b></button>)}</div>
      <p className="mt-3 text-sm leading-6 text-slate-700" aria-live="polite"><b>{statuses.find(([k]) => k === on)[1]}:</b> {list.length ? list.slice(0, 6).map((c) => `${bookOf(c).title} (${Number(c.slice(-3))})`).join(', ') + (list.length > 6 ? ` and ${list.length - 6} more` : '') : 'no copies'}</p>
    </div>
  );
}

// Copies and availability per title, as in the Books table.
export function TitleBars({ st }) {
  const max = Math.max(...books.map((b) => b.copies));
  return (
    <div>
      <h3 className="text-lg font-black text-slate-950">Available copies by title</h3>
      <p className="mt-1 flex gap-4 text-sm text-slate-700"><span><i className="mr-1.5 inline-block h-3 w-3 rounded-sm bg-[var(--cloth)]" aria-hidden="true" />Available</span><span><i className="mr-1.5 inline-block h-3 w-3 rounded-sm bg-[#dcb9c6]" aria-hidden="true" />Not available</span></p>
      <ul className="mt-2">{books.map((b) => { const free = Object.keys(st.copies).filter((k) => k.startsWith(b.acc) && st.copies[k] === 'available').length; return <li key={b.acc} title={`${b.title}: ${free} of ${b.copies} available`} className="grid min-h-[40px] grid-cols-[minmax(0,1.1fr)_1fr_3.2rem] items-center gap-3 text-sm"><span className="truncate text-slate-800">{b.title}</span><span className="flex h-5 gap-[2px]" aria-hidden="true"><span className={`${s.bar} bg-[var(--cloth)] ${free === b.copies ? 'rounded-r' : ''}`} style={{ width: `${(free / max) * 100}%` }} /><span className={`${s.bar} rounded-r bg-[#dcb9c6]`} style={{ width: `${((b.copies - free) / max) * 100}%` }} /></span><b className="text-right tabular-nums text-slate-950">{free} of {b.copies}</b></li>; })}</ul>
    </div>
  );
}
