import { useState } from 'react';
import { BellRing, RotateCcw } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import { Count, Status } from './parts';
import s from '../../styles/Visitor.module.css';

const rest = [['Harpreet S.', 'Parent meeting', 'Ms. Rao', 'In meeting'], ['Anil V.', 'Interview, physics', 'Ms. Iyer', 'Inside'], ['Dev Traders', 'Stationery delivery', 'Mr. Pillai', 'Checked out']];
const label = { wait: 'Waiting', in: 'Inside', meet: 'In meeting', done: 'Meeting done', out: 'Checked out', no: 'Declined' };
const says = {
  wait: 'Meera K. is at reception. Answer the request on the phone.', in: 'Mr. Bedi accepted. Reception can send Meera K. in.', meet: 'Meeting in progress. The start time is saved.',
  done: 'Meeting completed. Reception can check Meera K. out.', out: 'Visit closed. Every time is on the record.', no: 'Mr. Bedi declined. Reception can tell Meera K. politely.',
};

// One sample visit, played by the page visitor from both sides: the host’s phone and the reception desk.
export default function HeroConsole() {
  const [st, setSt] = useState('wait');
  const inside = 6 + (['in', 'meet', 'done'].includes(st) ? 1 : 0);
  const btn = 'min-h-[44px] w-full rounded-xl text-sm font-bold';
  return (
    <div className="relative min-w-0 lg:pb-24">
      <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-3.5"><p className="mr-auto font-black">Reception, today</p><SampleTag /></div>
        <dl className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200">
          {[['Visitors today', 34], ['Inside now', inside], ['Waiting for host', st === 'wait' ? 2 : 1]].map(([k, v]) => <div key={k} className="px-4 py-3 sm:px-5"><dt className="text-xs font-semibold leading-4 text-slate-600">{k}</dt><dd className="mt-1 text-3xl font-black"><Count value={v} /></dd></div>)}
        </dl>
        <ul>
          <li key={st} className={`${s.pop} flex items-center gap-3 border-b border-slate-200 bg-orange-50 px-5 py-3.5`}><div className="min-w-0 flex-1"><p className="font-black">Meera K.</p><p className="text-sm text-slate-700">Admission enquiry, to meet Mr. Bedi</p></div><Status>{label[st]}</Status></li>
          {rest.map(([n, p, h, x]) => <li key={n} className="flex items-center gap-3 border-b border-slate-100 px-5 py-3 last:border-0"><div className="min-w-0 flex-1"><p className="text-sm font-bold">{n}</p><p className="text-sm text-slate-600">{p}, {h}</p></div><Status>{x}</Status></li>)}
        </ul>
        <div className="flex min-h-[92px] flex-col items-start gap-2 bg-slate-100 px-5 py-4 lg:pr-[15.5rem]">
          <p aria-live="polite" className="text-sm font-semibold leading-6">{says[st]}</p>
          {st === 'done' && <button type="button" onClick={() => setSt('out')} className="min-h-[44px] rounded-full bg-slate-950 px-5 text-sm font-bold text-white hover:bg-slate-800">Check out visitor</button>}
          {(st === 'out' || st === 'no') && <button type="button" onClick={() => setSt('wait')} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white hover:bg-slate-800"><RotateCcw size={15} aria-hidden="true" /> Try it again</button>}
        </div>
      </div>
      <div className="mt-6 lg:absolute lg:-right-2 lg:bottom-0 lg:mt-0 lg:w-[232px] xl:-right-8">
        <Phone label="Host’s phone, sample data" className="text-slate-900">
          <p className="flex items-center gap-1.5 text-xs font-bold text-orange-800"><BellRing size={13} aria-hidden="true" /> {st === 'wait' ? 'Visitor waiting' : 'My Visitors'}</p>
          <div className="mt-2 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
            <p className="font-black">Meera K.</p><p className="text-sm leading-5 text-slate-600">Admission enquiry<br />Arrived 10:12 am</p>
            <div className="mt-3 grid gap-2">
              {st === 'wait' && <><button type="button" onClick={() => setSt('in')} className={`${btn} ${s.ring} bg-[#cc4a10] text-white hover:bg-[#b8400c]`}>Accept</button><button type="button" onClick={() => setSt('no')} className={`${btn} border border-slate-300 hover:bg-slate-50`}>Decline</button></>}
              {st === 'in' && <button type="button" onClick={() => setSt('meet')} className={`${btn} bg-[#cc4a10] text-white`}>Start Meeting</button>}
              {st === 'meet' && <button type="button" onClick={() => setSt('done')} className={`${btn} bg-[#cc4a10] text-white`}>Complete Meeting</button>}
              {['done', 'out', 'no'].includes(st) && <p className="text-sm font-bold text-slate-700">{st === 'no' ? 'You declined this visitor' : 'Meeting completed'}</p>}
            </div>
          </div>
        </Phone>
      </div>
    </div>
  );
}
