import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCheck, FileText, Lock, Phone, Video, ChevronLeft } from 'lucide-react';

// Illustrative WhatsApp-style chat on a phone frame. Sample data only.
// messages: [{ id, side: 'in'|'out', kind: 'text'|'doc'|'note', text, file, meta, time, ticks: 0|1|2|3 }]
// ticks: 1 sent, 2 delivered, 3 read.
export function Ticks({ n }) {
  if (!n) return null;
  if (n === 1) return <Check size={14} className="text-slate-400" aria-label="Sent" />;
  return <CheckCheck size={14} className={n === 3 ? 'text-sky-500' : 'text-slate-400'} aria-label={n === 3 ? 'Read' : 'Delivered'} />;
}

function Bubble({ m }) {
  if (m.kind === 'note') {
    return <div className="mx-auto my-1 max-w-[88%] rounded-lg bg-amber-50 px-3 py-1.5 text-center text-[10.5px] font-semibold leading-4 text-amber-900 shadow-sm">{m.text}</div>;
  }
  const out = m.side === 'out';
  return (
    <div className={`flex ${out ? 'justify-end' : 'justify-start'}`}>
      <div className={`relative max-w-[84%] rounded-xl px-2.5 py-1.5 text-[12.5px] leading-[1.35rem] text-slate-800 shadow-sm ${out ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-white'}`}>
        {m.kind === 'doc' ? (
          <div className="mb-1 flex items-center gap-2.5 rounded-lg bg-black/5 p-2">
            <span className="flex h-9 w-8 shrink-0 items-center justify-center rounded bg-red-500 text-[8px] font-black text-white">PDF</span>
            <span className="min-w-0"><b className="block truncate text-[11.5px] leading-4">{m.file}</b><small className="block text-[10px] leading-4 text-slate-500">{m.meta}</small></span>
            <FileText size={16} className="ml-auto shrink-0 text-slate-400" aria-hidden="true" />
          </div>
        ) : null}
        {m.text ? <p className="whitespace-pre-line">{m.text}</p> : null}
        <span className="float-right -mb-1 ml-2 mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">{m.time}{out && <Ticks n={m.ticks} />}</span>
      </div>
    </div>
  );
}

export default function PhoneChat({ title = 'Greenfield College Admissions', subtitle = 'Verified business account · sample', messages, typing = false, className = '', label }) {
  return (
    <div className={`relative mx-auto w-full max-w-[300px] ${className}`} role="img" aria-label={label}>
      <div className="rounded-[2.6rem] border border-white/15 bg-gradient-to-b from-slate-700 to-slate-900 p-[9px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.65)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-[#efeae2]">
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex items-center justify-between bg-[#075e54] px-4 pb-1 pt-2.5 text-[10px] font-semibold text-white/90"><span>9:41</span><span>5G ▮▮▮</span></div>
          <div className="flex items-center gap-2 bg-[#075e54] px-2.5 pb-2.5 pt-1 text-white">
            <ChevronLeft size={18} aria-hidden="true" />
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-xs font-black text-slate-900">GC</span>
            <span className="min-w-0 flex-1"><b className="block truncate text-[12.5px] leading-4">{title}</b><small className="block truncate text-[10px] leading-4 text-white/75">{typing ? 'typing…' : subtitle}</small></span>
            <Video size={16} aria-hidden="true" /><Phone size={15} aria-hidden="true" />
          </div>
          <div className="flex h-[440px] flex-col justify-end gap-1.5 overflow-hidden px-2.5 py-3 [background-image:radial-gradient(rgba(0,0,0,.035)_1px,transparent_1px)] [background-size:14px_14px]">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  <Bubble m={m} />
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && <div className="flex"><div className="flex gap-1 rounded-xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${i * 120}ms` }} />)}</div></div>}
          </div>
          <div className="flex items-center gap-2 bg-[#efeae2] px-2.5 pb-4 pt-1" aria-hidden="true">
            <div className="h-8 flex-1 rounded-full bg-white" /><span className="h-8 w-8 rounded-full bg-[#00a884]" />
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold text-slate-400"><Lock size={11} aria-hidden="true" />Illustration with fictional sample data. No real messages are sent.</p>
    </div>
  );
}
