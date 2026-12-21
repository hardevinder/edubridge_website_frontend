import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { openDemo, track } from '../../utils/track';

// Official contact numbers for the timetable landing pages.
export const TT_PHONE = '+919622117934';
export const TT_PHONE_LABEL = '+91 96221 17934';
export const TT_WHATSAPP = '917006491925';
export const TT_WHATSAPP_LABEL = '+91 70064 91925';

export function whatsappLink(message) {
  return `https://wa.me/${TT_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// Demo / call / WhatsApp / contact block. `source` tags analytics events, `tone` switches accent colour.
export default function TimetableContact({ source, heading, text, whatsappMessage, tone = 'orange' }) {
  const accent = tone === 'indigo' ? 'text-indigo-300' : 'text-orange-300';
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-20" aria-labelledby={`${source}-contact-title`}>
      <div className="hx-aurora hx-aurora-soft opacity-30" aria-hidden="true"><i /><i /><i /></div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className={`text-xs font-black uppercase tracking-[.18em] ${accent}`}>Talk to the EduBridge team</p>
          <h2 id={`${source}-contact-title`} className="mt-3 text-3xl font-black tracking-tight md:text-4xl">{heading}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={() => { track('cta_click', { cta: `${source}_demo` }); openDemo(source); }} className="btn-primary hx-btn-glow">
              <CalendarCheck size={18} /> Book a demo
            </button>
            <Link href="/contact" onClick={() => track('cta_click', { cta: `${source}_contact` })} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              Contact us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <a href={`tel:${TT_PHONE}`} onClick={() => track('phone_click', { source })} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.06] p-5 transition hover:bg-white/10">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white"><Phone size={20} /></span>
            <span><small className="block text-xs font-bold uppercase tracking-wider text-slate-400">Call us</small><b className="text-lg">{TT_PHONE_LABEL}</b></span>
          </a>
          <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source })} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.06] p-5 transition hover:bg-white/10">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white"><MessageCircle size={20} /></span>
            <span><small className="block text-xs font-bold uppercase tracking-wider text-slate-400">WhatsApp</small><b className="text-lg">{TT_WHATSAPP_LABEL}</b></span>
          </a>
        </div>
      </div>
    </section>
  );
}
