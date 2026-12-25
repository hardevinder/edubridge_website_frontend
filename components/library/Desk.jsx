import { useState } from 'react';
import { CalendarPlus, RotateCcw, Search, X } from 'lucide-react';
import Shelf from './Shelf';
import { addDays, bookOf, findBooks, findCopies, findLoans, findMembers, fineOf, fmt, inr, lateDays, totals } from './store';
import { StatusBars, TitleBars } from './Charts';
import { books, memberTypes } from '../../data/library';
import s from '../../styles/Library.module.css';

const tabs = [['dashboard', 'Dashboard'], ['books', 'Books'], ['issue', 'Issue / Return'], ['members', 'Members'], ['fines', 'Fines'], ['reports', 'Reports']];
const field = 'mt-1 w-full rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base text-slate-950 placeholder:text-slate-500';
const label = 'block text-sm font-bold text-slate-800';
const cats = [...new Set(books.map((b) => b.category))];

export function LoanStatus({ loan, today }) {
  const late = lateDays(loan, today) > 0;
  const tone = late ? 'bg-red-50 text-red-800' : loan.status === 'returned' ? 'bg-emerald-50 text-emerald-800' : loan.status === 'lost' ? 'bg-slate-900 text-white' : 'bg-sky-50 text-sky-900';
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{late ? 'Overdue' : loan.status[0].toUpperCase() + loan.status.slice(1)}</span>;
}

function SearchBox({ value, onChange, placeholder, name }) {
  return <label className="relative block w-full sm:max-w-xs"><span className="sr-only">{name}</span><Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" /><input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`${field} mt-0 pl-9`} /></label>;
}

function Loans({ st, rows, act, empty }) {
  if (!rows.length) return <p className="rounded-2xl bg-slate-50 p-6 text-slate-700">{empty}</p>;
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {rows.map((l) => {
        const b = bookOf(l.barcode); const fine = fineOf(l, st.today); const late = lateDays(l, st.today);
        return (
          <li key={l.id} className={`${l.id === st.fresh ? s.flash : ''} grid gap-x-4 gap-y-2 py-3 md:grid-cols-[1.4fr_1.2fr_1.15fr_10rem] md:items-center`}>
            <div className="min-w-0"><b className="block text-slate-950">{b.title}</b><span className={`${s.stamp} text-xs text-slate-600`}>{l.barcode}</span></div>
            <div className="text-sm"><b className="block text-slate-900">{l.who.name}</b><span className="text-slate-600">{[l.who.id, l.who.detail].filter(Boolean).join(', ')}</span></div>
            <div className="text-sm text-slate-700"><LoanStatus loan={l} today={st.today} /><span className="mt-1 block">{l.status === 'returned' ? `Returned ${fmt(l.returned)}` : `Due ${fmt(l.due)}`}{fine ? <b className="text-slate-950">, fine {inr(fine)}{late ? ` (${late} days)` : ''}</b> : ''}</span></div>
            <div className="flex gap-2 md:justify-end">{l.status === 'issued' && <><button type="button" onClick={() => act({ type: 'return', id: l.id })} aria-label={`Return ${b.title} from ${l.who.name}`} className="min-h-[40px] rounded-full bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900">Return</button><button type="button" onClick={() => act({ type: 'lost', id: l.id })} aria-label={`Mark ${b.title} from ${l.who.name} as lost`} className="min-h-[40px] rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-900 hover:bg-slate-50">Lost</button></>}</div>
          </li>
        );
      })}
    </ul>
  );
}

