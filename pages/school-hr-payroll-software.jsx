import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarCheck2,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  FolderLock,
  IdCard,
  Landmark,
  Mail,
  MapPin,
  Receipt,
  RefreshCw,
  Repeat,
  ShieldCheck,
  Smartphone,
  UserCog,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import PayrollRunBoard from '../components/hr/PayrollRunBoard';
import GeoPunch from '../components/hr/GeoPunch';
import LeaveFlow from '../components/hr/LeaveFlow';
import PayslipCalculator from '../components/hr/PayslipCalculator';
import s from '../styles/HR.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-hr-payroll-software';
const title = 'HR & Payroll Software for Schools & Colleges | EduBridge';
const description =
  'School HR and payroll: geo-fenced app punch in/out, leave with auto balances, holidays, salary structures, payroll with PF and TDS, payslips emailed to staff.';

const heroPoints = [
  'Staff punch in and out from the app, only inside the campus radius',
  'Leave requests, approvals and balances that update by themselves',
  'Payroll calculated from attendance, leave and holidays, with PF and TDS',
  'Payslips emailed to every employee and kept in My Payslips',
];

const flow = [
  { icon: MapPin, title: 'Attendance', text: 'App punch in/out or HR marking, every day.' },
  { icon: CalendarCheck2, title: 'Leave', text: 'Approved leave marks the days and updates balances.' },
  { icon: CalendarDays, title: 'Holidays', text: 'Holiday calendar sets the month’s working days.' },
  { icon: Repeat, title: 'Generate run', text: 'Payroll for all staff from salary structures.' },
  { icon: BadgeCheck, title: 'Review & publish', text: 'Check the draft, then publish payslips.' },
  { icon: Wallet, title: 'Mark paid', text: 'Close the month; payslips stay in My Payslips.' },
];

const roles = [
  { icon: UserCog, who: 'HR & accounts', points: ['Employee records and login accounts', 'Mark or correct staff attendance', 'Leave types and holiday calendar', 'Salary structures and monthly payroll', 'Email payslips to all staff at once', 'Attendance registers and payroll reports'] },
  { icon: UserRound, who: 'Teachers & staff', points: ['Punch in and out from the app', 'See their own attendance calendar', 'Apply for leave and check balances', 'Payslip by email every month', 'Download past payslips as PDF', 'See the holiday calendar'] },
  { icon: Landmark, who: 'Principal & HODs', points: ['Approve or reject leave requests', 'See who is absent today', 'Plan substitutions for absent teachers', 'Staff attendance summaries', 'Review staff duties and responsibilities'] },
  { icon: Briefcase, who: 'Management', points: ['Monthly payroll totals at a glance', 'Draft, published and paid status', 'Every campus in one system', 'Records ready for audits', 'One price with all modules'] },
];

const features = [
  { icon: Users, title: 'Employee records', text: 'One profile per employee with department, role, contact details and login account, plus a staff directory.' },
  { icon: MapPin, title: 'Geo-fenced punch in/out', text: 'Staff punch from the mobile app only inside the campus attendance radius; the location is saved with each punch.' },
  { icon: ClipboardList, title: 'HR attendance marking', text: 'HR can mark or correct attendance for a day or a date range: present, absent, half day, short leave, leave or holiday.' },
  { icon: FileSpreadsheet, title: 'Monthly attendance register', text: 'Month-wise registers and summaries for every employee, ready for payroll.' },
  { icon: CalendarCheck2, title: 'Leave types & accrual', text: 'Leave that accrues monthly, yearly or by days worked, with a yearly limit and carry-forward.' },
  { icon: RefreshCw, title: 'Automatic leave balances', text: 'Approving a request reduces the balance and marks those days as leave in attendance.' },
  { icon: CalendarRange, title: 'Holiday calendar', text: 'Holidays and teaching days are set once and used by attendance, payroll and academic planning.' },
  { icon: Receipt, title: 'Salary structures', text: 'Basic, HRA, conveyance, medical, special and other allowances, with PF, ESI, professional tax, TDS and other deductions.' },
  { icon: Repeat, title: 'Payroll runs', text: 'Generate the month’s payroll for all staff; loss of pay is calculated from attendance automatically.' },
  { icon: Mail, title: 'Payslips by email', text: 'Published payslips are emailed to employees and stay downloadable as PDFs in My Payslips.' },
  { icon: FolderLock, title: 'Document vault', text: 'Store and verify employee documents, with issued letters and certificates on record.' },
  { icon: IdCard, title: 'Staff ID cards', text: 'Generate employee ID cards from templates for the whole staff.' },
];

