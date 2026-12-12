import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  BookText,
  Building2,
  CalendarClock,
  CalendarRange,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  History,
  Landmark,
  Layers3,
  ListChecks,
  PencilRuler,
  RefreshCw,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Split,
  SunMedium,
  Timer,
  UserCheck,
  UsersRound,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import SubstitutionVideo from '../components/SubstitutionVideo';
import Reveal from '../components/home/Reveal';
import LiveTimetableBoard from '../components/timetable/LiveTimetableBoard';
import SubstitutionSimulator from '../components/timetable/SubstitutionSimulator';
import ClashResolver from '../components/timetable/ClashResolver';
import CoverageLedger from '../components/timetable/CoverageLedger';
import s from '../styles/Timetable.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-timetable-software';
const title = 'School Timetable Software with Live Periods & Smart Substitution | EduBridge ERP';
const description =
  'Intelligent school timetable software: live class-wise periods for principal, teachers and parents, clash detection, smart teacher substitution with lesson-plan handover, app alerts and a full mid-session record.';

const heroPoints = [
  'Shows which period is running right now, class by class',
  'Suggests the best substitute in seconds when a teacher is absent or on duty',
  'Hands the regular teacher’s lesson plan to the substitute',
  'Keeps a full record when the timetable changes mid-session',
];

const stats = [
  ['Live', 'Running period for every class'],
  ['5 rules', 'Workload limits checked on every cover'],
  ['28 days', 'Substitution history used for fairness'],
  ['100%', 'Changes kept in the audit trail'],
];

const rules = [
  { value: 6, unit: 'periods', title: 'Daily teaching limit', text: 'A teacher is never given more periods in a day than the limit.', max: 8 },
  { value: 2, unit: 'covers', title: 'Daily substitution limit', text: 'Covers are spread out instead of falling on the same teacher.', max: 4 },
  { value: 3, unit: 'in a row', title: 'Consecutive period limit', text: 'No teacher is pushed into a long run of back-to-back periods.', max: 5 },
  { value: 1, unit: 'free', title: 'Free periods protected', text: 'Each teacher keeps at least the minimum free periods in the day.', max: 3 },
  { value: 28, unit: 'days', title: 'Fairness window', text: 'Recent covers lower a teacher’s rank so duties rotate fairly.', max: 90 },
];

const hubNodes = [
  { icon: CalendarClock, title: 'Timetable period', text: 'Each period knows its class, subject and teacher, so the right plan opens at the right time.' },
  { icon: ListChecks, title: 'Syllabus breakup', text: 'Lesson plans follow the approved syllabus breakup, so syllabus progress is always visible.' },
  { icon: BookText, title: 'Digital diary', text: 'Homework and classwork from the lesson go straight to the student and parent diary.' },
  { icon: PencilRuler, title: 'Daily tests', text: 'Class tests are linked to the topic taught, so results show what was understood.' },
  { icon: FlaskConical, title: 'Practicals', text: 'Lab and practical periods are planned and recorded against the same lessons.' },
  { icon: ClipboardCheck, title: 'Exams', text: 'Exam syllabus and results connect back to the lessons actually covered.' },
  { icon: RefreshCw, title: 'Substitution handover', text: 'A substitute opens the regular teacher’s plan for that period in their own login.' },
  { icon: UserCheck, title: 'Coordinator review', text: 'Coordinators and principals review lesson plans and see which classes are behind.' },
];

