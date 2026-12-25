import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, Briefcase, Building2, BusFront, CalendarRange, CheckCircle2, ClipboardList, FileCheck2, Headset, HeartPulse, Landmark, Layers3,
  Library, MonitorSmartphone, Navigation, Network, Presentation, School, ShieldAlert, ShieldCheck, Smartphone, Sparkles, UserPlus, Users, Warehouse,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import ProductSpotlights from '../../components/ProductSpotlights';
import SEOHead from '../../components/SEOHead';
import RoleCatalog from '../../components/RoleCatalog';
import { roleCategories, roles } from '../../data/roleCatalog';
import { moduleMap } from '../../data/moduleCatalog';
import { moduleHref } from '../../data/moduleLinks.mjs';

const roleIcons = {
  management: Building2, principal: School, admin: ShieldCheck, coordinator: CalendarRange, hod: Network, examination: ClipboardList,
  teacher: Presentation, 'student-parent': Users, accounts: Landmark, hr: Briefcase, transport: BusFront, driver: Navigation,
  'front-office': Headset, admission: UserPlus, inventory: Warehouse, library: Library, 'health-staff': HeartPulse, security: ShieldAlert,
};
const iconOf = (slug) => roleIcons[slug] || Users;

const catStyle = {
  leadership: { grad: 'from-orange-500 to-amber-400', text: 'text-orange-300', soft: 'bg-orange-50 text-orange-700', dot: 'bg-orange-400' },
  academic: { grad: 'from-violet-500 to-fuchsia-400', text: 'text-violet-300', soft: 'bg-violet-50 text-violet-700', dot: 'bg-violet-400' },
  operations: { grad: 'from-sky-500 to-cyan-400', text: 'text-sky-300', soft: 'bg-sky-50 text-sky-700', dot: 'bg-sky-400' },
  community: { grad: 'from-emerald-500 to-teal-400', text: 'text-emerald-300', soft: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-400' },
};
const catLabel = Object.fromEntries(roleCategories.map((c) => [c.id, c.label]));
const bySlug = Object.fromEntries(roles.map((r) => [r.slug, r]));
const totalCaps = roles.reduce((n, r) => n + r.features.length, 0);
const heroRoles = ['principal', 'teacher', 'examination', 'accounts', 'transport', 'student-parent'].map((s) => bySlug[s]).filter(Boolean);

/* ---------- Hero: a workspace window that re-shapes itself per role ---------- */
function WorkspacePreview() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % heroRoles.length), 3200);
    return () => clearInterval(t);
  }, [reduce]);
  const role = heroRoles[i];
  const st = catStyle[role.category];
  const Icon = iconOf(role.slug);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className={`absolute -inset-8 rounded-[3rem] bg-gradient-to-br ${st.grad} opacity-20 blur-3xl transition-all duration-700`} />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/90 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 flex-1 truncate rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-400">EduBridge · {role.title} workspace</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={role.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid grid-cols-[150px_1fr] sm:grid-cols-[170px_1fr]">
            <aside className="border-r border-white/10 p-3">
              <div className="flex items-center gap-2 rounded-xl bg-white/5 p-2">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${st.grad} text-white`}><Icon size={15} /></span>
                <span className="min-w-0"><b className="block truncate text-[11px] text-white">{role.title}</b><small className="block truncate text-[9px] text-slate-500">Workspace</small></span>
              </div>
              <ul className="mt-3 space-y-1">
                {role.features.slice(0, 6).map((f, k) => (
                  <motion.li key={f} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * k }} className={`truncate rounded-lg px-2 py-1.5 text-[10.5px] font-semibold ${k === 0 ? 'bg-white/10 text-white' : 'text-slate-400'}`}>{f}</motion.li>
                ))}
              </ul>
            </aside>
            <div className="p-4">
              <p className={`text-[10px] font-black uppercase tracking-[.16em] ${st.text}`}>{role.eyebrow}</p>
              <p className="mt-1 line-clamp-2 text-sm font-bold leading-5 text-white">{role.features[0]}</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((k) => (
                  <div key={k} className="rounded-xl border border-white/10 bg-white/[.04] p-2.5">
                    <motion.span className={`block h-1.5 rounded-full bg-gradient-to-r ${st.grad}`} initial={{ width: '10%' }} animate={{ width: `${55 + ((k * 17 + i * 11) % 40)}%` }} transition={{ duration: 0.8, delay: 0.2 + k * 0.1 }} />
                    <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/10" />
                    <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-white/10" />
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                {role.outcomes.slice(0, 3).map((o, k) => (
                  <motion.div key={o} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.1 }} className="flex gap-2 rounded-xl bg-white/[.04] p-2.5 text-[11px] leading-4 text-slate-300">
                    <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-400" /><span className="line-clamp-2">{o}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative mt-4 flex flex-wrap justify-center gap-2">
        {heroRoles.map((r, k) => {
          const I = iconOf(r.slug);
          return (
            <button key={r.slug} onClick={() => setI(k)} aria-label={`Preview ${r.title} workspace`} className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${k === i ? `border-transparent bg-gradient-to-br ${catStyle[r.category].grad} text-white shadow-lg` : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}><I size={17} /></button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Role explorer ---------- */
function RoleExplorer() {
  const [slug, setSlug] = useState('principal');
  const [showAll, setShowAll] = useState(false);
  const panelRef = useRef(null);
  const role = bySlug[slug];
  const st = catStyle[role.category];
  const Icon = iconOf(slug);
  const mods = role.modules.map((m) => moduleMap[m] && [m, moduleMap[m].title]).filter(Boolean);
  const feats = showAll ? role.features : role.features.slice(0, 10);

  const pick = (s) => {
    setSlug(s);
    setShowAll(false);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="explorer" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="brand-kicker">Role explorer</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Pick a role. See its workspace.</h2>
          <p className="mt-4 leading-7 text-slate-600">Every team gets the tools it needs and nothing it doesn’t — all on the same institution data.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[320px_1fr]">
          <nav className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-5 lg:self-start lg:overflow-visible lg:px-0 lg:pb-0">
            {roleCategories.map((c) => (
              <div key={c.id} className="contents lg:block">
                <p className="mb-2 hidden items-center gap-2 px-1 text-[11px] font-black uppercase tracking-[.16em] text-slate-400 lg:flex"><span className={`h-2 w-2 rounded-full ${catStyle[c.id].dot}`} />{c.label}</p>
                <div className="contents lg:block lg:space-y-1">
                  {roles.filter((r) => r.category === c.id).map((r) => {
                    const I = iconOf(r.slug);
                    const on = r.slug === slug;
                    return (
                      <button key={r.slug} onClick={() => pick(r.slug)} className={`relative flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-3 py-2 text-left lg:whitespace-normal text-sm font-bold transition lg:w-full ${on ? 'text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:text-orange-700 lg:border-transparent lg:bg-transparent'}`}>
                        {on && <motion.span layoutId="role-pick" className="absolute inset-0 rounded-2xl bg-slate-950" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                        <span className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${on ? `bg-gradient-to-br ${catStyle[r.category].grad} text-white` : 'bg-slate-100 text-slate-500'}`}><I size={15} /></span>
                        <span className="relative">{r.title}</span>
                        <span className={`relative ml-auto hidden text-xs font-semibold lg:inline ${on ? 'text-slate-400' : 'text-slate-400'}`}>{r.features.length}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div ref={panelRef} className="scroll-mt-24">
            <AnimatePresence mode="wait">
              <motion.article key={slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                <div className="relative overflow-hidden bg-slate-950 p-6 text-white md:p-8">
                  <div className={`absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br ${st.grad} opacity-30 blur-3xl`} />
                  <div className="relative flex flex-wrap items-start gap-4">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${st.grad} text-white shadow-lg`}><Icon size={26} /></span>
                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-black uppercase tracking-[.16em] ${st.text}`}>{catLabel[role.category]} · {role.eyebrow}</p>
                      <h3 className="mt-1 text-2xl font-black md:text-3xl">{role.title}</h3>
                    </div>
                    <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300 sm:inline">{role.features.length} capabilities</span>
                  </div>
                  <p className="relative mt-5 max-w-3xl leading-7 text-slate-300">{role.summary}</p>
                </div>

                <div className="grid gap-8 p-6 md:p-8 xl:grid-cols-[1.35fr_.65fr]">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.16em] text-slate-400">What this workspace includes</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {feats.map((f) => (
                        <li key={f} className="flex gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold leading-5 text-slate-700">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-orange-500" />{f}
                        </li>
                      ))}
                    </ul>
                    {role.features.length > 10 && (
                      <button onClick={() => setShowAll((v) => !v)} className="mt-3 text-sm font-black text-orange-600 hover:text-orange-700">{showAll ? 'Show fewer' : `Show all ${role.features.length} capabilities`}</button>
                    )}
                  </div>
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[.16em] text-slate-400">Why it matters</p>
                      <ul className="mt-3 space-y-2">
                        {role.outcomes.map((o) => <li key={o} className="flex gap-2 text-sm leading-6 text-slate-600"><Sparkles size={15} className="mt-1 shrink-0 text-amber-500" />{o}</li>)}
                      </ul>
                    </div>
                    {mods.length > 0 && (
                      <div>
                        <p className="text-xs font-black uppercase tracking-[.16em] text-slate-400">Connected modules</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {mods.map(([m, t]) => <Link key={m} href={moduleHref(m)} className={`rounded-full px-3 py-1.5 text-xs font-bold transition hover:opacity-80 ${st.soft}`}>{t}</Link>)}
                        </div>
                      </div>
                    )}
                    {role.mobile && (
                      <div className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600"><Smartphone size={18} className="mt-0.5 shrink-0 text-slate-400" />{role.mobile}</div>
                    )}
                    <Link href={`/roles/${role.slug}`} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-orange-600">Explore the {role.title} workspace <ArrowRight size={16} /></Link>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- One action, many roles ---------- */
