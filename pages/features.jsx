import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, BookOpen, Building2, Bus, CheckCircle2, ClipboardList, Cpu, GraduationCap, Landmark,
  Layers3, MessagesSquare, ShieldCheck, Smartphone, Sparkles, UserPlus, Users, Warehouse,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import ModuleCatalog from '../components/ModuleCatalog';
import RoleCatalog from '../components/RoleCatalog';
import SEOHead from '../components/SEOHead';
import { moduleCategories, modules } from '../data/moduleCatalog';
import { roles } from '../data/roleCatalog';

const catIcons = {
  platform: Building2, academics: BookOpen, exams: ClipboardList, students: GraduationCap, admissions: UserPlus,
  finance: Landmark, hr: Users, transport: Bus, operations: Warehouse, communication: MessagesSquare, 'ai-apps': Sparkles,
};

const pillars = [
  [Cpu, 'AI-assisted', 'Generate, improve, evaluate and surface useful insights while keeping educators in control.'],
  [Layers3, 'Connected modules', 'Student, staff, examination, finance, academic and operational data flows across one platform.'],
  [ShieldCheck, 'Role-aware access', 'Give each user the screens and actions appropriate to their institutional role.'],
  [Smartphone, 'Web + Mobile', 'Role-based web experiences plus institution-branded iOS & Android apps.'],
];

const stats = [
  [String(modules.length), 'modules'],
  [String(roles.length), 'role workspaces'],
  [String(moduleCategories.length), 'connected areas'],
  ['3', 'platforms: Web, iOS, Android'],
];


function Hub() {
  const reduce = useReducedMotion();
  const n = moduleCategories.length;
  const spin = reduce ? undefined : { rotate: 360 };
  const counter = reduce ? undefined : { rotate: -360 };
  const t = { duration: 80, repeat: Infinity, ease: 'linear' };
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div aria-hidden className="absolute inset-[18%] rounded-full border border-white/10" />
      <div aria-hidden className="absolute inset-[6%] rounded-full border border-dashed border-orange-400/25" />
      <motion.div className="absolute inset-0" animate={spin} transition={t}>
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fb923c" stopOpacity=".7" /><stop offset="1" stopColor="#fb923c" stopOpacity=".08" /></linearGradient>
          </defs>
          {moduleCategories.map((c, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            return <line key={c.id} x1="50" y1="50" x2={50 + 40 * Math.cos(a)} y2={50 + 40 * Math.sin(a)} stroke="url(#spoke)" strokeWidth="0.25" />;
          })}
        </svg>
        {moduleCategories.map((c, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const Icon = catIcons[c.id] || Layers3;
          return (
            <div key={c.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}>
              <motion.a href="#areas" title={c.label} aria-label={c.label} animate={counter} transition={t} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-slate-900/90 text-orange-300 shadow-lg shadow-orange-500/10 backdrop-blur transition-colors hover:border-orange-400 hover:text-white sm:h-14 sm:w-14">
                <Icon size={20} />
              </motion.a>
            </div>
          );
        })}
      </motion.div>
      <div className="absolute inset-[34%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-center shadow-[0_0_80px_rgba(249,115,22,.55)]">
        <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-orange-300/60" animate={reduce ? undefined : { scale: [1, 1.35], opacity: [0.7, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }} />
        <span className="text-2xl font-black sm:text-3xl">{modules.length}</span>
        <span className="text-[10px] font-bold uppercase tracking-widest text-orange-100 sm:text-xs">modules, one core</span>
      </div>
    </div>
  );
}