const features = [
  { icon: Layers3, title: 'Class-wise and teacher-wise timetables', text: 'Build the timetable by class and section, then see every teacher’s week and workload from the same data.' },
  { icon: Timer, title: 'Live period tracking', text: 'The timetable follows the school clock and shows the running period, the teacher in class and what comes next.' },
  { icon: ShieldCheck, title: 'Clash detection before saving', text: 'Double-booked teachers are flagged before the timetable is saved, with suggestions to fix each clash.' },
  { icon: Split, title: 'Combined and split classes', text: 'Assign up to five teachers to the same class period for electives, groups, labs and combined sections.' },
  { icon: Scale, title: 'Teacher workload balancing', text: 'See periods per day and per week for every teacher so load is shared evenly across the staff.' },
  { icon: History, title: 'Mid-session changes with full history', text: 'Every change takes effect from a chosen date, and past records stay exactly as they were.' },
  { icon: SunMedium, title: 'Holiday-aware scheduling', text: 'Holidays are skipped in live views, workload counts and substitution suggestions.' },
  { icon: ListChecks, title: 'Auto-suggest for the whole day', text: 'Cover every affected period at once. The hardest period to fill is solved first, then the rest.' },
  { icon: BellRing, title: 'Alerts on the teacher app', text: 'Substitutes and regular teachers are alerted when a cover is assigned, changed, reassigned or cancelled.' },
  { icon: UserCheck, title: 'Acknowledgement and reports', text: 'Teachers acknowledge their cover, and the principal gets daily substitution and availability reports.' },
  { icon: Sparkles, title: 'Draft, then publish', text: 'Coordinators can plan covers as private drafts and alert teachers only when they publish.' },
  { icon: Building2, title: 'Multi-branch ready', text: 'Each branch keeps its own timetable, periods, substitution rules and records.' },
];

const roleViews = [
  { icon: Landmark, role: 'Principal', points: ['Live class-wise board of the running period', 'Who is absent, on duty or covering today', 'Daily substitution and availability reports', 'Syllabus and lesson-plan progress by class'] },
  { icon: CalendarRange, role: 'Coordinator', points: ['Build and edit timetables with clash checks', 'Smart Pick suggestions with reasons', 'Auto-suggest cover for the whole day', 'Set workload and fairness rules'] },
  { icon: UsersRound, role: 'Teacher', points: ['My timetable with the current period highlighted', 'Instant alerts for new or changed covers', 'Regular teacher’s lesson plan for each cover', 'Covers counted in my performance score'] },
  { icon: GraduationCap, role: 'Parent & student', points: ['Which subject is running right now', 'Teacher in class, including substitutes', 'What comes next in the day', 'Diary and homework from each lesson'] },
];

const faqs = [
  { q: 'What is school timetable software?', a: 'School timetable software builds and manages class-wise and teacher-wise timetables: periods, subjects, teachers and rooms. EduBridge also runs the timetable live during the day, handles teacher substitutions and keeps a record of who taught what.' },
  { q: 'Can the principal and parents see which period is running right now?', a: 'Yes. EduBridge follows the school clock and shows the running period class by class. The principal sees every class, teachers see their own day, and parents see what their child is studying now and next, including when a substitute is in class.' },
  { q: 'How does EduBridge choose a substitute teacher?', a: 'When a teacher is absent, on leave or on duty, EduBridge checks who is free in that period and ranks them with a Smart Score. The score gives priority to the same subject and section, then to a lighter load that day and that week, and then to teachers who have done fewer covers in the past 28 days. Teachers who are already teaching, unavailable or over a limit are left out, and the reason is shown.' },
  { q: 'Does the substitute teacher get the regular teacher’s lesson plan?', a: 'Yes. The regular teacher’s lesson plan for that day and period appears in the substitute teacher’s login, so the class continues the syllabus instead of having a free period.' },
  { q: 'Are teachers notified about substitutions?', a: 'Yes. The substitute and the regular teacher get an alert on the teacher app when a cover is assigned, changed, reassigned or cancelled. The substitute can acknowledge the cover, and every change is kept in the audit trail.' },
  { q: 'Do substitutions count in teacher performance?', a: 'Yes. Each substitution a teacher covers is recorded and counted in their performance score. The same history keeps covers fair, because teachers who covered recently are ranked lower next time.' },
  { q: 'How does EduBridge prevent timetable clashes?', a: 'Before a timetable is saved, EduBridge checks whether any teacher is booked in two classes in the same period and flags the clash with suggestions, such as moving the class to a period when the teacher is free or giving it to another free teacher.' },
  { q: 'What happens when the timetable changes in the middle of the session?', a: 'Each change takes effect from a chosen date and the earlier timetable is kept. EduBridge records which teacher taught each subject to each class for how many days, with the percentage share, so reports stay correct for the whole session.' },
  { q: 'Is the timetable linked with lesson plans, diary, tests and exams?', a: 'Yes. Lesson plans are linked to timetable periods, and the digital diary, daily tests, practicals and exams are linked to those lesson plans, so academic work stays connected from planning to results.' },
];

