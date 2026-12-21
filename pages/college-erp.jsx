import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BookOpenCheck, Bot, Briefcase, BusFront, CalendarDays, CheckCircle2, ClipboardCheck, ClipboardList, FileText, GraduationCap,
  Landmark, Library, ListChecks, Network, NotebookPen, Package, Smartphone, Sparkles, UserPlus, UsersRound, Video,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import BrochureCTA from '../components/brochure/BrochureCTA';
import { collegeErpBrochure } from '../data/brochures';
import ProductSpotlights from '../components/ProductSpotlights';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import CollegeDashboardLive from '../components/college/CollegeDashboardLive';
import StructureExplorer from '../components/college/StructureExplorer';
import SgpaCalculator from '../components/college/SgpaCalculator';
import PlacementBoard from '../components/college/PlacementBoard';

const base = 'https://www.edubridgeerp.in';
const path = '/college-erp';
const pageUrl = `${base}${path}`;
const title = 'College ERP & College Management Software in India | EduBridge';
const description = 'College ERP + LMS: programs, semesters and credits, lecture attendance, SGPA/CGPA results with backlogs, placements, fees and branded apps. Book a free demo.';

const heroPoints = [
  'Department → Program → Batch → Semester → Paper, with credits',
  'Semester results with SGPA, CGPA and a backlog/reappear register',
  'Lecture-wise attendance, LMS, online classes and AI assessments',
  'Training & placement cell, fees, transport, HR and branded apps',
];

const lms = [
  [ListChecks, 'Syllabus planning & tracking', 'Planned vs completed syllabus with coordinator monitoring and AI-supported import.'],
  [NotebookPen, 'Lesson plans', 'Faculty lesson planning, academic diary and review.'],
  [ClipboardList, 'Assignments', 'Create, assign, collect submissions and evaluate.'],
  [ClipboardCheck, 'Online & offline assessments', 'AI question generation, online attempts, scanned answers and evaluation.'],
  [Video, 'Online classes', 'Zoom-linked classes connected to the timetable.'],
  [GraduationCap, 'Faculty KPI', 'Syllabus progress, assessment work and approved KPI indicators.'],
  [BookOpenCheck, 'Digital academic diary', 'Daily academic communication with coordinator monitoring.'],
  [CalendarDays, 'Academic calendar', 'Events, deadlines and academic coordination.'],
  [Bot, 'Ask EduBridge AI', 'AI answers for management over live institutional data.'],
];

const more = [
  [CalendarDays, 'Timetable & workload', 'Program and semester timetables, lab periods, faculty clash checks and weekly load.', '/college-timetable-software'],
  [UserPlus, 'Admissions CRM', 'Programme-wise enquiries, counsellors, follow-ups and conversion to enrollment.', '/admission-crm'],
  [ClipboardCheck, 'Lecture attendance', 'Attendance by lecture and subject, from the faculty app.', '/college-lecture-attendance-software'],
  [FileText, 'Examinations', 'Date sheets, seating plans, invigilation, answer scripts and marks.', '/college-examination-management-software'],
  [Landmark, 'Fees', 'Fee structures, concessions, online payment (HDFC SmartGateway, PayU), receipts and dues.', '/school-fee-management-software'],
  [BusFront, 'Transport', 'Routes, live GPS, pickup and drop attendance and transport fees.', '/school-college-transport-management-software'],
  [UsersRound, 'HR & payroll', 'Faculty records, geo-fenced punch, leave and payroll with PF, ESI and TDS.', '/school-hr-payroll-software'],
  [Library, 'Library', 'Catalogue, issue and return, borrower history.', '/library'],
  [Package, 'Inventory', 'Department, lab and store inventory with issue and return.', '/school-college-inventory-management-software'],
  [Smartphone, 'Branded apps', 'Your college’s own iOS and Android apps for students, faculty and staff.', '/mobile-app'],
  [Network, 'Group of colleges', 'Several colleges or campuses with central management visibility.', '/group-of-colleges-management-software'],
];

