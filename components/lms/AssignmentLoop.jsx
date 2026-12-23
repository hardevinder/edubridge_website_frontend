import { useState } from 'react';
import { FileImage, Paperclip, RotateCcw, Send, Upload } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import s from '../../styles/Lms.module.css';

const steps = ['Create', 'Submit', 'Review', 'Feedback'];

// The same assignment on two screens. Each action on one side changes the other.
export default function AssignmentLoop() {
  const [st, setSt] = useState(0); // 0 draft, 1 assigned, 2 submitted, 3 returned
  const [title, setTitle] = useState('Compare two leaves');
  const [marks, setMarks] = useState(8);
  const [note, setNote] = useState('Good labels. Add the reason for the colour difference.');
  const reset = () => { setSt(0); setMarks(8); };
  const main = 'inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#cc4a10] px-5 font-bold text-white hover:bg-[#b8400c] disabled:bg-slate-300 disabled:text-slate-600';
  return (
    <div>
      <ol className="grid grid-cols-4 gap-1.5" aria-label="Assignment progress">{steps.map((x, i) => <li key={x} aria-current={i === st ? 'step' : undefined} className={`border-t-4 pt-2 text-sm font-bold sm:text-base ${i <= st ? 'border-[#cc4a10] text-slate-950' : 'border-slate-300 text-slate-600'}`}>{x}</li>)}</ol>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div className="min-h-[430px] rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 md:p-8">
          <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Teacher, Ms. Rao</h3><SampleTag /></div>
          {st === 0 && <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); if (title.trim()) setSt(1); }}><label className="block text-sm font-bold text-slate-800">Assignment title<input value={title} maxLength={50} onChange={(e) => setTitle(e.target.value)} className={`${s.field} mt-1 text-base`} /></label><dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">{[['For', 'Class 8 A'], ['Subject', 'Science'], ['Closes', 'Wednesday, 6 pm']].map(([k, v]) => <div key={k}><dt className="text-sm text-slate-600">{k}</dt><dd className="font-bold text-slate-950">{v}</dd></div>)}</dl><p className="flex items-center gap-2 font-semibold"><Paperclip size={17} className="text-orange-700" aria-hidden="true" /> Leaf table.pdf attached</p><button type="submit" disabled={!title.trim()} className={main}><Send size={17} aria-hidden="true" /> Assign to the class</button></form>}
          {st > 0 && <><p className="mt-4 text-lg font-bold text-slate-950">{title}</p><ul className="mt-2">{[['Meher Gill', 'Submitted'], ['Aarav Mehta', ['', 'Pending', 'Submitted', `${marks} of 10`][st]], ['Dev Arora', 'Pending']].map(([n, v]) => <li key={n} className="flex justify-between border-t border-slate-200 py-3"><span>{n}</span><b className={v === 'Pending' ? 'text-amber-800' : 'text-emerald-800'}>{v}</b></li>)}</ul></>}
          {st === 1 && <p role="status" className="mt-4 leading-7">Waiting for Aarav. Submit the work on the phone to continue.</p>}
          {st === 2 && <form className={`${s.pop} mt-4 grid gap-4 sm:grid-cols-[110px_1fr]`} onSubmit={(e) => { e.preventDefault(); setSt(3); }}><label className="text-sm font-bold text-slate-800">Marks of 10<input type="number" min="0" max="10" required value={marks} onChange={(e) => setMarks(e.target.value)} className={`${s.field} mt-1 text-base`} /></label><label className="text-sm font-bold text-slate-800">Feedback<input value={note} maxLength={90} onChange={(e) => setNote(e.target.value)} className={`${s.field} mt-1 text-base`} /></label><button type="submit" className={`${main} sm:col-span-2`}>Send marks and feedback</button></form>}
          {st === 3 && <p role="status" className={`${s.pop} mt-4 rounded-xl bg-emerald-50 p-4 font-semibold leading-7 text-emerald-950`}>Returned to Aarav. The marks and feedback stay with the assignment record.</p>}
        </div>
        <div>
          <Phone label="Student app, Aarav, sample data">
            <p className="font-black text-slate-950">My assignments</p>
            <div className="mt-3 min-h-[330px] space-y-3 text-sm leading-6">
              {st === 0 && <p className="rounded-xl bg-white p-4 text-slate-700 ring-1 ring-slate-200">Nothing new. Assign the work from the teacher’s screen.</p>}
              {st > 0 && <div className={`${s.pop} rounded-xl bg-white p-4 ring-1 ring-slate-200`}><p className="break-words font-bold text-slate-950">{title}</p><p>Science. Closes Wednesday.</p><p className="mt-2 flex items-center gap-1.5 font-semibold"><Paperclip size={14} aria-hidden="true" /> Leaf table.pdf</p></div>}
              {st === 1 && <><p className="flex items-center gap-2 rounded-xl bg-orange-100 p-3 font-bold text-orange-950"><FileImage size={18} aria-hidden="true" /> 2 photos added</p><button type="button" onClick={() => setSt(2)} className={main}><Upload size={16} aria-hidden="true" /> Submit work</button></>}
              {st === 2 && <p className="rounded-xl bg-sky-50 p-4 font-bold text-sky-950">Submitted. Waiting for your teacher.</p>}
              {st === 3 && <div className={`${s.pop} rounded-xl bg-emerald-50 p-4 text-emerald-950`}><p className="text-2xl font-black">{marks} / 10</p><p>{note}</p></div>}
            </div>
          </Phone>
        </div>
      </div>
      <button type="button" onClick={reset} disabled={st === 0} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-slate-800 underline underline-offset-4 disabled:invisible"><RotateCcw size={16} aria-hidden="true" /> Start again</button>
    </div>
  );
}
