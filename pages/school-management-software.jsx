import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BrainCircuit, CheckCircle2, Layers3, MessageCircle, ShieldCheck, Smartphone, Sparkles, UsersRound, X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import BrochureCTA from '../components/brochure/BrochureCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import SchoolDayLive from '../components/sms/SchoolDayLive';
import OneEntryEverywhere from '../components/sms/OneEntryEverywhere';
import ModuleExplorer from '../components/sms/ModuleExplorer';
import PlanEstimator from '../components/sms/PlanEstimator';

const base = 'https://www.edubridgeerp.in';
const path = '/school-management-software';
const pageUrl = `${base}${path}`;

const title = 'School Management Software & School ERP in India | EduBridge';
const description = 'School ERP trusted by 400+ schools: admissions, attendance, exams, fees, transport, HR and your own branded parent app, from ₹10,000/month. Book a free demo.';

const heroPoints = [
  'Admissions to report cards, fees to bus tracking, in one system',
  'Web ERP plus iOS and Android apps in your school’s name',
  'Every role has its own login: principal, teachers, parents, accounts, drivers and more',
  'All modules from ₹10,000 per month for up to 1,000 students',
];

const roles = [
  ['Principal & management', 'Whole-school dashboard, approvals, Teacher 360° and AI insights.'],
  ['Teachers', 'Attendance, timetable, lesson plans, diary, assignments and marks from the phone.'],
  ['Parents', 'Attendance alerts, homework, fees, bus location, circulars and report cards.'],
  ['Students', 'Timetable, assignments, study material, results and secure chat with teachers.'],
  ['Accounts', 'Fee collection, receipts, dues, concessions and reports.'],
  ['Exam cell', 'Date sheets, seating, invigilation, marks locking and report cards.'],
  ['Transport', 'Routes, live GPS, bus attendance and driver app.'],
  ['HR & front office', 'Staff attendance, leave, payroll, visitors and gate passes.'],
];

const compare = [
  ['Student records', 'Copied across Excel sheets and registers', 'One record used by every module'],
  ['Parent updates', 'Calls and WhatsApp groups', 'Branded app with alerts, fees, bus and results'],
  ['Fee collection', 'Cash counters and manual receipts', 'Online payment, automatic receipts and dues'],
  ['Report cards', 'Typed out at the end of term', 'Generated from locked marks in your format'],
  ['Absent teacher', 'Coordinator phones around for a substitute', 'Substitute suggested by free period and workload'],
  ['Principal’s view', 'Asks each office for a report', 'Live dashboard on web and mobile'],
];

const steps = [
  ['Demo', 'We show the workflows that matter to your school, in 30–45 minutes.'],
  ['Setup', 'We configure classes, fee structures, timetables and your branded apps.'],
  ['Data migration', 'We import student, staff and fee records from Excel or your old system.'],
  ['Training', 'Admin staff, teachers and principals get role-wise training.'],
  ['Go live', 'Parents download your app and your team starts work in EduBridge.'],
];

