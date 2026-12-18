import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCheck, FileText, UserPlus } from 'lucide-react';
import PhoneChat from './PhoneChat';

// Hero animation: enquiry acknowledgement → personalised welcome → brochure PDF → delivered/read.
const script = [
  { id: 'n', kind: 'note', text: 'New enquiry from website · Aarav · B.Sc. Nursing' },
  { id: 'a', side: 'out', kind: 'text', text: 'Hi Aarav, thank you for your enquiry about B.Sc. Nursing at Greenfield College. Our admissions team has received it.', time: '10:02' },
  { id: 'w', side: 'out', kind: 'text', text: 'Welcome! Ms. Kaur, your admission counsellor, will call you today. Here is your programme brochure:', time: '10:02' },
  { id: 'd', side: 'out', kind: 'doc', file: 'BSc-Nursing-Brochure-2027.pdf', meta: '12 pages · PDF · 2.4 MB', time: '10:02' },
];
const finalState = script.map((m) => (m.side === 'out' ? { ...m, ticks: 3 } : m));

export default function HeroPhone() {
  const reduce = useReducedMotion();
  // Server HTML shows the finished conversation; the animation replays it after hydration.
  const [messages, setMessages] = useState(finalState);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduce) { setMessages(finalState); setTyping(false); return undefined; }
    let cancelled = false;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(() => !cancelled && fn(), ms));
    const run = () => {
      setMessages([script[0]]);
      let t = 700;
      script.slice(1).forEach((m, i) => {
        at(t, () => setTyping(true));
        t += 900;
        at(t, () => { setTyping(false); setMessages((list) => [...list, { ...m, ticks: 1 }]); });
        t += 500;
        at(t, () => setMessages((list) => list.map((x) => (x.id === m.id ? { ...x, ticks: 2 } : x))));
        t += i === 2 ? 900 : 300;
      });
      at(t + 400, () => setMessages((list) => list.map((x) => (x.side === 'out' ? { ...x, ticks: 3 } : x))));
      at(t + 5200, run);
    };
    at(2000, run);
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [reduce]);

  const float = (delay) => (reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay } });

  return (
    <div className="relative mx-auto w-full max-w-[480px] px-6 sm:px-12">
      <div aria-hidden="true" className="absolute inset-x-6 top-10 h-[70%] rounded-full bg-emerald-500/25 blur-3xl" />
      <PhoneChat messages={messages} typing={typing} label="Illustration: a college's WhatsApp chat acknowledging a B.Sc. Nursing enquiry, sending a personalised welcome message and the programme brochure PDF, marked as delivered and read." />
      <motion.div {...float(0)} className="absolute -left-2 top-36 hidden w-44 rounded-2xl border border-white/15 bg-white/95 p-3 text-slate-900 shadow-2xl sm:block">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-emerald-700"><UserPlus size={13} /> New enquiry</p>
        <p className="mt-1 text-xs font-semibold leading-5">B.Sc. Nursing · website form</p>
      </motion.div>
      <motion.div {...float(1.4)} className="absolute -right-3 top-[52%] hidden w-48 rounded-2xl border border-white/15 bg-white/95 p-3 text-slate-900 shadow-2xl sm:block">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-amber-700"><FileText size={13} /> Brochure matched</p>
        <p className="mt-1 text-xs font-semibold leading-5">Programme → BSc-Nursing PDF</p>
      </motion.div>
      <motion.div {...float(2.6)} className="absolute bottom-16 -left-2 hidden w-44 rounded-2xl border border-white/15 bg-white/95 p-3 text-slate-900 shadow-2xl sm:block">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-sky-700"><CheckCheck size={13} /> Delivered · read</p>
        <p className="mt-1 text-xs font-semibold leading-5">Logged in the CRM timeline</p>
      </motion.div>
    </div>
  );
}
