import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, ArrowRight, BookOpen, BusFront, CheckCircle2, ClipboardCheck, FileText, MapPin, PenLine, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import SEOHead from '../../components/SEOHead';
import DemoModal from '../../components/DemoModal';
import { caseStudyList } from '../../data/caseStudies';

const base = 'https://www.edubridgeerp.in';
const meta = [
  { icon: BusFront, short: 'Transport', grad: 'from-sky-500 to-cyan-400', ring: 'text-sky-300', soft: 'bg-sky-50 text-sky-700' },
  { icon: FileText, short: 'Report Cards', grad: 'from-orange-500 to-amber-400', ring: 'text-orange-300', soft: 'bg-orange-50 text-orange-700' },
  { icon: Sparkles, short: 'AI Academics', grad: 'from-violet-500 to-fuchsia-400', ring: 'text-violet-300', soft: 'bg-violet-50 text-violet-700' },
];
const totalSteps = caseStudyList.reduce((n, c) => n + c.workflow.length, 0);
const totalProof = caseStudyList.reduce((n, c) => n + c.proofPoints.length, 0);

/* ---------- Hero reel: problem → workflow → outcome, cycling through the stories ---------- */
function StoryReel() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % caseStudyList.length), 5200);
    return () => clearInterval(t);
  }, [reduce]);
  const c = caseStudyList[i];
  const m = meta[i];
  const Icon = m.icon;

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className={`absolute -inset-6 rounded-[3rem] bg-gradient-to-br ${m.grad} opacity-20 blur-3xl transition-all duration-700`} />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 shadow-2xl backdrop-blur md:p-6">
        <div className="flex gap-1.5">
          {caseStudyList.map((x, k) => (
            <button key={x.path} onClick={() => setI(k)} aria-label={`Show ${meta[k].short} story`} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              {k === i && <motion.span key={i} className={`block h-full rounded-full bg-gradient-to-r ${m.grad}`} initial={{ width: reduce ? '100%' : '0%' }} animate={{ width: '100%' }} transition={{ duration: reduce ? 0 : 5.2, ease: 'linear' }} />}
              {k < i && <span className={`block h-full w-full rounded-full bg-white/30`} />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={c.path} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <div className="mt-5 flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${m.grad} text-white shadow-lg`}><Icon size={20} /></span>
              <div>
                <p className={`text-[11px] font-black uppercase tracking-[.18em] ${m.ring}`}>{m.short}</p>
                <p className="text-sm font-bold text-white">{c.eyebrow}</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-rose-400/20 bg-rose-500/[.07] p-4">
              <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.16em] text-rose-300"><AlertTriangle size={13} /> The problem</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{c.challenge[0]}</p>
            </div>

            <div className="relative my-3 flex flex-wrap items-center gap-1.5 pl-4">
              <span className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-rose-400/40 to-emerald-400/40" />
              {c.workflow.slice(0, 4).map(([n, t]) => (
                <span key={n} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300">{n}. {t}</span>
              ))}
              <span className="rounded-full px-1 text-[11px] font-semibold text-slate-500">+{c.workflow.length - 4} more</span>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[.07] p-4">
              <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.16em] text-emerald-300"><CheckCircle2 size={13} /> The outcome</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{c.outcomes[0]}</p>
            </div>

            <Link href={c.path} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-orange-300 hover:text-orange-200">Read the full story <ArrowRight size={15} /></Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Per-story illustrations ---------- */
function TransportVisual() {
  const stops = [[40, 150], [120, 70], [215, 120], [300, 50], [370, 130]];
  const d = 'M40 150 C 80 150, 90 70, 120 70 S 190 120, 215 120 S 270 50, 300 50 S 350 130, 370 130';
  return (
    <div className="relative flex h-full flex-col justify-center min-h-[260px] overflow-hidden rounded-[1.75rem] bg-slate-950 p-5">
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-sky-400/15 px-3 py-1 text-[11px] font-black text-sky-300">Route 4 · Morning pickup</span>
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Live</span>
      </div>
      <svg viewBox="0 0 410 190" className="relative mt-2 w-full">
        <path d={d} fill="none" stroke="rgba(56,189,248,.25)" strokeWidth="10" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 7" strokeLinecap="round" />
        {stops.map(([x, y], k) => (
          <g key={k}>
            <circle cx={x} cy={y} r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="#e0f2fe">{k + 1}</text>
          </g>
        ))}
        <g>
          <circle r="13" fill="#f97316" opacity=".25"><animate attributeName="r" values="11;17;11" dur="1.6s" repeatCount="indefinite" /></circle>
          <circle r="8" fill="#f97316" />
          <animateMotion dur="9s" repeatCount="indefinite" path={d} />
        </g>
      </svg>
      <div className="relative mt-1 grid grid-cols-3 gap-2 text-center">
        {[['Stops', '5'], ['Students', '38'], ['Next', 'Stop 3']].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/10 bg-white/5 px-2 py-2"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{k}</p><p className="text-sm font-black text-white">{v}</p></div>
        ))}
      </div>
      <p className="relative mt-3 text-[10px] text-slate-500">Illustrative screen · sample data</p>
    </div>
  );
}