const faqs = [
  { q: 'What is school management software?', a: 'School management software, also called a school ERP, brings a school’s daily work into one system: admissions, attendance, timetables, exams, report cards, fees, transport, HR and parent communication, all sharing the same student records.' },
  { q: 'How much does school management software cost in India?', a: 'EduBridge costs ₹10,000 per month for up to 1,000 students, with all modules, the LMS and branded apps included. Larger schools and groups get a custom quote.' },
  { q: 'What is the difference between a school ERP and school management software?', a: 'They mean the same thing. Both describe one system that runs a school’s admissions, academics, exams, fees and operations.' },
  { q: 'Which modules are included?', a: 'Admissions and enquiry CRM, attendance, timetable and substitution, LMS, exams and report cards, fees and online payment, transport with GPS, HR and payroll, inventory, library, visitors and gate passes, circulars, secure chat, AI tools and branded mobile apps. There are no per-module charges.' },
  { q: 'Does EduBridge work for CBSE and state board schools?', a: 'Yes. It includes CBSE report card formats, a report card designer for your own layout, a CBSE Result Analyzer and exam workflows built for Indian boards.' },
  { q: 'Can parents pay fees online?', a: 'Yes. Parents pay through the app or a payment link via HDFC SmartGateway or PayU. Receipts and ledgers update automatically, and reminders go by SMS, email, WhatsApp and app.' },
  { q: 'Can we track school buses live?', a: 'Yes. Parents and staff see live GPS bus location, parents are alerted as the bus nears their stop, and pickup and drop attendance is recorded on the bus.' },
  { q: 'Will the app carry our school’s name?', a: 'Yes. Your school’s iOS and Android apps carry your name and logo, and they’re included in every plan.' },
  { q: 'Is there a mobile app for teachers and staff?', a: 'Yes. Teachers, staff, drivers and management use the same app with role-based screens: attendance, marks, diary, approvals, punch in/out and more.' },
  { q: 'Does it include HR and payroll?', a: 'Yes. Staff punch in and out from the mobile app with geo-fencing, leave is applied and approved in the app, and payroll includes PF, ESI, TDS and professional tax with payslips.' },
  { q: 'Does EduBridge use AI?', a: 'Yes. AI drafts lesson plans, question papers, worksheets and assessments from your syllabus, helps evaluate scanned answer sheets, and flags students whose attendance or marks are slipping. Teachers review everything before it is published.' },
  { q: 'Can you move our data from our current software?', a: 'Yes. We import student, staff and fee data from Excel or your current system during setup.' },
  { q: 'Can one system run several schools?', a: 'Yes. A group of schools can run on EduBridge with central management visibility and campus-level control.' },
  { q: 'Is EduBridge accounting software like Tally?', a: 'No. EduBridge handles fee management: structures, collection, receipts, dues and reports exported to Excel and PDF. It does not replace your accounting ledger.' },
];

