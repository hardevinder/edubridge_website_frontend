import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BellRing, Pause, Play } from 'lucide-react';
import { Phone, SampleTag, StatusTag, usePlayThrough } from './ui';

function PlayButton({ playing, toggle, dark }) {
  return <button type="button" onClick={toggle} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-bold ${dark ? 'bg-white text-slate-950 hover:bg-slate-200' : 'bg-slate-950 text-white hover:bg-slate-800'}`}>{playing ? <Pause size={15} /> : <Play size={15} />} {playing ? 'Pause' : 'Play the steps'}</button>;
}

function StepList({ steps, flow }) {
  return (
    <ol className="grid gap-1">
      {steps.map((x, i) => (
        <li key={x.title}><button type="button" aria-current={flow.step === i ? 'step' : undefined} onClick={() => flow.go(i)} className={`grid w-full grid-cols-[2.25rem_1fr] gap-3 rounded-2xl p-3 text-left transition ${flow.step === i ? 'bg-orange-50' : 'hover:bg-slate-50'}`}>
          <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black ${i <= flow.step ? 'bg-[#cc4a10] text-white' : 'bg-slate-100 text-slate-600'}`}>{i + 1}</span>
          <span><b className="flex flex-wrap items-center gap-2 text-slate-950">{x.title}<StatusTag status={x.status} /></b><span className="mt-0.5 block text-sm leading-6 text-slate-600">{x.text}</span></span>
        </button></li>
      ))}
    </ol>
  );
}

const notices = [
  { title: 'Duty saved', status: 'live', text: 'The teacher gets a push notification at once.', push: ['Invigilation Duty Assigned', 'Half-Yearly: main invigilation duty in Room 204 tomorrow.'], to: 'Ms. Rao, teacher' },
  { title: 'Plan published', status: 'live', text: 'Each student gets their hall and seat number.', push: ['Exam Seat Assigned', 'Physics: Room 204, Seat B-03, tomorrow.'], to: 'Kabir, Class 12' },
  { title: 'Evening before', status: 'planned', text: 'A reminder with reporting time and an acknowledge button.', push: ['Tomorrow’s Examination Duty', 'Examination: Physics\nHall: Room 204\nReporting time: 8:30 AM\nExamination: 9:00 AM – 12:00 PM\n\nPlease acknowledge your assigned duty.'], to: 'Ms. Rao, teacher', ack: true },
  { title: 'Attendance submitted', status: 'live', text: 'The student is told how they were marked.', push: ['Exam Attendance Updated', 'Physics attendance marked PRESENT.'], to: 'Kabir, Class 12' },
];

export function NotificationFlow() {
  const flow = usePlayThrough(notices.length, 2600);
  const n = notices[flow.step];
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_290px]">
      <div><StepList steps={notices} flow={flow} /><div className="mt-4"><PlayButton {...flow} /></div></div>
      <Phone label="Phone showing a sample notification">
        <div className="flex min-h-[300px] flex-col rounded-3xl bg-gradient-to-b from-slate-800 to-slate-600 p-3" aria-live="polite">
          <p className="py-4 text-center text-4xl font-light tabular-nums text-white">8:12</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={flow.step} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="rounded-2xl bg-white p-3 shadow-lg">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600"><BellRing size={12} className="text-orange-700" /> EduBridge</p>
              <p className="mt-1 text-sm font-black text-slate-950">{n.push[0]}</p>
              <p className="mt-0.5 whitespace-pre-line text-[13px] leading-5 text-slate-700">{n.push[1]}</p>
              {n.ack && <span className="mt-2 block rounded-xl bg-[#cc4a10] py-2 text-center text-xs font-bold text-white">Acknowledge duty</span>}
            </motion.div>
          </AnimatePresence>
          <p className="mt-auto pt-3 text-center text-[11px] font-semibold text-slate-200">To {n.to}. {n.status === 'planned' ? 'Concept, sample data' : 'Sample data'}</p>
        </div>
      </Phone>
    </div>
  );
}

const swap = [
  { title: 'The teacher declines, with a reason', status: 'live', text: 'Ms. Kapoor cannot attend Room 207. The examination team sees who, where and why.' },
  { title: 'Eligible teachers are compared', status: 'setup', text: 'Overlapping duties are ruled out. Mr. Sethi has the fewest earlier duties of those who fit.' },
  { title: 'The examination team approves', status: 'live', text: 'Someone chooses the replacement. The clash check runs again when it is saved.' },
  { title: 'The new invigilator is told', status: 'live', text: 'Mr. Sethi gets the duty on his phone, and the change stays in the audit log.' },
];

export function ReplacementFlow() {
  const flow = usePlayThrough(swap.length, 2400);
  const done = flow.step >= 2;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div><StepList steps={swap} flow={flow} /><div className="mt-4"><PlayButton {...flow} /></div></div>
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2"><p className="mr-auto font-black text-slate-950">Room 207, Accountancy, 9:00 AM</p><SampleTag /></div>
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="rounded-2xl bg-rose-50 p-4"><p className="font-black text-slate-950">Ms. Kapoor</p><p className="mt-1 text-sm font-semibold leading-5 text-rose-900">Declined: medical appointment</p></div>
          <ArrowRight className={`transition-colors ${done ? 'text-emerald-700' : 'text-slate-300'}`} aria-hidden="true" />
          <div className={`rounded-2xl p-4 transition-colors ${done ? 'bg-emerald-50' : 'border border-dashed border-slate-300'}`}><p className="font-black text-slate-950">{done ? 'Mr. Sethi' : 'Hall open'}</p><p className={`mt-1 text-sm font-semibold leading-5 ${done ? 'text-emerald-900' : 'text-slate-600'}`}>{flow.step === 3 ? 'Notified on his phone' : done ? 'Approved, no clash' : 'Needs an invigilator'}</p></div>
        </div>
        <ul className={`mt-5 divide-y divide-slate-100 rounded-2xl px-3 transition-colors ${flow.step === 1 ? 'bg-orange-50' : ''}`}>
          {[['Mr. Sethi', 'Free, teaches History, 2 earlier duties', 'Best fit'], ['Ms. Dutta', 'Free, teaches Physics, 3 earlier duties', 'Fits'], ['Mr. Khan', 'Already in Hall B, 9:00 AM', 'Overlap']].map(([n, t, tag]) => (
            <li key={n} className="flex items-center gap-3 py-2.5 text-sm"><span className="flex-1 leading-5"><b className="block text-slate-950">{n}</b><span className="text-slate-600">{t}</span></span><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${tag === 'Overlap' ? 'bg-rose-100 text-rose-900' : tag === 'Best fit' ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-700'}`}>{tag}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
