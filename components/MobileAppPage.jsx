import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, Bell, Bus, CalendarDays, CheckCircle2, ClipboardCheck, CreditCard, FileText,
  Fingerprint, GraduationCap, LayoutDashboard, MapPin, MessageSquare, Navigation, Palette,
  ShieldCheck, Smartphone, Sparkles, Users, Wifi,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import ProductSpotlights from './ProductSpotlights';
import SEOHead from './SEOHead';
import { moduleMap } from '../data/moduleCatalog';

const roles = [
  {
    id: 'parent', label: 'Students & Parents', icon: GraduationCap,
    pitch: 'One app for the family: academics, attendance, fees, transport and every update from school.',
    points: ['Timetable and date sheet', 'Attendance, results and report cards', 'Assignments, diary and circulars', 'Fee and online payment access', 'Live bus tracking'],
  },
  {
    id: 'teacher', label: 'Teachers', icon: ClipboardCheck,
    pitch: 'A mobile workspace for the classroom, so teachers spend less time at the desktop.',
    points: ['Mark attendance in a few taps', 'Diary and assignments', 'Lesson plans and syllabus', 'Marks and exam duties', 'Substitutions, PTM and communication'],
  },
  {
    id: 'driver', label: 'Drivers & Transport', icon: Bus,
    pitch: 'Drivers start a trip and the bus shows up live for parents, students and staff.',
    points: ['Start and end trips', 'Live GPS position', 'Active trip status', 'Parent and student live tracking', 'Trip history'],
  },
  {
    id: 'staff', label: 'Management & Staff', icon: LayoutDashboard,
    pitch: 'Accounts, HR, examination, coordinators, HODs and front office each get their own dashboard.',
    points: ['Role dashboard after sign-in', 'Accounts and HR workflows', 'Examination and invigilation', 'Circulars and push notifications', 'Coordinator, HOD and front-office screens'],
  },
];

const swatches = [
  { name: 'Sunrise', color: '#f97316' },
  { name: 'Royal', color: '#4f46e5' },
  { name: 'Emerald', color: '#059669' },
  { name: 'Crimson', color: '#e11d48' },
  { name: 'Ocean', color: '#0284c7' },
];

const bento = [
  { icon: Bell, title: 'Push notifications', text: 'Role-aware circulars and alerts land on the right phones the moment they are published.', span: 'md:col-span-2' },
  { icon: Navigation, title: 'Live bus tracking', text: 'Driver GPS feeds the live bus position to authorised parents, students and staff.' },
  { icon: Fingerprint, title: 'Secure sign-in', text: 'Each user signs in and lands in the workspace their ERP role allows.' },
  { icon: CreditCard, title: 'Fees on the go', text: 'Parents see dues and pay fees online from the same app.' },
  { icon: Wifi, title: 'Connected to the ERP', text: 'No second system to maintain: the app reads and writes the same records as the web ERP.', span: 'md:col-span-2' },
];


function Row({ icon: Icon, title, sub, accent, right }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[.07] p-3 ring-1 ring-white/10">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: `${accent}26`, color: accent }}><Icon size={17} /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-bold text-white">{title}</p>
        <p className="truncate text-[11px] text-slate-400">{sub}</p>
      </div>
      {right}
    </div>
  );
}

