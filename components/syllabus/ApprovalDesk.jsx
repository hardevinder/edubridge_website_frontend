import { useState } from 'react';
import { Lock, Send, Undo2 } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import s from '../../styles/Syllabus.module.css';

const tag = { Draft: 'bg-slate-200 text-slate-900', Submitted: 'bg-sky-100 text-sky-950', Returned: 'bg-amber-200 text-amber-950', Approved: 'bg-emerald-200 text-emerald-950' };
const first = { st: 'Draft', p: 3, why: '', log: ['Draft created by Ms. Rao'] };

// One review step, as in the ERP: draft, submitted, then approved or returned with a reason.
export default function ApprovalDesk() {
  const [x, setX] = useState(first);
  const [why, setWhy] = useState('Photosynthesis needs time for the starch test. Please add periods.');
  const move = (st, note, more = {}) => setX((p) => ({ ...p, ...more, st, log: [...p.log, note] }));
  const canEdit = ['Draft', 'Returned'].includes(x.st);
  const btn = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 font-bold disabled:opacity-40';
  return (
    <div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-slate-300 shadow-xl shadow-slate-900/10 lg:grid-cols-2">
        <div className="min-w-0 bg-white p-4 sm:p-5 md:p-8">
          <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Teacher</h3><span role="status" className={`rounded-full px-3 py-1 text-sm font-bold ${tag[x.st]}`}>{x.st}</span></div>
          <p className="mt-1">Class 8 Science, full year</p>
          <ul className="mt-4">{[['Crop production', 10], ['Microorganisms', 10], ['Photosynthesis', x.p]].map(([t, n], i) => <li key={t} className="flex min-h-[56px] flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-slate-200"><b className="text-slate-950">{t}</b>{i === 2 ? <label className="flex shrink-0 items-center gap-2 text-sm font-bold">Periods<input type="number" min="1" max="30" disabled={!canEdit} value={n} onChange={(e) => setX({ ...x, p: Number(e.target.value) })} className={`${s.field} !w-20 disabled:bg-slate-100`} /></label> : <span>{n} periods</span>}</li>)}</ul>
          {x.st === 'Returned' && <p className={`${s.pop} mt-3 rounded-xl bg-amber-100 p-4 font-semibold leading-6 text-amber-950`}>Returned: {x.why}</p>}
          {canEdit ? <button type="button" onClick={() => move('Submitted', 'Submitted for approval')} className={`${btn} mt-4 bg-[#cc4a10] text-white hover:bg-[#b8400c]`}><Send size={17} aria-hidden="true" /> {x.st === 'Returned' ? 'Submit again' : 'Submit for approval'}</button> : <p className="mt-4 flex min-h-[48px] items-center gap-2 font-semibold"><Lock size={17} aria-hidden="true" /> Locked for the teacher</p>}
        </div>
        <div className="bg-white p-5 md:p-8">
          <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Academic coordinator</h3><SampleTag /></div>
          <div className="min-h-[190px]">
            {x.st === 'Submitted' ? <div className={s.pop}><p className="mt-1">One plan is waiting. Photosynthesis has {x.p} period{x.p === 1 ? '' : 's'}.</p><label className="mt-4 block text-sm font-bold text-slate-950">Reason, if you return it<textarea rows={2} maxLength={160} value={why} onChange={(e) => setWhy(e.target.value)} className={`${s.field} mt-1 text-base`} /></label><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => move('Approved', 'Approved by the coordinator')} className={`${btn} bg-emerald-800 text-white`}>Approve</button><button type="button" disabled={!why.trim()} onClick={() => move('Returned', `Returned: ${why}`, { why })} className={`${btn} border border-slate-400 text-slate-950`}><Undo2 size={17} aria-hidden="true" /> Return with reason</button></div></div>
              : <p className="mt-1 leading-7">{x.st === 'Approved' ? 'Approved. The teacher can now plan lessons, worksheets and tests against these units.' : 'No plan is waiting. Submit it from the teacher’s side.'}</p>}
          </div>
          <p className="mt-4 font-bold text-slate-950">In this demo so far</p><ol className="mt-1 list-inside list-decimal leading-7">{x.log.slice(-4).map((l, i) => <li key={`${l}${i}`}>{l}</li>)}</ol>
          {x.log.length > 1 && <button type="button" onClick={() => setX(first)} className="mt-2 min-h-[44px] font-bold text-orange-800 underline underline-offset-4">Start again</button>}
        </div>
      </div>
    </div>
  );
}
