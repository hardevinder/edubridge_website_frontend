import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, Loader2, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import PhoneChat from './PhoneChat';
import { programmes } from '../../data/whatsappMarketing';
import { track } from '../../utils/track';

// Client-side simulation only: nothing is sent or stored, and no network request is made.
const steps = ['Enquiry received in the CRM', 'Programme brochure selected', 'Personalised welcome message generated', 'PDF brochure attached', 'Delivery confirmed and logged'];
const clean = (s) => s.replace(/[^\p{L}\p{M} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);

const idle = [{ id: 'hint', kind: 'note', text: 'Enter a fictional name, choose a programme and press “Run simulation”.' }];

export default function AutomationSimulator() {
  const [name, setName] = useState('');
  const [programme, setProgramme] = useState(programmes[0].id);
  const [step, setStep] = useState(-1); // -1 idle, 0..4 running, 5 done
  const [messages, setMessages] = useState(idle);
  const [typing, setTyping] = useState(false);
  const timers = useRef([]);
  const live = useRef(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStep(-1); setTyping(false); setMessages(idle);
  };

  const run = (e) => {
    e.preventDefault();
    const student = clean(name) || 'Student';
    const p = programmes.find((x) => x.id === programme);
    reset();
    track('wa_demo_start', { programme: p.name });
    const fast = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const gap = fast ? 120 : 1100;
    const at = (n, fn) => timers.current.push(setTimeout(fn, n * gap));
    const first = student.split(' ')[0];
    setStep(0);
    setMessages([{ id: 'n', kind: 'note', text: `New enquiry · ${student} · ${p.name} · sample` }]);
    at(1, () => { setStep(1); setMessages((m) => [...m, { id: 'b', kind: 'note', text: `Programme matched → ${p.file}` }]); });
    at(2, () => setTyping(true));
    at(2.8, () => { setTyping(false); setStep(2); setMessages((m) => [...m, { id: 'w', side: 'out', kind: 'text', text: `Hi ${first}, thank you for your interest in ${p.name} at Greenfield College. ${p.counsellor}, your admission counsellor, will contact you soon.`, time: '10:15', ticks: 1 }]); });
    at(3.8, () => { setStep(3); setMessages((m) => [...m, { id: 'd', side: 'out', kind: 'doc', file: p.file, meta: `${p.pages} pages · PDF · ${p.size}`, text: `Your ${p.name} brochure covers ${p.highlight}.`, time: '10:15', ticks: 1 }]); });
    at(4.8, () => setMessages((m) => m.map((x) => (x.side === 'out' ? { ...x, ticks: 2 } : x))));
    at(5.6, () => {
      setStep(5);
      setMessages((m) => [...m.map((x) => (x.side === 'out' ? { ...x, ticks: 3 } : x)), { id: 'ok', kind: 'note', text: 'Delivered and read · saved to the enquiry timeline (simulated)' }]);
      track('wa_demo_complete', { programme: p.name });
      live.current?.focus();
    });
  };

  const running = step >= 0 && step < 5;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        <form onSubmit={run} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 md:p-7" aria-describedby="sim-note">
          <p id="sim-note" className="flex items-start gap-2 rounded-2xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-900"><ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden="true" />Interactive demonstration. It runs only in your browser: no WhatsApp message is sent and nothing you type is saved or submitted.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sim-name" className="text-sm font-bold text-slate-800">Fictional student name</label>
              <input id="sim-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} autoComplete="off" placeholder="e.g. Aarav" className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-100" />
            </div>
            <div>
              <label htmlFor="sim-programme" className="text-sm font-bold text-slate-800">Programme</label>
              <select id="sim-programme" value={programme} onChange={(e) => setProgramme(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100">
                {programmes.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" disabled={running} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 disabled:opacity-60">
              {running ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}{running ? 'Simulating…' : 'Run simulation'}
            </button>
            {step >= 0 && <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"><RotateCcw size={16} aria-hidden="true" /> Reset</button>}
          </div>
        </form>

        <ol className="mt-6 grid gap-2.5" aria-label="Simulation progress">
          {steps.map((s, i) => {
            const done = step > i || step === 5, active = step === i && step < 5;
            return (
              <li key={s} className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${done ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : active ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-slate-200 bg-white text-slate-500'}`}>
                {done ? <CheckCircle2 size={18} className="shrink-0 text-emerald-600" aria-hidden="true" /> : active ? <Loader2 size={18} className="shrink-0 animate-spin text-amber-600" aria-hidden="true" /> : <Circle size={18} className="shrink-0" aria-hidden="true" />}
                <span><span className="sr-only">{done ? 'Done: ' : active ? 'In progress: ' : 'Pending: '}</span>{s}</span>
              </li>
            );
          })}
        </ol>
        <p ref={live} tabIndex={-1} role="status" aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm font-semibold text-emerald-800 outline-none">
          {step === 5 ? 'Simulation complete: the personalised message and brochure were “delivered” in this demo.' : ''}
        </p>
      </div>
      <PhoneChat messages={messages} typing={typing} label="Simulated WhatsApp conversation showing the result of the interactive demonstration." />
    </div>
  );
}