function Screen({ role, accent }) {
  if (role === 'teacher') {
    const kids = [['Aarav S.', true], ['Diya K.', true], ['Kabir M.', false], ['Meher P.', true], ['Rohan T.', true]];
    return (
      <div className="space-y-2.5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Class 8-B · Attendance</p>
        {kids.map(([n, p]) => (
          <div key={n} className="flex items-center justify-between rounded-xl bg-white/[.06] px-3 py-2.5 ring-1 ring-white/10">
            <span className="text-[13px] font-semibold text-white">{n}</span>
            <span className="rounded-full px-2.5 py-0.5 text-[10px] font-black" style={p ? { background: `${accent}33`, color: accent } : { background: 'rgba(244,63,94,.2)', color: '#fb7185' }}>{p ? 'PRESENT' : 'ABSENT'}</span>
          </div>
        ))}
        <div className="mt-1 rounded-xl py-2.5 text-center text-[13px] font-black text-white" style={{ background: accent }}>Submit attendance</div>
      </div>
    );
  }
  if (role === 'driver') {
    return (
      <div className="space-y-2.5">
        <div className="relative h-36 overflow-hidden rounded-2xl bg-slate-800 ring-1 ring-white/10">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:22px_22px]" />
          <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full"><path d="M10 100 C 60 90, 70 30, 120 40 S 180 20, 195 15" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="6 5" /></svg>
          <motion.span className="absolute flex h-7 w-7 items-center justify-center rounded-full text-white shadow-lg" style={{ background: accent, left: '55%', top: '26%' }} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.6, repeat: Infinity }}><Bus size={14} /></motion.span>
        </div>
        <Row icon={MapPin} title="Route 4 · Morning" sub="Trip active · GPS live" accent={accent} right={<span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />} />
        <Row icon={Users} title="Students on board" sub="Pickup attendance" accent={accent} />
        <div className="rounded-xl bg-rose-500/90 py-2.5 text-center text-[13px] font-black text-white">End trip</div>
      </div>
    );
  }
  if (role === 'staff') {
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          {[['Fees', CreditCard], ['HR', Users], ['Exams', FileText], ['Circulars', Bell]].map(([t, I]) => (
            <div key={t} className="rounded-2xl bg-white/[.06] p-3 ring-1 ring-white/10">
              <I size={16} style={{ color: accent }} />
              <p className="mt-2 text-[12px] font-bold text-white">{t}</p>
            </div>
          ))}
        </div>
        <Row icon={Bell} title="Circular published" sub="Sent to Class 6–10 parents" accent={accent} />
        <Row icon={CalendarDays} title="Invigilation duty" sub="Hall 2 · 10:00 AM" accent={accent} />
      </div>
    );
  }
  return (
    <div className="space-y-2.5">
      <div className="rounded-2xl p-3.5 text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}99)` }}>
        <p className="text-[11px] font-semibold opacity-80">Good morning</p>
        <p className="text-[15px] font-black">Diya · Class 8-B</p>
      </div>
      <Row icon={CheckCircle2} title="Attendance" sub="Present today" accent={accent} />
      <Row icon={Bus} title="School bus" sub="On the way · live" accent={accent} right={<span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />} />
      <Row icon={FileText} title="Assignment" sub="Science · due Friday" accent={accent} />
      <Row icon={CreditCard} title="Fee" sub="Pay online in the app" accent={accent} />
    </div>
  );
}

