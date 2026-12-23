import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import { dateOf, papers, weekday } from './engine';
import s from '../../styles/CollegeExam.module.css';

const tone = { BCA: 'bg-orange-500 text-slate-950', 'B.Com': 'bg-violet-700 text-white', 'B.Sc': 'bg-teal-700 text-white' };
const dot = { BCA: 'bg-orange-500', 'B.Com': 'bg-violet-700', 'B.Sc': 'bg-teal-700' };
const days = Array.from({ length: 14 }, (_, i) => i + 8);
const sunday = (d) => weekday(d) === 'Sun';
const base = Object.fromEntries(papers.map((p) => [p.code, p.day]));

export default function DateSheet() {
  const [on, setOn] = useState(base);
  const [sel, setSel] = useState('BCA302');
  const [pub, setPub] = useState(true);
  const [note, setNote] = useState('Select a paper, then move it to another day.');
  const cur = papers.find((p) => p.code === sel);
  const next = (from, dir) => { let d = from + dir; while (sunday(d)) d += dir; return d; };
  const same = (code, d) => papers.find((p) => p.code !== code && on[p.code] === d && p.prog === papers.find((x) => x.code === code).prog && p.sem === papers.find((x) => x.code === code).sem);
  const move = (dir) => { const d = next(on[sel], dir); setOn((x) => ({ ...x, [sel]: d })); const other = same(sel, d); setNote(other ? `${cur.name} and ${other.name} are now on the same day for ${cur.prog} semester ${cur.sem}. Check this before you publish.` : `${cur.name} is now on ${weekday(d)}, ${dateOf(d)}.`); };
  const shift = () => { setOn((x) => Object.fromEntries(Object.entries(x).map(([k, d]) => [k, next(d, 1)]))); setNote('Every paper moved by one working day.'); };
  const max = Math.max(...Object.values(on)); const min = Math.min(...Object.values(on));
  const mine = papers.filter((p) => p.prog === 'BCA' && p.sem === 3).sort((a, b) => on[a.code] - on[b.code]);
  const btn = 'inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-slate-950 px-4 font-bold text-slate-950 disabled:opacity-30';
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_290px]">
      <div className="min-w-0 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Date sheet, {dateOf(8)} to {dateOf(21)}</h3><SampleTag /></div>
        <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-7">{days.map((d) => { const list = papers.filter((p) => on[p.code] === d); return (
          <div key={d} className={`flex min-h-[46px] items-center gap-3 rounded-lg p-1.5 sm:block sm:min-h-[132px] ${sunday(d) ? 'bg-slate-200' : 'bg-slate-100'}`}>
            <p className="w-24 shrink-0 px-1 text-sm font-bold text-slate-700 sm:w-auto">{weekday(d)} <span className="text-slate-950">{dateOf(d)}</span></p>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:mt-1.5">{list.map((p) => <button key={p.code} type="button" aria-pressed={p.code === sel} aria-label={`${p.name}, ${p.prog} semester ${p.sem}, ${p.shift}`} onClick={() => setSel(p.code)} className={`min-h-[44px] rounded-md px-2 py-1 text-left text-[13px] font-bold leading-4 ${tone[p.prog]} ${p.code === sel ? 'outline outline-[3px] outline-offset-1 outline-slate-950' : ''}`}>{p.name}<span className="block text-xs font-semibold">{p.shift}</span></button>)}{sunday(d) && <span className="text-sm">Closed</span>}</div>
          </div>); })}</div>
        <p className="mt-3 flex flex-wrap gap-x-5 text-sm font-semibold">{Object.keys(dot).map((k) => <span key={k}><i className={`mr-1.5 inline-block h-3 w-3 rounded-sm ${dot[k]}`} />{k}</span>)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4"><b className="mr-2 text-slate-950">{cur.name}</b><button type="button" className={btn} disabled={next(on[sel], -1) < 8} onClick={() => move(-1)}><ArrowLeft size={17} aria-hidden="true" /> Earlier</button><button type="button" className={btn} disabled={next(on[sel], 1) > 21} onClick={() => move(1)}>Later <ArrowRight size={17} aria-hidden="true" /></button><button type="button" className={btn} disabled={next(max, 1) > 21} onClick={shift}>Move all by a day</button><button type="button" onClick={() => { setPub(!pub); setNote(pub ? 'The date sheet is hidden from students.' : 'The date sheet is published to students.'); }} className="btn-primary">{pub ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />} {pub ? 'Unpublish' : 'Publish'}</button></div>
        <p role="status" className="mt-3 min-h-[3rem] font-semibold leading-6 text-slate-900">{note}{min > 8 && ' '}{min > 8 && <button type="button" onClick={() => { setOn(base); setNote('Back to the first date sheet.'); }} className="font-bold text-orange-800 underline underline-offset-4">Start again</button>}</p>
      </div>
      <Phone label="Student date sheet on a phone"><p className="text-sm">BCA, semester 3</p><h3 className="text-xl font-black text-slate-950">My Date Sheet</h3>{pub ? <ul key={mine.map((p) => on[p.code]).join()} className={`${s.pop} mt-3`}>{mine.map((p) => <li key={p.code} className="border-t border-slate-200 py-3"><b className="block text-slate-950">{p.name}</b><span className="text-sm">{weekday(on[p.code])}, {dateOf(on[p.code])}</span><span className="block text-sm">9:30 am to 12:30 pm</span></li>)}</ul> : <p className="mt-3 border-t border-slate-200 py-8 text-center font-semibold">No date sheet published yet.</p>}</Phone>
    </div>
  );
}