const relay = [
  ['teacher', 'Teacher', 'Enters marks, remarks and co-scholastic grades'],
  ['examination', 'Examination Department', 'Compiles class results and generates report cards'],
  ['principal', 'Principal', 'Tracks it on the examination dashboard'],
  ['student-parent', 'Student / Parent', 'Sees tests and results'],
];

function Relay() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(reduce ? relay.length - 1 : 0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setK((v) => (v + 1) % (relay.length + 1)), 1500);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-20">
      <div className="hero-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <span className="brand-kicker brand-kicker-dark gap-2"><FileCheck2 size={14} /> Connected roles</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">One record. <span className="gradient-text">Every role in step.</span></h2>
            <p className="mt-4 leading-7 text-slate-400">Separate workspaces, shared data. When a teacher enters marks, the same record flows into results, report cards and dashboards — no re-typing, no spreadsheets passed around.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[[MonitorSmartphone, 'Web + mobile'], [ShieldCheck, 'Permission aware'], [Layers3, 'One data core']].map(([I, t]) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300"><I size={14} className="text-orange-300" />{t}</span>
              ))}
            </div>
          </div>
          <ol className="relative grid gap-3 sm:grid-cols-4">
            {relay.map(([s, t, d], n) => {
              const I = iconOf(s);
              const on = n <= k && k < relay.length ? true : k === relay.length;
              const st = catStyle[bySlug[s]?.category || 'academic'];
              return (
                <li key={s} className={`relative rounded-2xl border p-4 transition duration-500 sm:text-center ${on ? 'border-white/20 bg-white/[.07]' : 'border-white/5 bg-white/[.02]'}`}>
                  {n < relay.length - 1 && <span className={`absolute -bottom-3 left-8 h-3 w-px sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:h-px sm:w-3 ${n < k ? 'bg-orange-400' : 'bg-white/15'}`} />}
                  <div className="flex items-center gap-3 sm:block">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition duration-500 sm:mx-auto ${on ? `bg-gradient-to-br ${st.grad} text-white shadow-lg` : 'bg-white/5 text-slate-500'}`}><I size={19} /></span>
                    <div>
                      <p className={`text-sm font-bold transition sm:mt-3 ${on ? 'text-white' : 'text-slate-500'}`}>{t}</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-500">{d}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function RolesPage() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <SEOHead title="EduBridge ERP Role Workspaces | Principal, HOD, Examination & More" description="Explore role-specific EduBridge ERP workspaces for management, principals, HODs, examination teams, teachers, students, accounts, HR, transport and campus operations." path="/roles" keywords={['school ERP roles', 'HOD ERP', 'examination management ERP', 'principal dashboard', 'college ERP roles']} />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="brand-kicker brand-kicker-dark">Role-Aware ERP</span>
              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Every role gets a <span className="gradient-text">purpose-built workspace.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">From Principal and HOD to Examination, Accounts, HR, Transport, Driver, Teacher and Student — EduBridge keeps each team focused while connecting everyone to the same institution data.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#explorer" className="btn-primary">Explore the roles <ArrowRight size={17} /></a>
                <a href="#all-roles" className="btn-secondary-dark">Search all roles</a>
              </div>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                {[[roles.length, 'Role workspaces'], [totalCaps, 'Role capabilities'], [roleCategories.length, 'Team groups']].map(([v, l]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><p className="text-2xl font-black">{v}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-400">{l}</p></div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
              <WorkspacePreview />
            </motion.div>
          </div>
        </section>

        <RoleExplorer />
        <Relay />

        <section id="all-roles" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10">
              <span className="brand-kicker">Role Workspaces</span>
              <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-4xl">See exactly what each team can do</h2>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">Understand the workflows, responsibilities and connected capabilities available to each team across the institution.</p>
            </div>
            <RoleCatalog />
          </div>
        </section>
        <ProductSpotlights chatbotText="For admissions and front-office teams: an AI assistant that answers website visitors and hands them to your counsellors." fieldproText="For admission field executives and field managers: dedicated Android apps for visits, enquiries, targets and approvals." />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