function ReportVisual() {
  const rows = [['English', 86, 'I'], ['Mathematics', 92, 'V'], ['Science', 78, 'B'], ['Social Science', 81, 'I'], ['Hindi', 74, 'B']];
  return (
    <div className="relative flex h-full flex-col justify-center min-h-[260px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-orange-100 via-amber-50 to-white p-5">
      <div className="mx-auto max-w-[330px] rotate-[-2deg] rounded-xl border border-orange-200 bg-white p-4 shadow-xl shadow-orange-900/10 transition duration-500 hover:rotate-0">
        <div className="flex items-center gap-2 border-b-2 border-orange-500 pb-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-[10px] font-black text-white">YS</span>
          <div><p className="text-[11px] font-black text-slate-900">Your School Name</p><p className="text-[9px] font-semibold text-slate-500">Progress Report · Term 2 · Sample</p></div>
        </div>
        <table className="mt-2 w-full text-[10px]">
          <thead><tr className="bg-orange-50 text-left text-orange-800"><th className="px-1.5 py-1">Subject</th><th className="px-1.5 py-1 text-right">Marks</th><th className="px-1.5 py-1 text-center">Grade</th></tr></thead>
          <tbody>
            {rows.map(([s, mk, g]) => (
              <tr key={s} className="border-b border-slate-100"><td className="px-1.5 py-1 font-semibold text-slate-700">{s}</td><td className="px-1.5 py-1 text-right font-bold text-slate-900">{mk}</td><td className="px-1.5 py-1 text-center"><span className="rounded bg-orange-100 px-1.5 font-black text-orange-700">{g}</span></td></tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex items-end gap-1.5">
          {rows.map(([s, mk]) => <span key={s} className="flex-1 rounded-t bg-gradient-to-t from-orange-500 to-amber-300" style={{ height: `${(mk - 60) * 1.3}px` }} />)}
        </div>
        <div className="mt-3 flex justify-between text-[9px] font-semibold text-slate-400"><span>Class Teacher</span><span>Principal</span></div>
      </div>
      <span className="mt-4 flex w-fit items-center gap-1.5 self-center rounded-full bg-slate-950 sm:absolute sm:bottom-5 sm:right-5 sm:mt-0 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg"><CheckCircle2 size={13} className="text-emerald-400" /> Generated from ERP marks</span>
    </div>
  );
}

function AIVisual() {
  const steps = [[BookOpen, 'Syllabus'], [PenLine, 'Lesson plan'], [FileText, 'Worksheet'], [ClipboardCheck, 'Assessment'], [ShieldCheck, 'Teacher review']];
  return (
    <div className="relative flex h-full flex-col justify-center min-h-[260px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-violet-950 via-slate-950 to-slate-950 p-5">
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="relative rounded-2xl border border-white/10 bg-white/5 p-3">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.16em] text-violet-300"><Sparkles size={13} /> AI assist</p>
        <p className="mt-1.5 text-xs text-slate-300">“Plan Class 8 Science — Chapter: Force and Pressure, 6 periods.”</p>
      </div>
      <div className="relative mt-4 space-y-2">
        {steps.map(([Icon, t], k) => (
          <div key={t} className="flex items-center gap-3">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-900/40">
              <Icon size={15} />
              {k < steps.length - 1 && <span className="absolute left-1/2 top-8 h-2 w-px bg-violet-400/50" />}
            </span>
            <div className="flex-1 overflow-hidden rounded-full bg-white/5">
              <motion.div className="h-7 rounded-full bg-gradient-to-r from-violet-500/40 to-fuchsia-500/10 px-3 text-[11px] font-bold leading-7 text-violet-100" initial={{ width: '30%' }} animate={{ width: `${100 - k * 9}%` }} transition={{ duration: 1, delay: 0.3 + k * 0.15 }}>{t}</motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
const visuals = [TransportVisual, ReportVisual, AIVisual];

/* ---------- Before / after explorer ---------- */
function Explorer() {
  const [i, setI] = useState(0);
  const [view, setView] = useState('after');
  const c = caseStudyList[i];
  const m = meta[i];
  const list = view === 'before' ? c.challenge : c.outcomes;

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
      <div className="hero-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="brand-kicker brand-kicker-dark">Before &amp; after</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Flip any story from <span className="text-rose-300">the problem</span> to <span className="gradient-text">the outcome</span></h2>
          <p className="mt-4 leading-8 text-slate-400">Pick a use case, then switch views to see what changes once the workflow runs inside EduBridge.</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {caseStudyList.map((x, k) => {
              const Icon = meta[k].icon;
              return (
                <button key={x.path} onClick={() => setI(k)} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${k === i ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                  {k === i && <motion.span layoutId="cs-tab" className={`absolute inset-0 rounded-full bg-gradient-to-r ${meta[k].grad}`} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="relative flex items-center gap-2"><Icon size={16} /> {meta[k].short}</span>
                </button>
              );
            })}
          </div>
          <div className="ml-auto flex rounded-full border border-white/10 bg-white/5 p-1">
            {[['before', 'Before'], ['after', 'With EduBridge']].map(([v, l]) => (
              <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-2 text-xs font-black transition ${view === v ? (v === 'before' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white') : 'text-slate-400 hover:text-white'}`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className={`rounded-[2rem] border p-6 transition-colors md:p-8 ${view === 'before' ? 'border-rose-400/20 bg-rose-500/[.06]' : 'border-emerald-400/20 bg-emerald-500/[.06]'}`}>
            <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] ${view === 'before' ? 'text-rose-300' : 'text-emerald-300'}`}>
              {view === 'before' ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />} {view === 'before' ? 'Typical challenges' : 'Practical outcomes'}
            </p>
            <AnimatePresence mode="wait">
              <motion.ul key={`${i}-${view}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-5 space-y-3">
                {list.map((t) => (
                  <li key={t} className="flex gap-3 rounded-2xl border border-white/5 bg-slate-950/40 p-4 text-sm leading-6 text-slate-300">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${view === 'before' ? 'bg-rose-400' : 'bg-emerald-400'}`} />{t}
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[.03] p-6 md:p-8">
            <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] ${m.ring}`}><Workflow size={15} /> The EduBridge workflow</p>
            <ol className="relative mt-5 space-y-4">
              <span className="absolute bottom-3 left-[15px] top-3 w-px bg-white/10" />
              {c.workflow.map(([n, t, d]) => (
                <li key={`${i}-${n}`} className="relative flex gap-4">
                  <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${m.grad} text-xs font-black text-white`}>{n}</span>
                  <div><p className="text-sm font-bold text-white">{t}</p><p className="mt-0.5 text-xs leading-5 text-slate-400">{d}</p></div>
                </li>
              ))}
            </ol>
            <Link href={c.path} className="mt-6 inline-flex items-center gap-2 text-sm font-black text-orange-300 hover:text-orange-200">Read the {m.short.toLowerCase()} case study <ArrowRight size={15} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CaseStudiesIndex() {
  const [demo, setDemo] = useState(false);
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'EduBridge ERP Case Studies',
    url: `${base}/case-studies`,
    description: 'Explore EduBridge ERP case studies and implementation workflows across school transport, custom report cards and AI-powered academic management.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: caseStudyList.map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}${item.path}`, name: item.eyebrow })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${base}/case-studies` },
    ],
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title="School ERP Case Studies | EduBridge ERP + LMS" description="Explore EduBridge implementation case studies for school transport, custom report cards and AI-powered academic workflows. See the challenge, connected workflow and practical outcome." path="/case-studies" keywords="school ERP case studies, school management software case study, school transport case study, report card software case study, AI school ERP case study" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="brand-kicker brand-kicker-dark gap-2"><Sparkles size={14} /> EduBridge Case Studies</span>
              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">See how EduBridge workflows solve <span className="gradient-text">real school and college</span> management problems</h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">Explore detailed implementation stories covering the challenge, EduBridge workflow, practical outcome and the product capabilities behind each use case. We avoid fabricated metrics and focus on specific, verifiable functionality.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#stories" className="btn-primary">Explore the stories <ArrowRight size={17} /></a>
                <button onClick={() => setDemo(true)} className="btn-secondary-dark">Request a demo</button>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {[[caseStudyList.length, 'Use-case stories'], [totalSteps, 'Workflow steps'], [totalProof, 'Capabilities shown'], ['0', 'Invented metrics']].map(([v, l]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-2xl font-black text-white">{v}</p>
                    <p className="mt-0.5 text-[11px] font-semibold leading-4 text-slate-400">{l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
              <StoryReel />
            </motion.div>
          </div>
        </section>

        {/* Stories */}
        <section id="stories" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">The stories</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Three operational problems. Three connected workflows.</h2>
            </div>
            <div className="mt-12 space-y-8 md:space-y-10">
              {caseStudyList.map((item, index) => {
                const m = meta[index];
                const Icon = m.icon;
                const Visual = visuals[index];
                const flip = index % 2 === 1;
                return (
                  <article key={item.path} className="group relative overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 md:p-5">
                    <div className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full bg-gradient-to-br ${m.grad} opacity-10 blur-3xl transition group-hover:opacity-20 ${flip ? '-left-16' : '-right-16'}`} />
                    <div className={`relative grid items-stretch gap-6 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                      <div className="flex flex-col p-3 md:p-6">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${m.grad} text-white shadow-lg`}><Icon size={22} /></span>
                          <span className="text-xs font-black uppercase tracking-[.16em] text-slate-400">Story 0{index + 1}</span>
                        </div>
                        <p className={`mt-6 w-fit rounded-full px-3 py-1 text-xs font-black uppercase tracking-[.14em] ${m.soft}`}>{item.eyebrow}</p>
                        <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-slate-950 md:text-3xl">{item.h1}</h2>
                        <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">{item.summary}</p>
                        <div className="mt-5 flex items-start gap-2 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                          <MapPin size={16} className="mt-1 shrink-0 text-slate-400" /><span><b className="text-slate-800">Best for: </b>{item.audience}</span>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.proofPoints.slice(0, 6).map((x) => <span key={x} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600">{x}</span>)}
                        </div>
                        <Link href={item.path} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-orange-600">Read case study <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link>
                      </div>
                      <Visual />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <Explorer />

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
              <div><span className="brand-kicker">Why case studies matter</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Features tell you what exists. Case studies show how the workflow fits together.</h2></div>
              <div className="rounded-[2rem] bg-white p-7 shadow-sm md:p-9">
                <p className="leading-8 text-slate-600">For schools evaluating ERP software, a long feature list is not enough. These pages explain how modules connect around an operational problem—from route and student mapping in transport, to report-card data flow, to AI-assisted academic planning. That makes the content useful to decision-makers and easier for search and AI systems to understand in context.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[[AlertTriangle, 'The challenge', 'text-rose-500'], [Workflow, 'The workflow', 'text-orange-500'], [CheckCircle2, 'The outcome', 'text-emerald-500']].map(([I, t, c]) => (
                    <div key={t} className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700"><I size={17} className={c} /> {t}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FinalCTA />
      <Footer />
      <DemoModal open={demo} onClose={() => setDemo(false)} />
    </div>
  );
}
