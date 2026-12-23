import { Pause, Play } from 'lucide-react';
import { usePlayThrough } from '../invigilation/ui';
import { journey, lanes } from '../../data/visitorManagement';
import { Pass } from './parts';
import s from '../../styles/Visitor.module.css';

// Eleven steps. The pass fills in as the visit moves along, and three lanes show whose screen is active.
export default function Journey() {
  const { step, playing, go, toggle } = usePlayThrough(journey.length, 2200);
  const now = journey[step];
  const status = step >= 9 ? 'Checked out' : step === 7 ? 'In meeting' : step === 8 ? 'Meeting done' : step >= 4 ? 'Inside' : step >= 1 ? 'Waiting' : '';
  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
      <ol className="order-2 lg:order-1">
        {journey.map((x, i) => {
          const on = i === step;
          return (
            <li key={x.t} className="relative pl-12">
              {i < journey.length - 1 && <span aria-hidden="true" className={`absolute left-[15px] top-8 h-full w-0.5 ${i < step ? 'bg-orange-500' : 'bg-white/20'}`} />}
              <span aria-hidden="true" className={`absolute left-0 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-black ${i <= step ? 'bg-[#cc4a10] text-white' : 'bg-slate-800 text-slate-300'} ${on ? s.ring : ''}`}>{i + 1}</span>
              <button type="button" onClick={() => go(i)} aria-current={on ? 'step' : undefined} className="flex min-h-[48px] w-full items-center justify-between gap-3 text-left"><h3 className={`text-lg font-black ${on ? 'text-white' : 'text-slate-300 hover:text-white'}`}>{x.t}</h3><span className="shrink-0 text-xs font-bold text-orange-300">{lanes[x.who]}</span></button>
              <p className={`pb-4 pr-4 leading-7 ${on ? 'text-slate-200' : 'text-slate-400'}`}>{x.text}</p>
            </li>
          );
        })}
      </ol>
      <div className="order-1 self-start lg:sticky lg:top-28 lg:order-2">
        <button type="button" onClick={toggle} className="mb-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-orange-50">{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {playing ? 'Pause' : 'Play the visit'}</button>
        <Pass name={step >= 1 && 'Meera K.'} no={step >= 1 && 'VST-2026-000418'} purpose={step >= 1 && 'Admission enquiry'} host={step >= 3 && 'Mr. Bedi, counsellor'} date={step >= 5 && '14 July 2026, 10:15 am'} status={status} />
        <div className="mt-6 grid grid-cols-3 gap-2" aria-live="polite">
          {Object.entries(lanes).map(([k, v]) => {
            const on = k === now.who;
            return <div key={k} className={`min-h-[118px] rounded-2xl p-3 ${on ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-300'}`}><p className={`text-xs font-bold ${on ? 'text-orange-800' : ''}`}>{v}</p>{on ? <div key={step} className={s.pop}><p className="mt-1.5 text-sm font-black leading-5 [overflow-wrap:anywhere]">{now.screen}</p><p className="mt-1 text-xs leading-4 text-slate-700">{now.line}</p></div> : <p className="mt-1.5 text-xs leading-4">Nothing to do now</p>}</div>;
          })}
        </div>
        <p className="mt-3 text-sm text-slate-400">Sample data. Green Valley School and its visitors are fictional.</p>
      </div>
    </div>
  );
}
