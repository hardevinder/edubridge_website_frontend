import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  FileSearch,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  History,
  Landmark,
  LockKeyhole,
  MessagesSquare,
  Printer,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  UserRoundCog,
  UsersRound,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import PortalPreview from '../components/student360/PortalPreview';
import TimelineExplorer from '../components/student360/TimelineExplorer';
import { categories } from '../components/student360/data';
import s from '../styles/Student360.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/student-360-view';
const title = 'Student 360 View Software for Schools & Colleges | EduBridge';
const description =
  'See every student in one read-only 360° view: fees, attendance, marks, assignments, diary, health, discipline, documents, transport and a lifetime timeline.';

const heroPoints = [
  'One screen for fees, attendance, academics, diary, timetable and library',
  'A lifetime timeline from admission day, across ten areas of school life',
  '“Needs attention” highlights, filters, search and print to PDF',
  'Read only, so opening a student never changes their records',
];

const flow = [
  { icon: Search, title: 'Search a student', text: 'Find any student by name or admission number.' },
  { icon: Eye, title: 'Open Student 360°', text: 'See exactly what the student portal shows, in read-only mode.' },
  { icon: History, title: 'Review the timeline', text: 'Filter by area and date, search, and spot what needs attention.' },
  { icon: ArrowRight, title: 'Act in the right module', text: 'Go to fees, attendance or discipline when something needs doing.' },
];

const areaText = {
  academic: 'Assessments, exam results and assignment submissions with marks and feedback.',
  attendance: 'Daily school attendance, absences and leave, with routine days hidden until you need them.',
  wellbeing: 'Teacher diary remarks and anecdotal observations about behaviour, readiness and participation.',
  health: 'Growth measurements such as height and weight over the years.',
  documents: 'Uploaded and verified documents, issued certificates and parent consent responses.',
  recognition: 'Awards, certificates of merit and other recognition.',
  discipline: 'Incidents and the follow-up taken, so nothing is forgotten.',
  transport: 'Pickup and drop boarding records for the student’s route.',
  activities: 'Event participation, achievements and leadership roles such as house captain.',
  administrative: 'The student journey: admission, promotions and class changes.',
};

const uses = [
  { icon: MessagesSquare, title: 'Parent–teacher meetings', text: 'Coordinators walk in with attendance, marks, remarks and fee status on one screen instead of five registers.', href: '/parent-teacher-meeting-management-software', link: 'PTM management software' },
  { icon: HandCoins, title: 'Fee and office queries', text: 'Answer a parent at the counter with dues, payments and documents already in front of you.' },
  { icon: HeartHandshake, title: 'Counselling and follow-up', text: 'See the pattern behind a problem: absences, late arrivals, remarks and earlier follow-ups.' },
  { icon: UserCheck, title: 'New class teacher', text: 'Understand every student in a new class at the start of the session in minutes.' },
  { icon: FileSearch, title: 'Certificates and TC', text: 'Check the record, documents and dues before issuing a transfer or bonafide certificate.' },
  { icon: Landmark, title: 'Principal reviews', text: 'Review a student’s full journey before a meeting, award or disciplinary decision.' },
];

const roles = [
  { icon: Landmark, who: 'Principal', points: ['Full student history before any decision', 'Needs-attention events at a glance', 'Print the timeline for meetings'] },
  { icon: UserRoundCog, who: 'Coordinator', points: ['Academic and wellbeing patterns', 'Discipline follow-ups in context', 'Prepare for parent meetings faster'] },
  { icon: UsersRound, who: 'Admin & office', points: ['Fees, documents and transport together', 'Answer parent queries in one place', 'No need to open many screens'] },
  { icon: GraduationCap, who: 'Authorised staff', points: ['Class teachers see their students', 'Access set by the school', 'Read only: nothing can be changed by mistake'] },
];

const features = [
  { icon: Eye, title: 'Read-only student portal', text: 'Open the student’s own portal exactly as they see it, without logging in as them or changing anything.' },
  { icon: BookOpenCheck, title: 'Nine portal sections', text: 'Overview, 360° timeline, fees, attendance, assignments, diary, circulars, timetable and library.' },
  { icon: History, title: 'Lifetime timeline', text: 'Every event from admission onwards, grouped by month, across ten areas of school life.' },
  { icon: SlidersHorizontal, title: 'Filters and date ranges', text: 'Last 30 days, 90 days, 1 year or all time, and filters for any mix of areas.' },
  { icon: Search, title: 'Timeline search', text: 'Search tests, observations, documents and remarks instantly.' },
  { icon: ShieldCheck, title: 'Needs-attention highlights', text: 'Absences, late submissions, discipline and other warnings stand out with a count.' },
  { icon: History, title: 'Routine records on demand', text: 'Daily attendance and bus boarding stay hidden until you switch them on, so key events stand out.' },
  { icon: Printer, title: 'Print or save as PDF', text: 'Print the timeline or save it as a PDF for meetings and files.' },
  { icon: LockKeyhole, title: 'Role-based access', text: 'Only the roles your school allows can open Student 360°.' },
];