const roles = [
  ['Principal / Director', 'College dashboard: students, programs, departments, backlogs and placements on one screen.'],
  ['HOD', 'Department view: programs, batches, papers, faculty mapping, syllabus progress and results.'],
  ['Faculty', 'Lectures, attendance, lesson plans, assignments, assessments and marks from web or app.'],
  ['Students', 'Timetable, attendance, assignments, study material, results, fees and placement drives.'],
  ['Exam cell', 'Marks entry, SGPA/CGPA, backlog register and semester results.'],
  ['Placement officer', 'Drives, registrations, shortlists, selections and joined students.'],
];

const faqs = [
  { q: 'What is a college ERP?', a: 'A college ERP is one system that runs a college’s admissions, academic structure, attendance, LMS, examinations, results, fees, placements and administration, with every module sharing the same student and faculty records.' },
  { q: 'Does EduBridge support semesters and the credit system?', a: 'Yes. You set up Department → Program → Batch → Semester → Subject/Paper. Each paper carries credits, type (theory, practical, project) and internal, external and practical marks.' },
  { q: 'How does EduBridge calculate SGPA and CGPA?', a: 'Each paper’s total marks are converted to a percentage and a grade point using your grade scale. SGPA is the sum of grade point × credits divided by registered credits. CGPA is the credit-weighted average of SGPAs across semesters.' },
  { q: 'Can we use our university’s grade scale?', a: 'Yes. The grade scale and minimum pass marks are configurable, so results follow your university’s rules.' },
  { q: 'How are backlogs and reappears handled?', a: 'A failed or absent paper automatically opens a backlog in the reappear register. When the student passes on a later attempt, the backlog is cleared.' },
  { q: 'Does EduBridge support lecture-wise attendance?', a: 'Yes. Faculty mark attendance by lecture and subject from the app or web, and students and HODs see it.' },
  { q: 'Does the college ERP include timetable management?', a: 'Yes. Timetables are built for each program, semester and section with lecture, lab and tutorial periods. Faculty clashes are flagged before saving, and each faculty member’s weekly load is shown against minimum and maximum hours.' },
  { q: 'Is there an LMS for colleges?', a: 'Yes. Syllabus tracking, lesson plans, assignments with submissions, online and offline assessments, Zoom-linked online classes, digital diary and academic calendar are included.' },
  { q: 'Does it have a training and placement module?', a: 'Yes. The placement cell plans drives and tracks each student from registered to shortlisted, selected and joined.' },
  { q: 'Can faculty be mapped to papers and batches?', a: 'Yes. Faculty are mapped to a subject/paper, program, batch and section, with a primary faculty marked.' },
  { q: 'Is EduBridge AI-powered?', a: 'Yes. AI helps with question generation, lesson plans, assessments and evaluation of scanned answers, and management can ask questions over live college data. Faculty review academic output before it is published.' },
  { q: 'Can colleges collect fees online?', a: 'Yes. Students pay online through HDFC SmartGateway or PayU, receipts are generated automatically and dues are tracked.' },
  { q: 'Does it work for a group of colleges?', a: 'Yes. Several colleges or campuses can run on EduBridge with central management visibility and campus-level control.' },
  { q: 'Do students and faculty get a mobile app?', a: 'Yes. Your college gets its own branded iOS and Android apps for students, faculty and staff.' },
  { q: 'How much does the college ERP cost?', a: 'Pricing depends on student strength and the number of campuses. Book a demo and we’ll send a quote for your college.' },
];

const related = [
  ['/college-timetable-software', 'College timetable software'],
  ['/college-lecture-attendance-software', 'College lecture attendance'],
  ['/college-examination-management-software', 'College examination management'],
  ['/group-of-colleges-management-software', 'Group of colleges'],
  ['/admission-crm', 'Admission CRM'],
  ['/ai-assessment-evaluation-school', 'AI assessment & evaluation'],
  ['/school-management-software', 'School management software'],
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-IN' },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge College ERP + LMS', url: pageUrl,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'College Management Software', operatingSystem: 'Web, Android, iOS', image: `${base}/og-image.png`, description,
    provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' },
    featureList: ['Academic structure with credits', 'SGPA and CGPA', 'Backlog / reappear register', 'Lecture-wise attendance', 'College LMS', 'Online classes', 'AI assessments', 'Training & placement cell', 'Fees & online payment', 'Transport', 'HR & payroll', 'Library', 'Inventory', 'Branded mobile apps'],
  },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'College ERP', item: pageUrl }] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