const related = [
  ['/school-substitution-management-software', 'Substitution management software'],
  ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'],
  ['/teacher-performance-appraisal-software', 'Teacher performance appraisal'],
  ['/school-attendance-management-software', 'Attendance management'],
  ['/roles/coordinator', 'Academic coordinator dashboard'],
  ['/roles/principal', 'Principal dashboard'],
];

export default function SchoolTimetableSoftware() {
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
      name: 'EduBridge School Timetable & Substitution Management',
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: 'School timetable software',
      operatingSystem: 'Web, iOS, Android',
      url,
      description,
      provider: { '@id': `${base}/#organization` },
      featureList: [
        'Live class-wise period tracking for principal, teachers and parents',
        'Class-wise and teacher-wise timetables',
        'Timetable clash detection with suggested fixes',
        'Smart teacher substitution ranked by subject fit, workload and fairness',
        'Regular teacher lesson plan shown to the substitute',
        'Substitution alerts and acknowledgement on the teacher app',
        'Substitutions counted in teacher performance',
        'Mid-session timetable changes with effective dates and full history',
        'Teacher-wise subject coverage with days and percentage',
        'Timetable linked with lesson plans, diary, daily tests, practicals and exams',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'School Timetable Software', item: url },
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
        keywords={[
          'school timetable software',
          'school timetable management system',
          'teacher substitution software',
          'automatic timetable generator for schools',
          'school period arrangement software',
          'teacher timetable software',
          'live class timetable',
          'timetable clash detection',
          'school ERP timetable India',
        ]}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pt-20 lg:grid-cols-[.9fr_1.1fr]">
              <Reveal className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-orange-600">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">School Timetable Software</span>
                </nav>
                <span className="brand-kicker inline-flex items-center gap-2"><CalendarClock size={14} /> Intelligent timetable & substitution</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.6rem]">
                  School timetable software that runs <span className="hx-gradient-text">live, all day.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge builds clash-free timetables, shows the running period class by class to the principal, teachers and parents, and finds the right substitute the moment a teacher is absent or on duty.
                </p>
                <ul className={s.heroPoints}>
                  {heroPoints.map((p) => <li key={p}><CheckCircle2 size={18} /> {p}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a timetable demo <ArrowRight size={18} /></Link>
                  <a href="#smart-substitution" className="hx-btn-light">See smart substitution <ArrowRight size={18} /></a>
                </div>
              </Reveal>
              <Reveal delay={0.12} y={40} className="min-w-0">
                <LiveTimetableBoard />
              </Reveal>
            </div>

            <div className="relative mx-auto max-w-7xl px-5 pb-14 md:px-8">
              <div className="hx-stats">
                {stats.map(([v, l], i) => (
                  <Reveal key={l} delay={i * 0.08} className="hx-stat"><b>{v}</b><span>{l}</span></Reveal>
                ))}
              </div>
            </div>
          </section>

          <section id="smart-substitution" className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24" aria-labelledby="sub-title">
            <div className="hx-aurora hx-aurora-soft opacity-40" aria-hidden="true"><i /><i /><i /></div>
            <div className="relative mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="text-xs font-black uppercase tracking-[.18em] text-orange-400">Smart substitution management</span>
                <h2 id="sub-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">A teacher is absent. Every class is still covered.</h2>
                <p className="mt-5 leading-7 text-slate-300">
                  EduBridge picks up who is on leave, absent or on duty, ranks every free teacher by subject fit, today’s and this week’s workload and past substitutions, then alerts the chosen teacher and hands over the lesson plan.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-10">
                <SubstitutionSimulator />
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="rules-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Fair by design</span>
                <h2 id="rules-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Workload rules checked on every substitution</h2>
                <p className="mt-5 leading-7 text-slate-600">Each suggestion respects your school’s limits, so no teacher is overloaded. These are the default values; each branch can set its own.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {rules.map((r, i) => (
                  <Reveal key={r.title} delay={i * 0.06} className={s.rule}>
                    <b>{r.value}<small>{r.unit}</small></b>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                    <span className={s.ruleMeter} aria-hidden="true">
                      {Array.from({ length: 6 }, (_, k) => <i key={k} className={k < Math.max(1, Math.round((r.value / r.max) * 6)) ? s.on : ''} />)}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="builder-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr]">
              <Reveal>
                <span className="brand-kicker">Quick timetable builder</span>
                <h2 id="builder-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Arrange teachers fast. Clashes are caught for you.</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  Assign classes, subjects and teachers period by period. EduBridge checks every teacher before you save, flags a double booking and suggests the quickest fix, so a clash-free timetable takes minutes instead of days.
                </p>
                <ul className="mt-6 grid gap-3">
                  {['Class-wise and teacher-wise views of the same timetable', 'Each teacher’s weekly load shown while you plan', 'Up to five teachers in one period for groups, labs and electives', 'Suggestions to move a class or give it to a free teacher'].map((x) => (
                    <li key={x} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-500" /> {x}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} y={40}><ClashResolver /></Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="record-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
              <Reveal y={40} className="order-2 lg:order-1"><CoverageLedger /></Reveal>
              <Reveal className="order-1 lg:order-2">
                <span className="brand-kicker">Complete session record</span>
                <h2 id="record-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Change the timetable mid-session. Lose nothing.</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  When a teacher leaves or classes are reshuffled, the new timetable takes effect from the date you choose and the old one stays on record. EduBridge shows which teacher taught each subject to each class, for how many days and what percentage of the session.
                </p>
                <ul className="mt-6 grid gap-3">
                  {['Effective-from dates on every change', 'Teacher-wise days taught and percentage share', 'Substitute covers counted separately', 'Accurate reports for appraisals, audits and reviews'].map((x) => (
                    <li key={x} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-500" /> {x}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          <section className="bg-gradient-to-b from-orange-50/60 to-white py-16 md:py-24" aria-labelledby="hub-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto max-w-3xl text-center">
                <span className="brand-kicker">Connected academics</span>
                <h2 id="hub-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Every period linked to the lesson plan</h2>
                <p className="mt-5 leading-7 text-slate-600">The timetable is the start of the academic chain. Diaries, daily tests, practicals and exams all link to the lesson plan, so teaching, homework and results stay connected.</p>
              </Reveal>
              <div className={`${s.hub} mt-12`}>
                <div className={s.hubCenter}>
                  <BookOpenCheck size={30} />
                  <b>Lesson plan</b>
                  <small>Linked to each timetable period</small>
                </div>
                {hubNodes.map(({ icon: Icon, title: t, text }) => (
                  <article key={t} className={s.hubNode}>
                    <span><Icon size={18} /></span>
                    <h3>{t}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Web + mobile app</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">The right timetable view for every role</h2>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {roleViews.map(({ icon: Icon, role, points }, i) => (
                  <Reveal key={role} delay={i * 0.07} className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-orange-400"><Icon size={20} /></span>
                    <h3 className="mt-5 text-lg font-black text-slate-950">{role}</h3>
                    <ul className="mt-3 grid gap-2">
                      {points.map((p) => <li key={p} className="flex gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-orange-500" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-500"><Smartphone size={16} className="text-orange-500" /> Available on the web ERP and your institution-branded iOS and Android apps.</p>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge timetable management</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <SubstitutionVideo />

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">School timetable software: common questions</h2>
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