const faqs = [
  { q: 'What is HR and payroll software for schools?', a: 'It keeps every staff member’s record, attendance, leave and holidays in one system, calculates monthly payroll from salary structures and attendance, and sends payslips to employees. EduBridge does this for both schools and colleges.' },
  { q: 'How do teachers mark attendance?', a: 'Teachers and staff punch in and out from the EduBridge mobile app. HR can also mark or correct attendance for a single day or a date range.' },
  { q: 'Can staff punch in from home?', a: 'No. A punch is accepted only inside the campus attendance radius (150 metres by default, set per campus). Outside it, the app shows how far away the person is and does not record the punch. The location is saved with every punch.' },
  { q: 'Is biometric attendance required?', a: 'No. Attendance works from the mobile app with location checking, so there is no biometric device to buy or maintain.' },
  { q: 'How is loss of pay calculated?', a: 'Working days are the calendar days minus Sundays and holidays. Per-day gross is the gross salary divided by working days. Loss-of-pay days are absent days, plus half a day for each half day without pay, plus a set fraction (0.25 by default) for each short leave. Loss of pay is per-day gross multiplied by loss-of-pay days.' },
  { q: 'Does payroll handle PF and TDS?', a: 'Yes. PF and TDS are part of each employee’s salary structure and are deducted in the monthly payroll run, along with ESI, professional tax and other deductions where they apply. Every deduction is shown on the payslip.' },
  { q: 'What salary components are supported?', a: 'Basic salary, HRA, conveyance allowance, medical allowance, special allowance and other allowances on the earnings side, and PF, ESI, professional tax, TDS and other deductions on the deductions side.' },
  { q: 'Are payslips emailed to employees?', a: 'Yes. When a payroll run is published, every employee receives their payslip by email and can download current and past payslips as PDFs from My Payslips.' },
  { q: 'Can we review payroll before publishing?', a: 'Yes. Each payroll run starts as a draft. HR reviews it, then publishes the payslips and later marks the run as paid.' },
  { q: 'How does leave management work?', a: 'Staff apply for leave from the app or web. HR, the HOD or the principal approves or rejects it. On approval, the leave balance reduces automatically and those days are marked as leave in attendance, so payroll treats them as paid leave.' },
  { q: 'Can leave accrue and carry forward?', a: 'Yes. Each leave type can accrue monthly, yearly or by days worked, with a maximum per year and an option to carry the balance forward.' },
  { q: 'Is it connected to substitution and teacher performance?', a: 'Yes. Teacher absences from staff attendance and leave feed substitution planning in the timetable, and the same staff records are used for teacher performance and appraisal.' },
  { q: 'Does it work for teaching and non-teaching staff?', a: 'Yes. Teachers, office staff, drivers, lab assistants and all other employees are managed in the same HR system.' },
  { q: 'Does it work for colleges and multi-campus groups?', a: 'Yes. Colleges use the same employee records, attendance, leave and payroll organised by department, and each campus can have its own location and attendance radius.' },
  { q: 'Is HR and payroll included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules, including HR and payroll. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/school-substitution-management-software', 'Substitution management'],
  ['/teacher-performance-appraisal-software', 'Teacher performance & appraisal'],
  ['/school-timetable-software', 'Timetable software'],
  ['/school-certificate-generation-software', 'Relieving letters & pay certificates'],
  ['/modules/document-vault', 'Document vault'],
  ['/branded-mobile-apps-for-schools-colleges', 'Staff mobile app'],
];