function Head2({ kicker, id, children, sub, center }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-800">{kicker}</span>
      <h2 id={id} className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{children}</h2>
      {sub && <p className="mt-5 text-lg leading-8 text-slate-600">{sub}</p>}
    </Reveal>
  );
}

export default function CollegeErpPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        image="/images/screenshots/college-erp.png"
        keywords={['college ERP', 'college management software', 'college ERP software India', 'college management system', 'SGPA CGPA software', 'college LMS', 'placement management software', 'university ERP']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-[radial-gradient(900px_520px_at_92%_0%,rgba(79,70,229,.14),transparent_60%),radial-gradient(700px_460px_at_0%_100%,rgba(251,146,60,.12),transparent_60%),linear-gradient(180deg,#f7f7ff,#fff)]">
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-indigo-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">College ERP</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-800"><Sparkles size={14} /> College ERP + LMS</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  College ERP built for <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">semesters, credits and placements</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge College ERP runs your academic structure, lecture attendance, LMS, semester results, placements, fees and administration in one system, on web and in your college’s own iOS and Android apps.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#sgpa" className="hx-btn-light">Try the SGPA calculator <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><CollegeDashboardLive /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-white py-16 md:py-24" aria-labelledby="structure-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Academic structure" id="structure-title" sub="Set up your college the way your university works. Click through a department to see programs, batches, papers, credits and faculty mapping.">
                Department → Program → Batch → Semester → Paper
              </Head2>
              <Reveal><StructureExplorer /></Reveal>
            </div>
          </section>

          <section id="sgpa" className="scroll-mt-24 bg-slate-50/70 py-16 md:py-24" aria-labelledby="sgpa-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Results · SGPA / CGPA · backlogs" id="sgpa-title" sub="Enter internal, external and practical marks. EduBridge grades each paper, works out SGPA and CGPA from credits, and opens or clears backlogs on its own. Try it: drop a mark below the pass line.">
                Semester results that calculate themselves
              </Head2>
              <Reveal><SgpaCalculator /></Reveal>
              <p className="mt-5 text-center text-xs font-semibold text-slate-500">Same rules as the EduBridge results engine. Grade scale and pass marks are set to your university’s rules.</p>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="placement-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Training & placement cell" id="placement-title" sub="Plan drives and move each student from registered to shortlisted, selected and joined. Try moving a student.">
                Placements tracked from drive to joining
              </Head2>
              <Reveal><PlacementBoard /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-indigo-50/60 to-white py-16 md:py-24" aria-labelledby="lms-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="College LMS & AI" id="lms-title" sub="Teaching and learning stay connected to the ERP: the same students, faculty, programs and papers.">
                Teaching, learning and academic intelligence
              </Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {lms.map(([Icon, h, t], i) => (
                  <Reveal key={h} delay={(i % 3) * 0.05} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Who uses it" id="roles-title">A workspace for every role on campus</Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {roles.map(([r, t]) => (
                  <Reveal key={r} className="flex h-full gap-4 rounded-3xl bg-slate-950 p-6 text-white">
                    <Briefcase size={20} className="mt-1 shrink-0 text-indigo-300" />
                    <div><h3 className="font-black">{r}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{t}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-50/70 py-16 md:py-24" aria-labelledby="more-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="The rest of the campus" id="more-title">Admissions to payroll, all connected</Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {more.map(([Icon, h, t, href]) => (
                  <Reveal key={h} className="h-full">
                    <Link href={href} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
                      <Icon size={20} className="text-indigo-600" />
                      <h3 className="mt-3 font-black text-slate-950 group-hover:text-indigo-700">{h}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">{t}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-indigo-700">Learn more <ArrowRight size={13} /></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head2 kicker="FAQ" id="faq-title" center>College ERP: FAQs</Head2>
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

          <ProductSpotlights chatbotText="Answer applicants’ course, eligibility and campus-visit questions on your college website 24/7." fieldproText="Run Class XII outreach with field executive and manager apps: register scanning, school visits, targets and approvals." />
          <BrochureCTA brochure={collegeErpBrochure} location="college_product_page" className="py-12" />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