const related = [
  ['/school-management-system', 'How a school management system works'],
  ['/ai-school-management-software', 'AI school management software'],
  ['/school-fee-management-software', 'Fee management'],
  ['/school-examination-management-software', 'Exam management'],
  ['/school-timetable-software', 'School timetable software'],
  ['/teacher-performance-appraisal-software', 'Teacher performance and appraisal'],
  ['/parent-app-for-schools', 'Parent app'],
  ['/parent-teacher-meeting-management-software', 'Parent-teacher meetings'],
  ['/college-erp', 'College ERP'],
  ['/pricing', 'Pricing'],
  ['/how-to-choose-school-erp', 'How to choose a school ERP'],
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${base}/#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-IN' },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${base}/#software`, name: 'EduBridge ERP + LMS', url: `${base}/`,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'School Management Software', operatingSystem: 'Web, Android, iOS', image: `${base}/og-image.png`, description,
    offers: { '@type': 'Offer', price: '10000', priceCurrency: 'INR', availability: 'https://schema.org/InStock', description: 'Per month, up to 1,000 students, all modules and branded apps included' },
    provider: { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/` },
    areaServed: { '@type': 'Country', name: 'India' },
    featureList: ['Admissions CRM', 'Attendance', 'Timetable & substitution', 'LMS', 'Exams & report cards', 'Fees & online payment', 'Transport & GPS', 'HR & payroll', 'Inventory', 'Library', 'Circulars & secure chat', 'AI tools', 'Branded mobile apps'],
  },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'School Management Software', item: pageUrl }] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to switch your school to EduBridge', step: steps.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

function Head2({ kicker, id, children, sub, center }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className="brand-kicker">{kicker}</span>
      <h2 id={id} className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{children}</h2>
      {sub && <p className="mt-5 text-lg leading-8 text-slate-600">{sub}</p>}
    </Reveal>
  );
}

export default function SchoolManagementSoftware() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['school management software', 'school management software India', 'school ERP software', 'school ERP', 'school management system', 'school management software price', 'school software with parent app']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_15%_20%,#f97316_0,transparent_32%),radial-gradient(circle_at_90%_10%,#0ea5e9_0,transparent_28%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.95fr_1.05fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span className="text-orange-300">School Management Software</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-black uppercase tracking-[.15em] text-orange-300"><Sparkles size={14} /> School ERP + LMS + Apps</span>
                <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-5xl lg:text-[3.3rem]">
                  School management software that runs your <span className="bg-gradient-to-r from-orange-300 to-amber-200 bg-clip-text text-transparent">whole school day</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                  400+ schools run admissions, attendance, exams, fees, transport, HR and parent communication on EduBridge. One system on web, iOS and Android, with apps in your school’s own name.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-400" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#pricing" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10">Check your price</a>
                  <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10"><MessageCircle size={17} /> WhatsApp us</a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><SchoolDayLive /></Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="flow-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Why one system" id="flow-title" sub="In EduBridge every module shares the same student, staff and fee records. Pick an action and watch where it shows up.">
                Enter it once. Everyone sees it.
              </Head2>
              <OneEntryEverywhere />
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="modules-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="What EduBridge covers" id="modules-title" sub="Eight areas, one login per person. Pick an area to see what’s inside.">
                Everything your school runs, in one system
              </Head2>
              <ModuleExplorer />
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Built for every role" id="roles-title" sub="Each person gets the screens they need on web and in the mobile app, and nothing they shouldn’t see.">
                A workspace for everyone in your school
              </Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(([r, t], i) => (
                  <Reveal key={r} delay={(i % 4) * 0.05} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><UsersRound size={19} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{r}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </div>
              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                {[
                  [Smartphone, 'Your school’s own app', 'Parents download an app with your school’s name and logo, not ours. Included in every plan.', '/branded-mobile-apps-for-schools-colleges'],
                  [BrainCircuit, 'AI that saves teachers time', 'Lesson plans, question papers, worksheets and assessments drafted from your syllabus. Teachers review before publishing.', '/ai-school-management-software'],
                  [Layers3, 'Student & Teacher 360°', 'Everything about a student or teacher on one screen, for the people allowed to see it.', '/student-360-view'],
                ].map(([Icon, h, t, href]) => (
                  <Reveal key={h}>
                    <Link href={href} className="group flex h-full items-start gap-4 rounded-3xl bg-slate-950 p-6 text-white transition hover:-translate-y-1">
                      <Icon size={22} className="mt-0.5 shrink-0 text-orange-300" />
                      <span><b className="block font-black group-hover:text-orange-300">{h}</b><span className="mt-1 block text-sm leading-6 text-slate-300">{t}</span></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-orange-50/50 to-white py-16 md:py-24" aria-labelledby="compare-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Head2 kicker="Before and after" id="compare-title">Registers and WhatsApp vs EduBridge</Head2>
              <Reveal className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-950 text-white"><tr><th scope="col" className="p-4">&nbsp;</th><th scope="col" className="p-4">Without a school ERP</th><th scope="col" className="p-4">With EduBridge</th></tr></thead>
                  <tbody>
                    {compare.map(([a, b, c]) => (
                      <tr key={a} className="border-t border-slate-100">
                        <th scope="row" className="p-4 font-black text-slate-950">{a}</th>
                        <td className="p-4 text-slate-500"><span className="flex gap-2"><X size={16} className="mt-0.5 shrink-0 text-red-400" />{b}</span></td>
                        <td className="p-4 font-semibold text-slate-800"><span className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />{c}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              <Reveal className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  <>Report card designer for CBSE formats, plus your own custom layouts</>,
                  <>Free <Link href="/cbse-analyzer" className="text-orange-700 underline underline-offset-4">CBSE Result Analyzer</Link> for board results, and an <Link href="/ai-result-analyzer-for-schools" className="text-orange-700 underline underline-offset-4">AI Result Analyzer</Link> for school exams kept in Excel</>,
                  <>Fees in ₹ with HDFC SmartGateway and PayU</>,
                  <>Role-based access and every change kept on record</>,
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <ShieldCheck className="mt-0.5 shrink-0 text-orange-500" size={20} />
                    <p className="font-bold leading-6 text-slate-800">{item}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </section>

          <section id="pricing" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="pricing-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Head2 kicker="Simple pricing" id="pricing-title" sub="One price, every module. Move the slider to see yours.">What will EduBridge cost your school?</Head2>
              <Reveal><PlanEstimator /></Reveal>
            </div>
          </section>

          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="steps-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Getting started" id="steps-title">How switching to EduBridge works</Head2>
              <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
                {steps.map(([name, text], index) => (
                  <Reveal as="li" key={name} delay={index * 0.05} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-white">{index + 1}</span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head2 kicker="FAQ" id="faq-title" center>School management software: FAQs</Head2>
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><ArrowRight size={14} /> {label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <BrochureCTA location="school_erp_page" className="pb-16" />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
