import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, Bus, CalendarCheck, ClipboardList, Copy, FileText, Landmark, Mail, MapPin, MessageSquareText, MonitorPlay, Phone, Smartphone, Sparkles, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RequestDemoForm from '../components/RequestDemoForm';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import SEOHead from '../components/SEOHead';
import SocialLinks from '../components/SocialLinks';

const EMAIL = 'info@edubridgeerp.in';
const PHONE = '+91 94178 73297';
const ADDRESS = 'NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73, SAS Nagar, Mohali 160055';
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const steps = [
  { icon: MessageSquareText, title: 'You tell us how you work', text: 'Institution type, size and the modules or problems you want to focus on.' },
  { icon: CalendarCheck, title: 'We plan a tailored demo', text: 'Our team reaches out to fix a convenient time and shape the walkthrough.' },
  { icon: MonitorPlay, title: 'Live walkthrough', text: 'See your own workflows — web, admin and branded mobile apps — not a generic slideshow.' },
];

const topics = [
  [BookOpen, 'Academics & LMS'], [ClipboardList, 'Exams & report cards'], [Landmark, 'Fees & finance'], [Bus, 'Transport & tracking'],
  [Users, 'HR & payroll'], [Sparkles, 'AI tools'], [Smartphone, 'Branded mobile apps'], [FileText, 'Admissions CRM'],
];

const explore = [
  ['Features', '/features', 'Every capability in one place'],
  ['Pricing', '/pricing', 'Simple per-student pricing'],
  ['Case Studies', '/case-studies', 'Real workflows, end to end'],
  ['Mobile Apps', '/branded-mobile-apps-for-schools-colleges', 'Your school’s own app'],
];