const faqs = [
  { q: 'What is a Student 360 view?', a: 'A Student 360 view brings everything about one student into a single place: profile, fees, attendance, academics, assignments, diary, health, discipline, documents, transport and activities. In EduBridge it combines a read-only student portal with a lifetime timeline.' },
  { q: 'What information does EduBridge Student 360° show?', a: 'The portal shows the student’s overview, fees, attendance, assignments, diary, circulars, timetable and library. The 360° timeline adds academic results, wellbeing observations, health and growth, documents and letters, recognition, discipline and follow-up, transport, activities and achievements, and the student’s journey from admission.' },
  { q: 'Can staff change student records from Student 360°?', a: 'No. Student 360° is read only. Staff can view everything but cannot change records from it; changes are made in the relevant module, such as fees or attendance.' },
  { q: 'Who can open Student 360°?', a: 'The principal, admin, coordinators and other staff your school authorises. Access follows the roles set up in EduBridge.' },
  { q: 'How far back does the timeline go?', a: 'All the way to admission. You can view the last 30 days, 90 days, 1 year or all time.' },
  { q: 'What does “needs attention” mean?', a: 'Events such as absences, late submissions, missed transport or discipline incidents are marked as needing attention and counted at the top, so they are easy to spot.' },
  { q: 'Can I filter and search the timeline?', a: 'Yes. Filter by any combination of the ten areas, choose a date range, and search for tests, observations, documents or remarks.' },
  { q: 'Why are daily attendance records hidden?', a: 'Routine daily records like “present” and bus boarding would bury the important events, so they are hidden by default. Switch on “Show routine daily records” to see them.' },
  { q: 'Can I print a student’s timeline?', a: 'Yes. Use Print / Save PDF to print the timeline or keep it as a PDF for a parent meeting or the student file.' },
  { q: 'How does Student 360° help in parent–teacher meetings?', a: 'The principal and coordinators can see marks, attendance, remarks, fee status and recent events together, and print the timeline to discuss with parents.' },
  { q: 'Is Student 360° available for colleges?', a: 'Yes. EduBridge also has a Student 360° view for colleges, built on the college student record.' },
  { q: 'Is Student 360° different from a student information system?', a: 'The student information system is where student records are created and managed. Student 360° is the read-only view that brings those records together with fees, attendance, academics and everything else about the student.' },
  { q: 'Is Student 360° included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules included. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/student-information-system-school', 'Student information system'],
  ['/school-fee-management-software', 'Fee management'],
  ['/lms', 'AI-powered LMS'],
  ['/ai-assessment-evaluation-school', 'Smart assessment'],
  ['/exam-result-analysis-software', 'Exam result analysis'],
  ['/school-college-transport-management-software', 'Transport management'],
  ['/school-certificate-generation-software', 'Certificates & TC'],
];

export default function Student360Page() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge Student 360°', applicationCategory: 'EducationalApplication', applicationSubCategory: 'Student 360 view and student timeline software', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: features.map((f) => f.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Student 360° View', item: url }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to review a student with EduBridge Student 360°', step: flow.map((f, i) => ({ '@type': 'HowToStep', position: i + 1, name: f.title, text: f.text })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['student 360 view', 'student 360 degree profile', 'student profile software for schools', 'student timeline', 'complete student record', 'student information dashboard', 'school ERP student profile', 'college student 360']}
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
                  <Link href="/" className="hover:text-sky-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">Student 360° View</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-sky-800"><Eye size={14} /> Student 360°</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  Student 360 view: <span className="bg-gradient-to-r from-sky-600 to-orange-500 bg-clip-text text-transparent">every student, completely</span>, on one screen.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge Student 360° brings a student’s fees, attendance, marks, assignments, diary, health, discipline, documents, transport and activities together, with a lifetime timeline from the day they were admitted.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#timeline" className="hx-btn-light">Explore the timeline <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><PortalPreview /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-14 md:py-20" aria-labelledby="flow-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">How it works</span>
                <h2 id="flow-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">From a name to the full story in seconds</h2>
              </Reveal>
              <ol className={`${s.flow} mt-9`}>
                {flow.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal as="li" key={t} delay={i * 0.06}>
                    <span><Icon size={18} /></span>
                    <h3>{t}</h3>
                    <p>{text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section id="timeline" className="py-16 md:py-24" aria-labelledby="timeline-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Try it: the 360° timeline</span>
                <h2 id="timeline-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">A student’s whole school life, month by month</h2>
                <p className="mt-5 leading-7 text-slate-600">This works like the real timeline. Change the date range, pick areas, search, or show routine daily records. The counts and “needs attention” update as you go.</p>
              </Reveal>
              <Reveal className="min-w-0"><TimelineExplorer /></Reveal>
              <p className="mt-3 text-center text-xs font-semibold text-slate-500">Sample data for illustration.</p>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-sky-50/60 to-white py-16 md:py-24" aria-labelledby="areas-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Ten areas, one record</span>
                <h2 id="areas-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">What the Student 360° timeline brings together</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {Object.entries(categories).map(([k, c], i) => (
                  <Reveal key={k} delay={(i % 5) * 0.05} className={s.area} style={{ '--tone': c.tone }}>
                    <h3>{c.label}</h3>
                    <p>{areaText[k]}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="uses-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">When schools use it</span>
                <h2 id="uses-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">The right context for every conversation about a student</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {uses.map(({ icon: Icon, title: t, text, href, link }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                    {href && <Link href={href} className="mt-2 inline-flex min-h-[44px] items-center text-sm font-bold text-sky-800 underline underline-offset-4">{link}</Link>}
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who uses it</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">For the people who look after students</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(({ icon: Icon, who, points }, i) => (
                  <Reveal key={who} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <ul className="mt-3 space-y-2">
                      {points.map((p) => <li key={p} className="flex items-start gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-sky-600" /> {p}</li>)}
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
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge Student 360°</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Student 360 view: FAQs</h2>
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
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline">{label} <ArrowRight size={14} /></Link></li>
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
