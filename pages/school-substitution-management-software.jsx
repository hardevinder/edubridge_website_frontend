import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BellRing,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  EyeOff,
  FileClock,
  Landmark,
  ListChecks,
  RefreshCw,
  ShieldCheck,
  SunMedium,
  UserX,
  UsersRound,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import SubstitutionVideo from '../components/SubstitutionVideo';
import Reveal from '../components/home/Reveal';
import SubstitutionSimulator from '../components/timetable/SubstitutionSimulator';
import SubstitutionRules from '../components/timetable/SubstitutionRules';
import s from '../styles/Timetable.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-substitution-management-software';
const title = 'Teacher Substitution Management Software | EduBridge';
const description =
  'Arrange teacher substitutions in minutes: EduBridge finds free teachers, ranks them by subject fit, workload and fairness, alerts them on the app and hands over the lesson plan.';

const problems = [
  ['Morning scramble', 'Coordinators phone around and check paper timetables to find who is free.'],
  ['Same teachers every time', 'Willing teachers get overloaded while others rarely cover.'],
  ['Free periods for students', 'The substitute arrives without knowing what to teach.'],
  ['No record', 'Nobody can say later who covered which class, or how often.'],
];

const scoring = [
  { icon: ListChecks, title: 'Subject fit first', text: 'Same subject and section ranks highest, then same subject and grade, then same subject, then any available teacher.' },
  { icon: CalendarClock, title: 'Today’s workload', text: 'Teachers with fewer periods and covers today rank higher, and a free period just before is noted.' },
  { icon: ClipboardList, title: 'This week’s workload', text: 'Regular periods plus covers across the week keep the load balanced, not just today.' },
  { icon: RefreshCw, title: 'Past substitutions', text: 'Covers in the previous 28 days lower the rank, so duties rotate fairly across staff.' },
];

const features = [
  { icon: UserX, title: 'Absent and on-duty teachers', text: 'Teachers on leave, absent or on duty such as exam invigilation are picked up for the day, with every affected period.' },
  { icon: ListChecks, title: 'Smart Pick with reasons', text: 'Each suggestion shows its score and the reasons: subject fit, periods today, covers in the last 28 days.' },
  { icon: EyeOff, title: 'Exclusions explained', text: 'See why a teacher was left out: already teaching, unavailable, daily limit, consecutive limit or free periods.' },
  { icon: CalendarClock, title: 'Auto-suggest the whole day', text: 'Cover every affected period in one go. The period with the fewest eligible teachers is filled first.' },
  { icon: FileClock, title: 'Draft, then publish', text: 'Plan cover privately as a draft and alert teachers only when the plan is published.' },
  { icon: BellRing, title: 'App alerts for every change', text: 'Teachers are alerted when a cover is assigned, changed, reassigned to someone else or cancelled.' },
  { icon: CheckCircle2, title: 'Acknowledgement', text: 'The substitute acknowledges the cover, so the coordinator knows it has been seen.' },
  { icon: BookOpenCheck, title: 'Lesson plan handover', text: 'The regular teacher’s lesson plan for that period opens in the substitute’s login.' },
  { icon: Award, title: 'Counted in performance', text: 'Every substitution covered is recorded and added to the teacher’s performance score.' },
  { icon: SunMedium, title: 'Holiday-aware', text: 'Class holidays are skipped automatically when finding cover and counting workload.' },
  { icon: ShieldCheck, title: 'Full audit trail', text: 'Every assignment, change and cancellation is logged with who made it and when.' },
  { icon: Landmark, title: 'Principal reports', text: 'Principals check teacher availability and get daily substitution reports.' },
];

