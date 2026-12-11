import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, BookOpen, Building2, Bus, CheckCircle2, ChevronDown, ClipboardList, Globe, Landmark,
  Library, MessagesSquare, Package, Smartphone, Sparkles, UserPlus, Users, Wand2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';

const base = 'https://www.edubridgeerp.in';
const path = '/pricing';
const title = 'EduBridge ERP Pricing: School ERP from ₹10,000/month';
const description = 'All modules and branded iOS & Android apps for up to 1,000 students at ₹10,000 per month. Custom plans for larger schools and groups.';

const MONTHLY = 10000;
const CAP = 1000;

const plans = [
  {
    name: 'School plan',
    audience: 'Up to 1,000 students',
    price: '₹10,000',
    per: 'per month',
    features: [
      'All modules: admissions, academics, exams, fees, transport, HR, library, inventory, communication',
      'AI tools: lesson plans, question papers, worksheets, insights',
      'Branded iOS & Android apps in your school’s name',
      'Web access for every role',
    ],
    cta: 'Book a demo',
    featured: true,
  },
  {
    name: 'Large school & group plan',
    audience: 'More than 1,000 students, or several campuses',
    price: 'Custom quote',
    features: ['Everything in the School plan'],
    cta: 'Talk to sales',
  },
];

const included = [
  [UserPlus, 'Admissions'], [BookOpen, 'Academics'], [ClipboardList, 'Exams'], [Landmark, 'Fees'],
  [Bus, 'Transport'], [Users, 'HR'], [Library, 'Library'], [Package, 'Inventory'],
  [MessagesSquare, 'Communication'], [Wand2, 'AI tools'], [Smartphone, 'Branded iOS & Android apps'], [Globe, 'Web access for every role'],
];