function AreaExplorer() {
  const [active, setActive] = useState(moduleCategories[0].id);
  const cat = moduleCategories.find((c) => c.id === active);
  const list = modules.filter((m) => m.category === active);
  const Icon = catIcons[active] || Layers3;
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist">
        {moduleCategories.map((c) => {
          const I = catIcons[c.id] || Layers3;
          const on = c.id === active;
          return (
            <button key={c.id} type="button" role="tab" aria-selected={on} onClick={() => setActive(c.id)} className={`relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${on ? 'text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
              {on && <motion.span layoutId="area-pill" className="absolute inset-0 rounded-2xl border border-orange-400/40 bg-orange-500/15" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <I size={18} className={`relative ${on ? 'text-orange-400' : ''}`} />
              <span className="relative whitespace-nowrap">{c.label}</span>
            </button>
          );
        })}
      </div>
      <div className="glass-card-dark relative overflow-hidden p-6 md:p-9">
        <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }} className="relative">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30"><Icon size={26} /></span>
              <div>
                <h3 className="text-2xl font-black md:text-3xl">{cat.label}</h3>
                <p className="mt-1 text-sm font-semibold text-orange-300">{list.length} modules</p>
              </div>
            </div>
            <p className="mt-5 max-w-2xl leading-7 text-slate-300">{cat.description}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {list.slice(0, 8).map((m) => (
                <Link key={m.slug} href={`/modules/${m.slug}`} className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-orange-400/50 hover:bg-orange-500/10 hover:text-white">
                  <span className="flex items-center gap-2"><CheckCircle2 size={15} className="shrink-0 text-orange-400" />{m.title}</span>
                  <ArrowRight size={15} className="shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-orange-300" />
                </Link>
              ))}
            </div>
            {list.length > 8 && <a href="#catalog" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-orange-200">See all {list.length} in the catalog below <ArrowRight size={15} /></a>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <div className="bg-white">
      <SEOHead title="EduBridge ERP Features for Schools & Colleges" description="Explore AI-powered, role-based education ERP features including Principal, HOD, Examination, academics, finance, HR, transport, branded apps and campus operations." path="/features" />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="brand-kicker brand-kicker-dark"><Sparkles size={13} className="mr-1.5" />Built as one connected system</span>
              <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">Powerful enough for management. <span className="gradient-text">Focused for every role.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">EduBridge combines deep institution workflows with role-aware interfaces, AI assistance and branded mobile access for schools and colleges — including dedicated Principal, HOD and Examination workspaces.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Request a Demo <ArrowRight size={18} /></Link>
                <a href="#areas" className="btn-secondary-dark">Explore the platform</a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map(([v, l]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3">
                    <dt className="sr-only">{l}</dt>
                    <dd className="text-2xl font-black text-white">{v}</dd>
                    <dd aria-hidden className="mt-0.5 text-[11px] font-semibold leading-4 text-slate-400">{l}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
              <Hub />
            </motion.div>
          </div>
        </section>

        {/* Pillars */}
        <section className="relative bg-slate-950 pb-16 text-white md:pb-24">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
            {pillars.map(([Icon, t, d], i) => (
              <div key={t} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[.07] to-white/[.02] p-7 transition hover:-translate-y-1 hover:border-orange-400/40">
                <div aria-hidden className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-orange-500/0 blur-3xl transition group-hover:bg-orange-500/30" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400 ring-1 ring-orange-400/30"><Icon size={22} /></span>
                <h2 className="relative mt-5 text-xl font-black">{t}</h2>
                <p className="relative mt-2 text-sm leading-6 text-slate-400">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Area explorer */}
        <section id="areas" className="relative scroll-mt-20 overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
          <div className="hero-glow hero-glow-two" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10 max-w-3xl">
              <span className="brand-kicker brand-kicker-dark">{moduleCategories.length} connected areas</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Pick an area. <span className="gradient-text">See what it covers.</span></h2>
              <p className="mt-4 leading-7 text-slate-400">Every area shares the same students, staff and institution data, so nothing is entered twice.</p>
            </div>
            <AreaExplorer />
          </div>
        </section>

        {/* Roles */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10 max-w-4xl">
              <span className="brand-kicker">Role workspaces</span>
              <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">See EduBridge through the eyes of each team.</h2>
              <p className="mt-4 leading-7 text-slate-600">See how EduBridge supports Principal, HOD, Examination, teaching, accounts, HR, transport and other teams with focused, connected workspaces.</p>
            </div>
            <RoleCatalog compact />
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10 max-w-3xl">
              <span className="brand-kicker">Feature catalog</span>
              <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">Explore every module in detail.</h2>
              <p className="mt-4 leading-7 text-slate-600">Explore capabilities, workflows, user access, connected processes, reporting and institutional outcomes across the complete EduBridge platform.</p>
            </div>
            <ModuleCatalog />
          </div>
        </section>

        {/* Demo strip */}
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-7 text-white md:p-10">
              <div className="hero-grid absolute inset-0" />
              <div aria-hidden className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-orange-500/30 blur-3xl" />
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-black md:text-3xl">Want to see your exact workflow?</h2>
                  <p className="mt-2 text-slate-400">We can focus the demo on the roles and departments your institution wants to digitize first.</p>
                </div>
                <Link href="/contact" className="btn-primary whitespace-nowrap">Request a Demo <ArrowRight size={18} /></Link>
              </div>
              <div className="relative mt-7 flex flex-wrap gap-2">
                {['Schools', 'Colleges', 'Principal + HOD', 'Complete Examination', 'AI Powered', 'Branded iOS & Android Apps'].map((x) => <span key={x} className="pill-dark flex items-center gap-2"><CheckCircle2 size={14} className="text-orange-400" />{x}</span>)}
              </div>
            </div>
          </div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