const faqs = [
  { q: 'What is substitution management software for schools?', a: 'It helps a school arrange cover when a teacher is absent, on leave or on duty. EduBridge finds the periods that need cover, suggests the most suitable free teachers, alerts the chosen teacher and keeps a record of every substitution.' },
  { q: 'How does EduBridge decide which teacher should substitute?', a: 'Only teachers who are free in that period and within the school’s workload limits are suggested. They are ranked by a Smart Score: same subject and section first, then lighter workload today and this week, then fewer substitutions in the previous 28 days.' },
  { q: 'Can it handle teachers who are on exam or other duty?', a: 'Yes. Teachers marked unavailable for specific periods, for example on invigilation duty, are excluded for those periods, and their own classes appear in the list of periods that need cover.' },
  { q: 'What limits does it check before suggesting a teacher?', a: 'By default: no more than 6 periods a day, no more than 2 substitutions a day, no more than 3 periods in a row and at least 1 free period left. Each branch can change these values.' },
  { q: 'Do teachers get notified on their phone?', a: 'Yes. The substitute and the regular teacher get an alert on the teacher app when a substitution is assigned, changed, reassigned or cancelled, and the substitute can acknowledge it.' },
  { q: 'Does the substitute know what to teach?', a: 'Yes. The regular teacher’s lesson plan for that day and period appears in the substitute teacher’s login, so the class continues the syllabus.' },
  { q: 'Are substitutions counted in teacher performance?', a: 'Yes. Each substitution a teacher covers is recorded and counted in their performance score, and the same history is used to share future covers fairly.' },
  { q: 'Can parents see who is teaching their child’s class?', a: 'Yes. The live timetable in the parent app shows the subject running now and the teacher in class, including a substitute.' },
];

const related = [
  ['/school-timetable-software', 'School timetable software'],
  ['/teacher-performance-appraisal-software', 'Teacher performance appraisal'],
  ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'],
  ['/school-attendance-management-software', 'Attendance management'],
  ['/roles/coordinator', 'Academic coordinator dashboard'],
  ['/roles/teacher', 'Teacher app and workspace'],
];

export default function SchoolSubstitutionManagementSoftware() {
  const url = `${base}${path}`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { '@id': `${base}/#website` },
      about: { '@id': `${url}#software` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: 'EduBridge Smart Substitution Management',
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: 'Teacher substitution management software',
      operatingSystem: 'Web, iOS, Android',
      url,
      description,
      provider: { '@id': `${base}/#organization` },
      featureList: features.map((f) => f.title),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'School Timetable Software', item: `${base}/school-timetable-software` },
        { '@type': 'ListItem', position: 3, name: 'Substitution Management', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['school substitution management software', 'teacher substitution software', 'substitute teacher scheduling', 'teacher absence management', 'school period arrangement software', 'arrangement register software']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="hx-aurora hx-aurora-soft opacity-40" aria-hidden="true"><i /><i /><i /></div>
            <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
              <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                <Link href="/" className="hover:text-orange-300">Home</Link> <span aria-hidden="true">/</span>{' '}
                <Link href="/school-timetable-software" className="hover:text-orange-300">School Timetable Software</Link> <span aria-hidden="true">/</span>{' '}
                <span className="text-slate-200">Substitution Management</span>
              </nav>
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-orange-400"><RefreshCw size={14} /> Smart substitution management</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] md:text-6xl">
                  Teacher substitution software that covers every class, fairly.
                </h1>
                <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
                  When a teacher is absent or on duty, EduBridge finds the free teachers, ranks them by subject fit, workload and past substitutions, alerts the chosen teacher on the app and hands over the regular teacher’s lesson plan.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#substitution-video" className="btn-secondary-dark gap-2">Watch the 1-minute video <ArrowRight size={18} /></a>
                </div>
              </div>
              <div className="mt-12">
                <SubstitutionSimulator />
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="problem-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">The daily problem</span>
                <h2 id="problem-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Why manual arrangement registers fail</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {problems.map(([t, x], i) => (
                  <Reveal key={t} delay={i * 0.06} className="h-full rounded-3xl border border-red-100 bg-red-50/40 p-6">
                    <h3 className="font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{x}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="score-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Smart Score</span>
                <h2 id="score-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">How the best substitute is chosen</h2>
                <p className="mt-5 leading-7 text-slate-600">Only free teachers within your limits are considered. They are then ranked on four things, and every suggestion shows its reasons.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {scoring.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <p className="mt-4 text-xs font-black text-orange-700">Step {i + 1}</p>
                    <h3 className="mt-1 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="rules-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Fair by design</span>
                <h2 id="rules-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Workload limits checked on every cover</h2>
                <p className="mt-5 leading-7 text-slate-600">These are the default values. Each branch can set its own.</p>
              </Reveal>
              <SubstitutionRules />
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge substitution management</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-slate-950 p-7 text-white md:flex-row md:items-center">
                <p className="flex items-center gap-3 text-lg font-black"><UsersRound className="text-orange-400" /> Substitution is part of the live school timetable.</p>
                <Link href="/school-timetable-software" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-slate-950 hover:bg-orange-100">See the timetable software <ArrowRight size={16} /></Link>
              </Reveal>
            </div>
          </section>

          <SubstitutionVideo />

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Substitution management: common questions</h2>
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