function Phone({ role, accent = '#f97316', school = 'Your School', className = '' }) {
  return (
    <div className={`relative w-[260px] rounded-[2.6rem] border border-white/15 bg-slate-900 p-2.5 shadow-[0_40px_120px_-20px_rgba(249,115,22,.45)] ${className}`}>
      <div className="relative overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-slate-900 to-slate-950 px-4 pb-5 pt-3">
        <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-black" />
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl text-white" style={{ background: accent }}><GraduationCap size={16} /></span>
            <span className="text-[13px] font-black text-white">{school}</span>
          </div>
          <Bell size={16} className="text-slate-400" />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <Screen role={role} accent={accent} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function FloatChip({ icon: Icon, text, className, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute z-10 hidden items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white shadow-xl backdrop-blur-xl sm:flex ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
      transition={reduce ? { delay } : { opacity: { delay }, scale: { delay }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay } }}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/90"><Icon size={14} /></span>{text}
    </motion.div>
  );
}

export default function MobileAppPage({ data, path }) {
  const reduce = useReducedMotion();
  const [heroRole, setHeroRole] = useState('parent');
  const [tab, setTab] = useState('parent');
  const [accent, setAccent] = useState(swatches[1].color);
  const [school, setSchool] = useState('Your School');
  const items = data.modules.map((slug) => moduleMap[slug]).filter(Boolean);
  const active = roles.find((r) => r.id === tab);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setHeroRole((r) => roles[(roles.findIndex((x) => x.id === r) + 1) % roles.length].id), 3200);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="bg-white">
      <SEOHead title={data.seoTitle || `${data.title} | EduBridge ERP`} description={data.seo} path={path} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_.95fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="brand-kicker brand-kicker-dark"><Sparkles size={13} className="mr-1.5" />{data.kicker}</span>
              <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
                Your institution, <span className="gradient-text">in every pocket.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{data.description}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {data.bullets.map((x) => <span key={x} className="pill-dark flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-400" />{x}</span>)}
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Request a Demo <ArrowRight size={18} /></Link>
                <a href="#roles" className="btn-secondary-dark">See it for each role</a>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm font-semibold text-slate-400">
                <span className="flex items-center gap-2"><Smartphone size={16} className="text-orange-400" />iOS</span>
                <span className="h-4 w-px bg-white/15" />
                <span className="flex items-center gap-2"><Smartphone size={16} className="text-orange-400" />Android</span>
                <span className="h-4 w-px bg-white/15" />
                <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-orange-400" />Your brand</span>
              </div>
            </motion.div>

            <div className="relative flex min-h-[520px] items-center sm:min-h-[560px] justify-center">
              <motion.div aria-hidden className="absolute h-[440px] w-[440px] rounded-full border border-dashed border-orange-400/25" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_18px_#fb923c]" />
              </motion.div>
              <div aria-hidden className="absolute h-[330px] w-[330px] rounded-full border border-white/10" />
              <motion.div initial={{ opacity: 0, y: 40, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
                <Phone role={heroRole} accent="#f97316" school="EduBridge" />
              </motion.div>
              <FloatChip icon={Bell} text="Circular delivered" className="left-0 top-16 lg:-left-4" delay={0.4} />
              <FloatChip icon={Bus} text="Bus 4 is live" className="right-0 top-40 lg:-right-2" delay={0.8} />
              <FloatChip icon={CheckCircle2} text="Attendance marked" className="bottom-20 left-2 lg:-left-2" delay={1.2} />
              <div className="absolute bottom-0 flex gap-1.5">
                {roles.map((r) => (
                  <button key={r.id} type="button" aria-label={`Show ${r.label} screen`} onClick={() => setHeroRole(r.id)} className={`h-1.5 rounded-full transition-all ${heroRole === r.id ? 'w-8 bg-orange-400' : 'w-3 bg-white/25'}`} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Roles */}
        <section id="roles" className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker brand-kicker-dark">One app · every role</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Everyone signs in to <span className="gradient-text">their own workspace.</span></h2>
              <p className="mt-4 leading-7 text-slate-400">The ERP knows each user's role, so a parent, a teacher and a driver each see only what they need.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist">
              {roles.map((r) => {
                const I = r.icon;
                const on = tab === r.id;
                return (
                  <button key={r.id} type="button" role="tab" aria-selected={on} onClick={() => setTab(r.id)} className={`relative flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs sm:px-5 sm:text-sm font-bold transition ${on ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                    {on && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-orange-500 shadow-lg shadow-orange-500/30" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    <span className="relative flex items-center gap-2"><I size={16} />{r.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.35 }}>
                  <p className="text-2xl font-black leading-snug md:text-3xl">{active.pitch}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {active.points.map((p, i) => (
                      <li key={p} className="glass-card-dark flex items-center gap-3 rounded-2xl p-4 text-sm font-semibold text-slate-200">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-xs font-black text-orange-300">{String(i + 1).padStart(2, '0')}</span>{p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <div className="flex justify-center">
                <Phone role={tab} accent="#f97316" school="EduBridge" />
              </div>
            </div>
          </div>
        </section>

        {/* Branding studio */}
        <section className="overflow-hidden py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
            <div>
              <span className="brand-kicker"><Palette size={13} className="mr-1.5" />White-label branding</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Your name. Your colours. Your app.</h2>
              <p className="mt-4 leading-7 text-slate-600">Parents download an app that carries your institution's name, logo and visual identity, not ours. Try it: type your school's name and pick a colour.</p>
              <label className="mt-8 block text-xs font-black uppercase tracking-widest text-slate-500" htmlFor="school-name">Institution name</label>
              <input id="school-name" value={school} maxLength={22} onChange={(e) => setSchool(e.target.value)} className="mt-2 w-full max-w-sm rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
              <p className="mt-6 text-xs font-black uppercase tracking-widest text-slate-500">Brand colour</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {swatches.map((s) => (
                  <button key={s.name} type="button" onClick={() => setAccent(s.color)} aria-label={`${s.name} colour`} aria-pressed={accent === s.color} className={`h-11 w-11 rounded-full ring-offset-2 transition hover:scale-110 ${accent === s.color ? 'ring-2 ring-slate-900' : ''}`} style={{ background: s.color }} />
                ))}
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="absolute inset-0 m-auto h-80 w-80 rounded-full blur-3xl transition-colors duration-500" style={{ background: `${accent}40` }} />
              <Phone role="parent" accent={accent} school={school.trim() || 'Your School'} className="!shadow-2xl" />
            </div>
          </div>
        </section>

        {/* Bento */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">Built in</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything families and staff open the app for.</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {bento.map(({ icon: I, title, text, span }, i) => (
                <div key={title} className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl ${span || ''}`}>
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-100 opacity-0 blur-2xl transition group-hover:opacity-100" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-orange-400"><I size={22} /></span>
                  <h3 className="relative mt-5 text-xl font-black text-slate-950">{title}</h3>
                  <p className="relative mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              ))}
              <motion.div className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 text-white md:col-span-3">
                <div className="hero-grid absolute inset-0" />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500"><MessageSquare size={22} /></span>
                    <div>
                      <h3 className="text-xl font-black">Web and mobile, one platform</h3>
                      <p className="mt-1 text-slate-400">What a teacher marks on the phone shows up on the principal's dashboard straight away.</p>
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary shrink-0">Book a demo <ArrowRight size={18} /></Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Connected modules */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">Connected capabilities</span>
              <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">Explore the mobile modules.</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <Link href={`/modules/${item.slug}`} key={item.slug} className="group rounded-3xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
                  <span className="text-xs font-black uppercase tracking-wider text-orange-600">{item.eyebrow}</span>
                  <h3 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-orange-600">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600">View module <ArrowRight size={15} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ProductSpotlights chatbotText="Your admission team can answer website visitors from their phones with the EduBridge Agent Android app, with push notifications." fieldproText="Admission field teams get their own Android apps: the Field Executive app and the Field Manager app, with AI register scanning, visits, expenses and approvals." />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
