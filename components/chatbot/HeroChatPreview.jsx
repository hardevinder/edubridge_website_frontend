import { useEffect, useRef, useState } from 'react';
import { Bot, CalendarCheck2, CheckCircle2, Headset, UserRound } from 'lucide-react';

// Auto-playing preview of an admission enquiry being handled. Decorative (aria-hidden
// content is mirrored by a visually-hidden summary), pauses off-screen, and shows the
// whole conversation at once when the visitor prefers reduced motion.
const SCRIPT = [
  { from: 'visitor', text: 'Hi, are admissions open for B.Sc. Computer Science?' },
  { from: 'bot', text: 'Yes! Admissions for 2027–28 are open. You need 10+2 with Mathematics. Would you like to visit the campus?' },
  { from: 'visitor', text: 'Yes, this Saturday if possible.' },
  { from: 'bot', text: 'Saturday 11:00 am is available. I’ve sent your request to the admission team.', card: true },
  { from: 'visitor', text: 'Can I speak to a counsellor about hostel?' },
  { from: 'system', text: 'Simran from admissions joined the chat' },
  { from: 'agent', text: 'Hello! I’m Simran. Happy to help with hostel options.' },
];

export default function HeroChatPreview({ compact = false }) {
  const [shown, setShown] = useState(2);
  const [typing, setTyping] = useState(false);
  const box = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(SCRIPT.length); return undefined; }
    let visible = false;
    let step = 2;
    let timer;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 });
    if (box.current) io.observe(box.current);
    const tick = () => {
      if (!visible || document.hidden) { timer = setTimeout(tick, 600); return; }
      if (step >= SCRIPT.length) { step = 1; setShown(1); timer = setTimeout(tick, 1400); return; }
      const next = SCRIPT[step];
      if (next.from === 'bot' || next.from === 'agent') {
        setTyping(true);
        timer = setTimeout(() => { setTyping(false); step += 1; setShown(step); timer = setTimeout(tick, 1700); }, 1100);
      } else {
        step += 1; setShown(step); timer = setTimeout(tick, next.from === 'system' ? 900 : 1300);
      }
    };
    timer = setTimeout(tick, 1500);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown, typing]);

  return (
    <div ref={box} className="relative mx-auto w-full max-w-md">
      <p className="sr-only">Example conversation: a student asks whether B.Sc. Computer Science admissions are open, the AI assistant answers and books a Saturday campus visit request, and a human counsellor joins the chat to discuss hostel options.</p>
      <div aria-hidden="true" className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-white shadow-2xl shadow-indigo-950/40">
        <div className="flex items-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"><Bot size={18} /></span>
          <div className="min-w-0"><p className="truncate text-sm font-black">Northvale College Assistant</p><p className="text-[11px] text-orange-50">AI assistant · replies instantly</p></div>
        </div>
        <div ref={list} className={`${compact ? 'h-[330px]' : 'h-[380px]'} space-y-3 overflow-hidden bg-slate-50 px-4 py-4`}>
          {SCRIPT.slice(0, shown).map((m, i) => <Line key={i} m={m} />)}
          {typing && <div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white"><Bot size={13} /></span><span className="eb-typing rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm"><i /><i /><i /></span></div>}
        </div>
        <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-4 py-3">
          <span className="flex-1 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600">Ask about admissions, courses, visits…</span>
          <span className="flex items-center gap-1 rounded-lg border border-indigo-200 px-2 py-1.5 text-[11px] font-bold text-indigo-700"><Headset size={12} /> Human</span>
        </div>
      </div>
      {!compact && (
        <div aria-hidden="true" className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-white/15 bg-slate-950/90 px-4 py-3 text-white shadow-xl backdrop-blur sm:block">
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-orange-300">New lead</p>
          <p className="mt-1 text-sm font-bold">B.Sc. CS · campus visit Sat 11:00</p>
        </div>
      )}
    </div>
  );
}

function Line({ m }) {
  if (m.from === 'system') return <p className="eb-msg-in mx-auto w-fit rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">{m.text}</p>;
  if (m.from === 'visitor') return <div className="eb-msg-in flex justify-end"><p className="max-w-[82%] rounded-2xl rounded-tr-sm bg-indigo-700 px-3.5 py-2.5 text-[13px] leading-5 text-white">{m.text}</p></div>;
  const agent = m.from === 'agent';
  return (
    <div className="eb-msg-in flex items-start gap-2">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${agent ? 'bg-emerald-600' : 'bg-orange-500'}`}>{agent ? <UserRound size={13} /> : <Bot size={13} />}</span>
      <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[13px] leading-5 text-slate-700 shadow-sm">
        {m.text}
        {m.card && <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800"><CalendarCheck2 size={13} /> Visit request · awaiting confirmation <CheckCircle2 size={12} /></p>}
      </div>
    </div>
  );
}
