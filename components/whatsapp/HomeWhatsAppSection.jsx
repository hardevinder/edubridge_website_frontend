import Link from 'next/link';
import { ArrowRight, BellRing, FileText, Megaphone, MessageCircle } from 'lucide-react';
import Reveal from '../home/Reveal';
import PhoneChat from './PhoneChat';

const sample = [
  { id: 'n', kind: 'note', text: 'New enquiry · Riya · MBA' },
  { id: 'w', side: 'out', kind: 'text', text: 'Hi Riya, thank you for your interest in the MBA programme. Here is your brochure:', time: '11:20', ticks: 3 },
  { id: 'd', side: 'out', kind: 'doc', file: 'MBA-Programme-Brochure-2027.pdf', meta: '14 pages · PDF', time: '11:20', ticks: 3 },
];

const points = [
  [BellRing, 'Instant enquiry acknowledgement'],
  [FileText, 'Programme-specific brochures'],
  [Megaphone, 'Segmented admission campaigns'],
];

export default function HomeWhatsAppSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#062a22] via-[#0b1330] to-[#0b1330] py-16 text-white md:py-24" aria-labelledby="home-wa-title">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(16,185,129,.28),transparent_38%),radial-gradient(circle_at_90%_90%,rgba(245,158,11,.18),transparent_40%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-emerald-300"><MessageCircle size={14} aria-hidden="true" /> New · WhatsApp Admission Marketing</span>
          <h2 id="home-wa-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Reply to every admission enquiry on WhatsApp, automatically.</h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">EduBridge Admissions CRM connects to your WhatsApp Business API account to welcome new enquiries by name, send the right programme brochure and run targeted campaigns, with every reply saved against the enquiry.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {points.map(([Icon, t]) => <li key={t} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-bold text-slate-100"><Icon size={19} className="mb-2 text-emerald-300" aria-hidden="true" />{t}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/whatsapp-admission-marketing" className="btn-primary">Explore WhatsApp marketing for schools &amp; colleges <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href="/whatsapp-admission-marketing#try" className="btn-secondary-dark">Try the interactive demo</Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} y={40} className="min-w-0"><PhoneChat messages={sample} className="max-w-[280px]" label="Illustration: a college WhatsApp chat welcoming an MBA enquiry and sending the programme brochure PDF." /></Reveal>
      </div>
    </section>
  );
}