function NextSteps() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setActive((v) => (v + 1) % steps.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-orange-500/25 to-sky-500/10 blur-3xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur md:p-7">
        <p className="text-xs font-black uppercase tracking-[.18em] text-orange-300">What happens next</p>
        <div className="relative mt-6">
          <span className="absolute bottom-5 left-[21px] top-5 w-px bg-white/10" />
          <motion.span className="absolute left-[21px] top-5 w-px bg-gradient-to-b from-orange-400 to-amber-300" animate={{ height: `${(active / (steps.length - 1)) * 82}%` }} transition={{ duration: 0.6 }} />
          <ol className="relative space-y-5">
          {steps.map(({ icon: Icon, title, text }, k) => {
            const on = k <= active;
            return (
              <li key={title} className="relative flex gap-4">
                <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition duration-500 ${on ? 'bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/30' : 'bg-slate-800 text-slate-500'}`}>
                  <Icon size={19} />
                  {k === active && !reduce && <span className="absolute inset-0 animate-ping rounded-2xl bg-orange-400/30" />}
                </span>
                <div className={`transition duration-500 ${on ? 'opacity-100' : 'opacity-50'}`}>
                  <p className="text-[11px] font-black uppercase tracking-[.16em] text-slate-500">Step {k + 1}</p>
                  <p className="mt-0.5 font-bold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
                </div>
              </li>
            );
          })}
          </ol>
        </div>
        <a href="#demo-form" className="mt-7 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-black text-slate-950 transition hover:bg-orange-100">Start with step 1 <ArrowRight size={16} /></a>
      </div>
    </div>
  );
}

function ContactCard({ icon: Icon, label, value, href, action, onCopy, copied }) {
  return (
    <div className="group relative flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-900/5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/20"><Icon size={20} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-[.16em] text-slate-500">{label}</p>
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="mt-0.5 block font-bold leading-6 text-slate-900 [overflow-wrap:anywhere] after:absolute after:inset-0 hover:text-orange-700">{value}</a>
        {action && <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-orange-700">{action} <ArrowUpRight size={13} /></span>}
      </div>
      {onCopy && (
        <button type="button" onClick={onCopy} className="relative z-10 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-500 transition hover:border-orange-200 hover:text-orange-700" aria-label={`Copy ${label.toLowerCase()}`}>
          {copied ? 'Copied' : <Copy size={14} />}
        </button>
      )}
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState('');
  const copy = (key, text) => {
    navigator.clipboard?.writeText(text).then(() => { setCopied(key); setTimeout(() => setCopied(''), 1600); }).catch(() => {});
  };

  return (
    <div className="bg-white">
      <SEOHead title="Request an EduBridge ERP Demo" description="Request a personalized EduBridge ERP demo for your school, college or multi-campus institution. Explore AI-powered modules and branded iOS & Android apps." path="/contact" />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute -left-32 -top-20 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.15fr_.85fr]">
            <motion.div initial={{ y: 18 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
              <span className="brand-kicker brand-kicker-dark"><Sparkles size={14} className="mr-2" />Personalized product demo</span>
              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">Show us how your institution works. <span className="gradient-text">We’ll show you how EduBridge can fit.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">For schools, colleges and multi-campus institutions. We can focus on academics, fees, exams, transport, HR, AI, mobile apps or your complete workflow.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#demo-form" className="btn-primary">Request a demo <ArrowRight size={17} /></a>
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="btn-secondary-dark gap-2"><Phone size={16} /> Call {PHONE}</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white"><Mail size={15} className="text-orange-300" />{EMAIL}</a>
                <a href={MAPS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white"><MapPin size={15} className="text-orange-300" />Mohali, Punjab</a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
              <NextSteps />
            </motion.div>
          </div>
        </section>

        {/* Form + details */}
        <section className="relative bg-slate-50 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr]">
            <div className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div>
                <span className="brand-kicker">Talk to EduBridge</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Reach us the way that suits you</h2>
                <p className="mt-3 leading-7 text-slate-600">Share your institution type, approximate requirements and the modules you want to see.</p>
              </div>
              <div className="space-y-3">
                <ContactCard icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} onCopy={() => copy('email', EMAIL)} copied={copied === 'email'} />
                <ContactCard icon={Phone} label="Phone" value={PHONE} href={`tel:${PHONE.replace(/\s/g, '')}`} onCopy={() => copy('phone', PHONE)} copied={copied === 'phone'} />
                <ContactCard icon={MapPin} label="Office" value={ADDRESS} href={MAPS} action="Open in Google Maps" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-950">Follow EduBridge ERP</h3>
                <SocialLinks variant="light" className="mt-3" />
              </div>
              <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white">
                <p className="text-xs font-black uppercase tracking-[.18em] text-orange-300">Popular demo topics</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {topics.map(([Icon, t]) => (
                    <span key={t} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-300"><Icon size={15} className="shrink-0 text-orange-300" />{t}</span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-5 text-slate-500">Mention any of these in your message and we’ll build the demo around them.</p>
              </div>
            </div>

            <div id="demo-form" className="relative order-first scroll-mt-28 lg:order-none">
              <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-br from-orange-400 via-amber-300 to-sky-300 opacity-40 blur-md" />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                <div className="flex items-center gap-4 border-b border-slate-100 bg-gradient-to-r from-orange-50 to-white px-6 py-5 md:px-8">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-orange-300"><CalendarCheck size={20} /></span>
                  <div>
                    <h2 className="text-xl font-black text-slate-950 md:text-2xl">Request a personalized demo</h2>
                    <p className="text-sm text-slate-500">Takes about a minute — most fields are optional.</p>
                  </div>
                </div>
                <RequestDemoForm />
              </div>
            </div>
          </div>
        </section>

        {/* Explore first */}
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-black tracking-tight text-slate-950 md:text-3xl">Prefer to explore first?</h2>
              <Link href="/modules" className="inline-flex items-center gap-1 text-sm font-black text-orange-600">Browse all modules <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {explore.map(([t, href, d]) => (
                <Link key={href} href={href} className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-900/5">
                  <p className="flex items-center justify-between font-black text-slate-950">{t}<ArrowUpRight size={18} className="text-slate-300 transition group-hover:text-orange-500" /></p>
                  <p className="mt-1 text-sm text-slate-500">{d}</p>
                </Link>
              ))}
            </div>
            <BrochurePairCTA location="contact_page" compact className="mt-8" heading="Read a brochure before your demo" text="Free 20-page PDFs for schools and for colleges, so your team can shortlist what to see in the demo. No sign-up needed." />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