function IssueForm({ st, act, copy, setCopy }) {
  const [bookQ, setBookQ] = useState('');
  const [type, setType] = useState('student');
  const [who, setWho] = useState(null);
  const [whoQ, setWhoQ] = useState('');
  const [days, setDays] = useState(14);
  const [rate, setRate] = useState(2);
  const matches = bookQ.trim() ? findCopies(st, bookQ).slice(0, 5) : [];
  const people = whoQ.trim() && type !== 'external' ? findMembers(type, whoQ) : [];
  const borrower = type === 'external' ? (whoQ.trim() ? { type, id: '', name: whoQ.trim(), detail: 'External' } : null) : who;
  const free = copy && st.copies[copy] === 'available';
  const n = Math.min(365, Math.max(1, Number(days) || 14)); const r = Math.min(500, Math.max(0, Number(rate) || 0));
  const submit = (e) => { e.preventDefault(); if (!free || !borrower) return; act({ type: 'issue', barcode: copy, who: borrower, days: n, rate: r }); setCopy(null); setBookQ(''); setWho(null); setWhoQ(''); };
  const picked = (text, sub, clear, name) => <div className="mt-1 flex items-center justify-between gap-3 rounded-xl border-2 border-[var(--cloth)] bg-[var(--tint)] px-3 py-2"><span className="min-w-0"><b className="block truncate text-slate-950">{text}</b><span className="block text-sm text-slate-700">{sub}</span></span><button type="button" onClick={clear} aria-label={name} className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-white"><X size={17} aria-hidden="true" /></button></div>;
  const option = 'block w-full px-3 py-2.5 text-left hover:bg-[var(--tint)]';
  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
      <h3 className="text-lg font-black text-slate-950">Issue a book</h3>
      <div className="mt-4">
        {copy ? <><p className={label}>Copy</p>{picked(bookOf(copy).title, `${copy}: ${st.copies[copy]}`, () => setCopy(null), 'Choose another copy')}{!free && <p className="mt-1 text-sm font-semibold text-red-800">This copy cannot be issued. Choose one that is available.</p>}</>
          : <><label className={label}>Search book<input value={bookQ} onChange={(e) => setBookQ(e.target.value)} placeholder="Title, author or copy number" className={field} autoComplete="off" /></label>
            {bookQ.trim() && <ul className="mt-1 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-300" aria-label="Available copies">{matches.map((k) => <li key={k}><button type="button" onClick={() => setCopy(k)} className={option}><b className="block text-slate-950">{bookOf(k).title}</b><span className="text-sm text-slate-600">{k}, rack {bookOf(k).rack}, shelf {bookOf(k).shelf}</span></button></li>)}{!matches.length && <li className="px-3 py-3 text-sm text-slate-700">No available copy matches. It may be on loan.</li>}</ul>}</>}
      </div>
      <fieldset className="mt-4"><legend className={label}>Borrower</legend><div className="mt-1 flex flex-wrap gap-2">{memberTypes.map(([id, text]) => <button key={id} type="button" aria-pressed={type === id} onClick={() => { setType(id); setWho(null); setWhoQ(''); }} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${type === id ? 'bg-[var(--cloth)] text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{text}</button>)}</div></fieldset>
      <div className="mt-3">
        {who ? picked(who.name, `${who.id}, ${who.detail}`, () => { setWho(null); setWhoQ(''); }, 'Choose another borrower')
          : <><label className={label}>{type === 'external' ? 'Borrower’s name' : type === 'employee' ? 'Search name or employee ID' : 'Search name or admission number'}<input value={whoQ} onChange={(e) => setWhoQ(e.target.value)} placeholder={type === 'external' ? 'Any name' : type === 'employee' ? 'Try “Neha” or EMP-044' : 'Try “Meher” or EB-2041'} className={field} autoComplete="off" /></label>
            {type !== 'external' && whoQ.trim() && <ul className="mt-1 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-300" aria-label="Matching borrowers">{people.map((m) => <li key={m.id}><button type="button" onClick={() => setWho(m)} className={option}><b className="block text-slate-950">{m.name}</b><span className="text-sm text-slate-600">{m.id}, {m.detail}</span></button></li>)}{!people.length && <li className="px-3 py-3 text-sm text-slate-700">Nobody matches. Try “a” to see the sample list.</li>}</ul>}</>}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3"><label className={label}>Days<input type="number" min="1" max="365" value={days} onChange={(e) => setDays(e.target.value)} className={field} /></label><label className={label}>Fine per day (₹)<input type="number" min="0" max="500" value={rate} onChange={(e) => setRate(e.target.value)} className={field} /></label></div>
      <p className="mt-3 text-slate-800">Due back on <b className={s.stamp}>{fmt(addDays(st.today, n))}</b></p>
      <button type="submit" disabled={!free || !borrower} className="mt-4 min-h-[48px] w-full rounded-full bg-[var(--cloth)] px-6 font-bold text-white disabled:bg-slate-200 disabled:text-slate-600">{free && borrower ? 'Issue book' : 'Choose a book and a borrower'}</button>
    </form>
  );
}

function BookTable({ st, q, setQ, pick }) {
  const rows = findBooks(q);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2"><SearchBox name="Search the catalogue" value={q} onChange={setQ} placeholder="Book, author, accession" />{['', ...cats].map((c) => <button key={c || 'all'} type="button" aria-pressed={q === c} onClick={() => setQ(c)} className={`min-h-[40px] rounded-full px-3.5 text-sm font-bold ${q === c ? 'bg-[var(--cloth)] text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{c || 'All books'}</button>)}</div>
      <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
        {rows.map((b) => {
          const mine = Object.keys(st.copies).filter((k) => k.startsWith(b.acc)); const free = mine.filter((k) => st.copies[k] === 'available');
          return <li key={b.acc} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3"><i className="h-11 w-2 shrink-0 rounded-sm" style={{ background: b.color }} aria-hidden="true" /><div className="min-w-0 flex-1 basis-48"><b className="block text-slate-950">{b.title}</b><span className="text-sm text-slate-600">{b.author}, {b.category}</span></div><span className={`${s.stamp} hidden text-xs text-slate-600 lg:block`}>{b.acc}, rack {b.rack}-{b.shelf}</span><span className="text-sm text-slate-700"><b className="text-slate-950">{free.length}</b> of {mine.length} available</span><button type="button" disabled={!free.length} onClick={() => pick(free[0])} aria-label={`Issue ${b.title}`} className="min-h-[40px] rounded-full border border-[var(--cloth)] px-4 text-sm font-bold text-[var(--cloth)] hover:bg-[var(--tint)] disabled:border-slate-300 disabled:text-slate-600">{free.length ? 'Issue' : 'None free'}</button></li>;
        })}
        {!rows.length && <li className="py-6 text-slate-700">No books found.</li>}
      </ul>
    </div>
  );
}

export default function Desk({ st, act, tab, setTab }) {
  const [copy, setCopy] = useState(null);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const t = totals(st);
  const open = (id) => { setTab(id); setQ(''); };
  const pick = (k) => { setCopy(k); open('issue'); };
  const loans = findLoans(st, q);
  const overdue = loans.filter((l) => lateDays(l, st.today) > 0);
  const due = overdue.reduce((n, l) => n + fineOf(l, st.today), 0);
  const loanSearch = <SearchBox name="Search borrower or book" value={q} onChange={setQ} placeholder="Borrower or book" />;
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 md:px-6">
        <p className="text-sm"><b className="block text-base text-slate-950">Library Management</b><span className="text-slate-700">Today is <b className={s.stamp}>{fmt(st.today)}</b></span></p>
        <div className="flex flex-wrap gap-2"><button type="button" onClick={() => act({ type: 'days', n: 7 })} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-bold text-slate-950 hover:bg-slate-200"><CalendarPlus size={16} aria-hidden="true" /> Skip 7 days</button><button type="button" onClick={() => { act({ type: 'reset' }); setCopy(null); setCat(''); open('dashboard'); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-950 hover:bg-slate-50"><RotateCcw size={16} aria-hidden="true" /> Reset Demo</button></div>
      </div>
      <dl className="grid grid-cols-3 border-b border-slate-200 lg:grid-cols-6">{[['Books', t.titles], ['Total copies', t.copies], ['Available', t.available], ['Issued', t.issued], ['Overdue', t.overdue], ['Lost', t.lost]].map(([k, v]) => <div key={k} className="px-4 py-3 md:px-6"><dt className="text-sm text-slate-600">{k}</dt><dd className={`text-3xl font-black tabular-nums ${k === 'Overdue' && v ? 'text-red-700' : 'text-slate-950'}`} data-kpi={k}>{v}</dd></div>)}</dl>
      <div className="hide-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200 px-3 md:px-5" role="group" aria-label="Library screens">{tabs.map(([id, text]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => open(id)} className={`min-h-[48px] shrink-0 border-b-[3px] px-3 text-sm font-bold ${tab === id ? 'border-[var(--cloth)] text-[var(--cloth)]' : 'border-transparent text-slate-700 hover:text-slate-950'}`}>{text}</button>)}</div>
      <p className="min-h-[44px] bg-[var(--tint)] px-4 py-2.5 text-sm font-semibold text-slate-900 md:px-6" role="status">{st.note || 'Issue a book, skip a week, then return it. Every figure follows.'}</p>
      <div className="p-4 md:min-h-[520px] md:p-6">
        {tab === 'dashboard' && <><div className={`${s.tint} rounded-2xl px-2 pt-4`}><Shelf copies={st.copies} onPick={pick} height={170} label="Every copy in the demo library. Choose a spine to issue it." /></div><p className="mt-3 text-sm text-slate-700">Every spine is one copy. Click one to issue it. Gaps are on loan, damaged or lost.</p><h3 className="mb-3 mt-7 text-lg font-black text-slate-950">Latest loans</h3><Loans st={st} rows={st.loans.slice(0, 4)} act={act} /></>}
        {tab === 'books' && <BookTable st={st} q={cat} setQ={setCat} pick={pick} />}
        {tab === 'issue' && <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr]"><IssueForm st={st} act={act} copy={copy} setCopy={setCopy} /><div><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-black text-slate-950">Loan records</h3>{loanSearch}</div><Loans st={st} rows={loans} act={act} empty="No loan records match." /></div></div>}
        {tab === 'members' && <><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-black text-slate-950">Borrowing history by member</h3>{loanSearch}</div><Loans st={st} rows={loans} act={act} empty="This member has no loans yet." /></>}
        {tab === 'fines' && <><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-black text-slate-950">{overdue.length ? `${inr(due)} building up on ${overdue.length} overdue ${overdue.length === 1 ? 'loan' : 'loans'}` : 'Overdue loans'}</h3>{loanSearch}</div><Loans st={st} rows={overdue} act={act} empty="Nothing is overdue. Use “Skip 7 days” to see fines build up." /></>}
        {tab === 'reports' && <div className="grid grid-cols-1 gap-10 lg:grid-cols-2"><StatusBars st={st} /><TitleBars st={st} /></div>}
      </div>
    </div>
  );
}