const faqs = [
  { q: 'Is there a charge per module?', a: 'No. Every module is included in the plan.' },
  { q: 'Are the branded mobile apps extra?', a: 'No. Your school’s iOS and Android apps are included.' },
  { q: 'What if we have more than 1,000 students?', a: 'We’ll give you a quote based on your student count and number of campuses.' },
  { q: 'Can we see it before we pay?', a: 'Yes. Book a free demo and we’ll show EduBridge with your school’s workflows.' },
];

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EduBridge ERP',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, Android, iOS',
  url: `${base}${path}`,
  image: `${base}/og-image.png`,
  description,
  provider: { '@id': `${base}/#organization` },
  offers: {
    '@type': 'Offer',
    price: '10000',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${base}${path}`,
    description: 'Per month, up to 1,000 students',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

function PlanCard({ plan }) {
  const reduce = useReducedMotion();
  if (plan.featured) {
    return (
      <div className="relative rounded-[2rem] p-px">
        <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[2rem]">
          <motion.div className="absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0deg,#f97316_60deg,#fdba74_100deg,transparent_160deg,transparent_360deg)]" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }} />
        </div>
        <article className="relative flex h-full flex-col rounded-[calc(2rem-1px)] bg-slate-950 p-7 md:p-9">
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-500/25 blur-3xl" />
          <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1 text-xs font-black uppercase tracking-wider text-white"><Sparkles size={12} />All-inclusive</span>
          <h2 className="relative mt-5 text-2xl font-black">{plan.name}</h2>
          <p className="relative mt-1 font-semibold text-slate-400">{plan.audience}</p>
          <p className="relative mt-7 flex items-end gap-2"><span className="gradient-text text-5xl font-black md:text-6xl">{plan.price}</span><span className="mb-2 font-semibold text-slate-400">{plan.per}</span></p>
          <ul className="relative mt-7 space-y-3">
            {plan.features.map((f) => <li key={f} className="flex gap-3 text-sm font-semibold leading-6 text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-400" />{f}</li>)}
          </ul>
          <Link href="/contact" className="btn-primary relative mt-auto w-full" style={{ marginTop: '2rem' }}>{plan.cta} <ArrowRight size={18} /></Link>
        </article>
      </div>
    );
  }
  return (
    <article className="glass-card-dark relative flex flex-col p-7 md:p-9">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-300"><Building2 size={12} />Groups & large schools</span>
      <h2 className="mt-5 text-2xl font-black">{plan.name}</h2>
      <p className="mt-1 font-semibold text-slate-400">{plan.audience}</p>
      <p className="mt-7 text-4xl font-black md:text-5xl">{plan.price}</p>
      <ul className="mt-7 space-y-3">
        {plan.features.map((f) => <li key={f} className="flex gap-3 text-sm font-semibold leading-6 text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-400" />{f}</li>)}
      </ul>
      <Link href="/contact" className="btn-secondary-dark mt-auto w-full gap-2" style={{ marginTop: '2rem' }}>{plan.cta} <ArrowRight size={18} /></Link>
    </article>
  );
}

function Calculator() {
  const [students, setStudents] = useState(CAP);
  const over = students > CAP;
  const pct = ((students - 100) / (1500 - 100)) * 100;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <span className="brand-kicker">Cost per student</span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">What ₹10,000 a month means for your school</h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">For a school with 1,000 students, that’s ₹10 per student per month, or ₹120 per student per year. Move the slider to see your own number.</p>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-7 text-white shadow-2xl shadow-orange-200/40 md:p-9">
        <div className="hero-grid absolute inset-0" />
        <div aria-hidden className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-orange-500/25 blur-3xl" />
        <div className="relative">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="students" className="text-sm font-bold text-slate-300">Number of students</label>
            <span className="text-2xl font-black">{over ? '1,000+' : students.toLocaleString('en-IN')}</span>
          </div>
          <input
            id="students" type="range" min={100} max={1500} step={50} value={students}
            onChange={(e) => setStudents(Number(e.target.value))}
            className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full accent-orange-500"
            style={{ background: `linear-gradient(90deg,#f97316 ${pct}%,rgba(255,255,255,.12) ${pct}%)` }}
          />
          <div className="mt-2 flex justify-between text-[11px] font-semibold text-slate-500"><span>100</span><span>1,000</span><span>1,500</span></div>
          <AnimatePresence mode="wait">
            {over ? (
              <motion.div key="over" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-8 rounded-2xl border border-orange-400/30 bg-orange-500/10 p-5">
                <p className="text-lg font-black">Large school & group plan</p>
                <p className="mt-1 text-sm text-slate-300">We’ll give you a quote based on your student count and number of campuses.</p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-300 hover:text-orange-200">Talk to sales <ArrowRight size={15} /></Link>
              </motion.div>
            ) : (
              <motion.div key="in" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Per student / month</p>
                  <p className="mt-2 text-3xl font-black text-orange-400">{inr(MONTHLY / students)}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Per student / year</p>
                  <p className="mt-2 text-3xl font-black text-white">{inr((MONTHLY * 12) / students)}</p>
                </div>
                <p className="col-span-2 text-xs text-slate-500">School plan: ₹10,000 per month for up to 1,000 students. Figures are rounded.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Faq({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-3xl border bg-white transition ${open ? 'border-orange-200 shadow-lg shadow-orange-100/60' : 'border-slate-200 shadow-sm'}`}>
      <h3>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 p-6 text-left text-lg font-black text-slate-950 md:p-7">
          {item.q}
          <ChevronDown size={20} className={`shrink-0 text-orange-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 leading-7 text-slate-600 md:px-7 md:pb-7">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} description={description} path={path} keywords={['school ERP pricing', 'school management software price', 'school ERP cost India', 'EduBridge pricing']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />
      <main>
        {/* Hero + plans */}
        <section className="relative overflow-hidden bg-slate-950 pb-20 pt-16 text-white md:pb-28 md:pt-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mx-auto max-w-7xl px-5 text-center md:px-8">
            <span className="brand-kicker brand-kicker-dark"><Sparkles size={14} className="mr-2" />Pricing</span>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">Simple pricing for <span className="gradient-text">school management software</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">One price, every module, your own branded apps. No per-module charges.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {['Every module included', 'Branded iOS & Android apps', 'No per-module charges'].map((x) => <span key={x} className="pill-dark flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-400" />{x}</span>)}
            </div>
          </motion.div>
          <div className="relative mx-auto mt-14 grid max-w-5xl gap-6 px-5 md:grid-cols-2 md:px-8">
            {plans.map((plan) => <PlanCard key={plan.name} plan={plan} />)}
          </div>
        </section>

        {/* Included */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="brand-kicker">One price covers</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in one plan.</h2>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {included.map(([Icon, label]) => (
                <div key={label} className="group flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 transition sm:gap-3 sm:p-4 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/60">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-orange-400 sm:h-10 sm:w-10 sm:rounded-xl transition group-hover:bg-orange-500 group-hover:text-white"><Icon size={18} /></span>
                  <span className="min-w-0 text-[12.5px] font-bold leading-5 text-slate-800 sm:text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculator */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8"><Calculator /></div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="text-center"><span className="brand-kicker">FAQ</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Pricing questions</h2></div>
            <div className="mt-10 space-y-4">{faqs.map((item) => <Faq key={item.q} item={item} />)}</div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">See EduBridge with <span className="gradient-text">your school’s workflows</span></h2>
            <Link href="/contact" className="btn-primary mt-8">Book a demo <ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