export default function HRPayrollPage() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge HR & Payroll', applicationCategory: 'BusinessApplication', applicationSubCategory: 'School HR and payroll software', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: features.map((f) => f.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'HR & Payroll Software', item: url }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to run monthly school payroll in EduBridge', description: 'From daily staff attendance to published payslips.', step: flow.map((f, i) => ({ '@type': 'HowToStep', position: i + 1, name: f.title, text: f.text })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['school HR software', 'school payroll software', 'HR and payroll software for schools', 'college HR payroll software', 'staff attendance app for schools', 'geo-fenced staff attendance', 'leave management system for schools', 'payslip software India', 'teacher payroll software India']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-emerald-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">HR & Payroll</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-emerald-800"><Wallet size={14} /> HR & Payroll</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  HR and payroll software for schools, from <span className="bg-gradient-to-r from-emerald-600 to-orange-500 bg-clip-text text-transparent">punch-in to payslip</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge connects staff attendance, leave, holidays and salary structures, so the monthly payroll calculates itself. HR reviews it, publishes it, and every employee gets their payslip by email.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#payslip" className="hx-btn-light">Try the payslip calculator <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><PayrollRunBoard /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-14 md:py-20" aria-labelledby="flow-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">How payroll runs</span>
                <h2 id="flow-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Every day feeds the month-end payroll</h2>
                <p className="mt-4 leading-7 text-slate-600">Attendance, leave and holidays use the same employee record, so nothing is typed twice and payroll is never built from a spreadsheet.</p>
              </Reveal>
              <ol className={`${s.flow} mt-9`}>
                {flow.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal as="li" key={t} delay={i * 0.05}>
                    <span><Icon size={18} /></span>
                    <h3>{t}</h3>
                    <p>{text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="punch-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
              <Reveal>
                <span className="brand-kicker">Staff attendance app</span>
                <h2 id="punch-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Punch in only on campus. No biometric machine needed.</h2>
                <p className="mt-5 leading-7 text-slate-600">Teachers and staff punch in and out from the EduBridge app. The app checks the distance to the nearest campus and records the punch only inside its attendance radius, saving the location with it.</p>
                <ul className="mt-6 grid gap-3">
                  {['Attendance radius set per campus (150 m by default)', 'Punch rejected outside the radius, with the distance shown', 'In and out times with location for every day', 'HR can still mark or correct attendance for any date range'].map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" /> {p}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="min-w-0"><GeoPunch /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-emerald-50/50 to-white py-16 md:py-24" aria-labelledby="leave-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Leave management</span>
                <h2 id="leave-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Apply, approve, done. Balances and attendance update themselves.</h2>
                <p className="mt-5 leading-7 text-slate-600">Leave types accrue monthly, yearly or by days worked, with a yearly limit and carry-forward. When a request is approved, the balance reduces and the days are marked as leave, so payroll pays them correctly.</p>
              </Reveal>
              <LeaveFlow />
            </div>
          </section>

          <section id="payslip" className="py-16 md:py-24" aria-labelledby="payslip-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Payslip calculator</span>
                <h2 id="payslip-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">See exactly how a payslip is calculated</h2>
                <p className="mt-5 leading-7 text-slate-600">This uses the same rules as EduBridge payroll. Add an absent day, a half day without pay or a short leave, and the loss of pay and net salary update instantly.</p>
              </Reveal>
              <PayslipCalculator />
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who uses it</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">HR runs it, staff serve themselves, leaders approve</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(({ icon: Icon, who, points }, i) => (
                  <Reveal key={who} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <ul className="mt-3 space-y-2">
                      {points.map((p) => <li key={p} className="flex items-start gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge HR & Payroll</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-slate-950 p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><Smartphone size={22} /></span>
                  <div>
                    <h3 className="text-xl font-black">Connected to the rest of EduBridge</h3>
                    <p className="mt-1 text-slate-300">Absent teachers flow into substitution planning, and the same staff records power teacher performance, certificates and the document vault.</p>
                  </div>
                </div>
                <Link href="/school-substitution-management-software" className="hx-btn-light shrink-0">See substitution <ArrowRight size={18} /></Link>
              </Reveal>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">School HR & payroll software: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><FileText size={14} /> {label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
