import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Search, Sparkles, X } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import ProductSpotlights from '../../components/ProductSpotlights';
import SEOHead from '../../components/SEOHead';
import { iconFor } from '../../components/moduleIcons';
import { moduleCategories, modules } from '../../data/moduleCatalog';
import { moduleHref } from '../../data/moduleLinks';

const countBy = Object.fromEntries(moduleCategories.map((c) => [c.id, modules.filter((m) => m.category === c.id).length]));
const half = Math.ceil(modules.length / 2);
const rowA = modules.slice(0, half).map((m) => m.title);
const rowB = modules.slice(half).map((m) => m.title);

function Marquee({ items, reverse }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className={`flex shrink-0 gap-3 pr-3 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs font-semibold text-slate-400">{t}</span>
        ))}
      </div>
    </div>
  );
}

function ModuleCard({ item }) {
  const Icon = iconFor(item.category);
  const cat = moduleCategories.find((c) => c.id === item.category);
  return (
    <Link href={item.slug === 'admission-crm' ? '/admission-crm' : moduleHref(item.slug)} className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/70">
      <div aria-hidden className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-orange-200/0 blur-2xl transition group-hover:bg-orange-200/70" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white"><Icon size={20} /></span>
        <ArrowUpRight size={18} className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500" />
      </div>
      <span className="relative mt-4 text-[11px] font-black sm:mt-5 uppercase tracking-[.14em] text-orange-600">{item.eyebrow || cat?.label}</span>
      <h3 className="relative mt-2 text-lg font-black leading-6 text-slate-950 group-hover:text-orange-600">{item.title}</h3>
      <p className="relative mt-2 line-clamp-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:line-clamp-3">{item.summary}</p>
      {item.slug === 'admission-crm' && <span className="relative mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-700">Explore Admissions CRM <ArrowRight size={16} aria-hidden="true" /></span>}
      <div className="relative mt-auto hidden flex-wrap gap-1.5 pt-5 sm:flex">
        {item.audiences.slice(0, 3).map((r) => <span key={r} className="rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500">{r}</span>)}
      </div>
    </Link>
  );
}

export default function ModulesPage() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && tag !== 'input' && tag !== 'textarea') { e.preventDefault(); inputRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => modules.filter((m) => (active === 'all' || m.category === active)
    && (!q || `${m.title} ${m.summary} ${m.highlights.join(' ')} ${m.audiences.join(' ')}`.toLowerCase().includes(q))), [q, active]);
  const grouped = active === 'all' && !q;

  const pickArea = (id) => {
    setActive(id);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title="Education ERP Modules for Schools & Colleges" description="Explore EduBridge ERP modules for academics, exams, fees, HR, admissions, transport, inventory, communication, AI and institution-branded mobile apps." path="/modules" keywords={['education ERP modules', 'school ERP modules', 'college ERP software', 'AI powered education ERP']} />
      <Navbar />
      <main>
        {/* Hero with search */}
        <section className="relative overflow-hidden bg-slate-950 pb-14 pt-16 text-white md:pb-20 md:pt-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mx-auto max-w-7xl px-5 text-center md:px-8">
            <span className="brand-kicker brand-kicker-dark"><Sparkles size={13} className="mr-1.5" />Complete Education ERP</span>
            <h1 className="mx-auto mt-5 max-w-5xl text-4xl font-black tracking-tight md:text-6xl">Every major workflow. <span className="gradient-text">One connected platform.</span></h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">From admissions and academics to examinations, finance, HR, transport, campus operations, AI and mobile apps — explore the EduBridge platform module by module.</p>

            <div className="relative mx-auto mt-10 max-w-2xl">
              <div aria-hidden className="absolute -inset-1 rounded-[1.4rem] bg-gradient-to-r from-orange-500/50 via-orange-300/30 to-orange-500/50 opacity-60 blur-lg" />
              <div className="relative flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/90 px-5 py-4 backdrop-blur">
                <Search size={20} className="shrink-0 text-orange-400" />
                <label htmlFor="module-search" className="sr-only">Search modules</label>
                <input
                  id="module-search" ref={inputRef} value={query}
                  onChange={(e) => { setQuery(e.target.value); if (e.target.value) setActive('all'); }}
                  onKeyDown={(e) => { if (e.key === 'Enter') document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }); }}
                  placeholder={`Search ${modules.length} modules — fees, exams, transport, AI…`}
                  className="w-full bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none"
                />
                {query
                  ? <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"><X size={18} /></button>
                  : <kbd className="hidden rounded-md border border-white/15 px-2 py-0.5 text-xs font-bold text-slate-400 sm:block">/</kbd>}
              </div>
              {q && <p className="mt-3 text-sm font-semibold text-slate-400"><span className="text-orange-300">{filtered.length}</span> {filtered.length === 1 ? 'module matches' : 'modules match'} — <a href="#catalog" className="underline decoration-orange-400/60 underline-offset-4 hover:text-white">see results</a></p>}
            </div>
          </motion.div>

          <div className="relative mx-auto mt-12 max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {moduleCategories.map((c) => {
                const I = iconFor(c.id);
                return (
                  <button key={c.id} type="button" onClick={() => pickArea(c.id)} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-3 text-left transition hover:-translate-y-0.5 hover:border-orange-400/40 hover:bg-orange-500/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300 transition group-hover:bg-orange-500 group-hover:text-white"><I size={17} /></span>
                    <span className="min-w-0">
                      <span className="line-clamp-2 block text-xs font-bold leading-4 text-white">{c.label}</span>
                      <span className="mt-0.5 block text-[11px] font-semibold text-slate-400">{countBy[c.id]} modules</span>
                    </span>
                  </button>
                );
              })}
              <button type="button" onClick={() => pickArea('all')} className="flex items-center justify-center gap-2 rounded-2xl bg-orange-500 p-3 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-orange-600">All {modules.length} modules <ArrowRight size={15} /></button>
            </div>
          </div>

          <div aria-hidden className="relative mt-12 space-y-3">
            <Marquee items={rowA} />
            <Marquee items={rowB} reverse />
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog" className="scroll-mt-16 bg-slate-50 pb-14 pt-6 md:pb-20 md:pt-8">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="sticky top-20 z-20 -mx-5 mb-10 border-b border-slate-200/80 bg-slate-50/90 px-5 py-3 backdrop-blur-xl md:-mx-8 md:px-8">
              <div className="hide-scrollbar flex gap-2 overflow-x-auto">
                {[{ id: 'all', label: 'All', n: modules.length }, ...moduleCategories.map((c) => ({ id: c.id, label: c.label, n: countBy[c.id] }))].map((c) => {
                  const on = active === c.id;
                  return (
                    <button key={c.id} type="button" onClick={() => setActive(c.id)} className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${on ? 'text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-orange-200 hover:text-orange-600'}`}>
                      {on && <motion.span layoutId="mod-chip" className="absolute inset-0 rounded-full bg-slate-950" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      <span className="relative">{c.label} <span className={on ? 'text-orange-300' : 'text-slate-400'}>{c.n}</span></span>
                    </button>
                  );
                })}
              </div>
              {q && (
                <p className="mt-2 text-sm text-slate-500">Showing {filtered.length} for “{query.trim()}” · <button type="button" onClick={() => setQuery('')} className="font-bold text-orange-600 hover:text-orange-700">clear search</button></p>
              )}
            </div>

            {grouped ? (
              <div className="space-y-16">
                {moduleCategories.map((c) => {
                  const I = iconFor(c.id);
                  const list = modules.filter((m) => m.category === c.id);
                  return (
                    <div key={c.id} id={`area-${c.id}`} className="scroll-mt-40">
                      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30"><I size={22} /></span>
                          <div>
                            <h2 className="text-2xl font-black text-slate-950 md:text-3xl">{c.label}</h2>
                            <p className="mt-0.5 text-sm text-slate-500">{c.description}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-500 ring-1 ring-slate-200">{list.length} modules</span>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {list.map((item) => <ModuleCard key={item.slug} item={item} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((item) => <ModuleCard key={item.slug} item={item} />)}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <p className="text-lg font-black text-slate-900">No module matched “{query.trim()}”.</p>
                <p className="mt-2 text-slate-500">Try a broader term, or <button type="button" onClick={() => { setQuery(''); setActive('all'); }} className="font-bold text-orange-600">see all modules</button>.</p>
              </div>
            )}
          </div>
        </section>
        <ProductSpotlights chatbotText="Add an AI admission assistant to your existing website. It answers visitors 24/7, captures enquiries and books campus visits." />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
