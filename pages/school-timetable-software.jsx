import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  BookText,
  Building2,
  FileDown,
  Printer,
  School,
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
  MessageCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import BrochureCTA from '../components/brochure/BrochureCTA';
import SEOHead from '../components/SEOHead';
import SubstitutionVideo from '../components/SubstitutionVideo';
import Reveal from '../components/home/Reveal';
import LiveTimetableBoard from '../components/timetable/LiveTimetableBoard';
import SubstitutionSimulator from '../components/timetable/SubstitutionSimulator';
import ClashResolver from '../components/timetable/ClashResolver';
import CoverageLedger from '../components/timetable/CoverageLedger';
import SubstitutionRules from '../components/timetable/SubstitutionRules';
import TimetableContact, { whatsappLink } from '../components/timetable/TimetableContact';
import { openDemo, track } from '../utils/track';
import s from '../styles/Timetable.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-timetable-software';
const title = 'School Timetable Software in India | EduBridge ERP';
const description =
  'School timetable software in India: class-wise timetables, teacher workload, clash detection, smart substitution, PDF printing and parent app access.';
const waMessage = 'Hi, I would like a demo of the EduBridge school timetable software.';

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

const printing = [
  { icon: Printer, title: 'Class timetable PDF', text: 'Print or share the timetable of any class and section as a ready-to-use PDF for notice boards and class diaries.' },
  { icon: FileDown, title: 'Teacher timetable PDF', text: 'Give every teacher a printable copy of their weekly periods, classes and subjects.' },
  { icon: Scale, title: 'Teacher workload report', text: 'Periods per day and per week for each teacher, so coordinators can rebalance before the session starts.' },
  { icon: UserCheck, title: 'Teacher availability', text: 'See which teachers are free in any period, on any date, before you assign extra work or a cover.' },
  { icon: ClipboardCheck, title: 'Daily substitution report', text: 'The principal gets the day’s covers and teacher availability in one report.' },
  { icon: History, title: 'Session coverage record', text: 'Which teacher taught each subject to each class, for how many days and what percentage of the session.' },
];

const erpLinks = [
  ['/school-attendance-management-software', 'Attendance', 'Teachers on leave, absent or on duty are picked up for substitution, so every class period stays covered.'],
  ['/ai-syllabus-breakup-school', 'Syllabus breakup', 'Teachers plan units and periods for the same classes and subjects.'],
  ['/ai-lesson-plan-generator-school', 'Lesson plans & academics', 'Lesson plans, diary, daily tests and practicals link to timetable periods.'],
  ['/teacher-substitution-management-software', 'Substitution', 'Smart Pick ranks free teachers for every period left without a teacher.'],
  ['/teacher-performance-appraisal-software', 'Teacher performance', 'The timetable sets how many diary entries and plans to expect, and covers taken are counted.'],
  ['/school-hr-payroll-software', 'Teacher management & HR', 'Staff records, leave and on-duty status feed teacher availability.'],
  ['/school-examination-management-software', 'Examinations', 'Exam syllabus and results connect back to the lessons taught in each period.'],
];

const useCases = [
  { icon: School, title: 'CBSE, ICSE and state board schools', text: 'Class and section-wise timetables for primary, middle, secondary and senior secondary classes, with streams and electives handled as combined periods.' },
  { icon: Building2, title: 'Multi-branch school groups', text: 'Each branch keeps its own periods, timetable and substitution rules, while management sees every branch.' },
  { icon: UsersRound, title: 'Schools with frequent teacher absence', text: 'Covers are suggested in seconds and every cover is recorded, so no class is left without a teacher.' },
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
  { q: 'Does EduBridge generate the whole timetable automatically?', a: 'No. Your coordinator arranges classes, subjects and teachers period by period in a quick builder. EduBridge checks every teacher for clashes before saving, shows each teacher’s workload while you plan and suggests fixes, so building a clash-free timetable is fast without handing control to an automatic generator. Automatic suggestions are used for substitutions.' },
  { q: 'Can we print class and teacher timetables?', a: 'Yes. Any class and section timetable and any teacher’s timetable can be opened as a PDF to print or share. Teacher workload, availability and daily substitution reports are also available.' },
  { q: 'Can teachers, students and parents see the timetable on the mobile app?', a: 'Yes. Teachers see their own periods and covers, and students and parents see the class timetable with the running period, on the web ERP and the school’s branded iOS and Android apps.' },
  { q: 'Is EduBridge school timetable software suitable for schools in India?', a: 'Yes. EduBridge is built for Indian schools, including CBSE, ICSE and state board schools, and multi-branch school groups. It is part of EduBridge School ERP, so timetables share the same classes, sections, subjects and teachers as attendance, lesson plans and exams.' },
  { q: 'Does EduBridge also have timetable software for colleges?', a: 'Yes. EduBridge College ERP has its own timetable for departments, programs and semesters, with lecture, lab and tutorial hours and faculty workload limits.' },
  { q: 'Is the timetable linked with lesson plans, diary, tests and exams?', a: 'Yes. Lesson plans are linked to timetable periods, and the digital diary, daily tests, practicals and exams are linked to those lesson plans, so academic work stays connected from planning to results.' },
];

const related = [
  ['/school-management-software', 'EduBridge School ERP'],
  ['/college-timetable-software', 'College timetable software'],
  ['/teacher-substitution-management-software', 'Substitution management software'],
  ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'],
  ['/teacher-performance-appraisal-software', 'Teacher performance appraisal'],
  ['/school-attendance-management-software', 'Attendance management'],
  ['/roles/coordinator', 'Academic coordinator dashboard'],
  ['/roles/principal', 'Principal dashboard'],
  ['/school-examination-management-software', 'Examination management'],
  ['/roles/teacher', 'Teacher app and workspace'],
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
      name: 'EduBridge School Timetable Software',
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: 'School timetable management software',
      operatingSystem: 'Web, iOS, Android',
      url,
      description,
      image: `${base}/og-image.png`,
      areaServed: { '@type': 'Country', name: 'India' },
      isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge School ERP', url: `${base}/school-management-software` },
      provider: { '@id': `${base}/#organization` },
      featureList: [
        'Class and section-wise timetables',
        'Teacher allocation by subject and period',
        'Teacher workload per day and per week',
        'Class and teacher timetable PDF printing',
        'Live class-wise period tracking for principal, teachers and parents',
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
          'school timetable management software',
          'school timetable software in India',
          'school timetable management system',
          'teacher timetable management software',
          'school class scheduling software',
          'school ERP timetable module',
          'online school timetable software',
          'teacher substitution software',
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
                <span className="brand-kicker inline-flex items-center gap-2"><CalendarClock size={14} /> Smart timetable & substitution</span>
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
                  <button type="button" onClick={() => { track('cta_click', { cta: 'school_timetable_hero_demo' }); openDemo('school_timetable_hero'); }} className="btn-primary hx-btn-glow">Book a timetable demo <ArrowRight size={18} /></button>
                  <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'school_timetable_hero' })} className="hx-btn-light gap-2"><MessageCircle size={18} className="text-emerald-600" /> WhatsApp us</a>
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

          <section className="border-y border-slate-100 bg-white py-14 md:py-20" aria-labelledby="what-title">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
              <Reveal>
                <span className="brand-kicker">What it is</span>
                <h2 id="what-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What is EduBridge school timetable software?</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  EduBridge school timetable software is the timetable module of <Link href="/school-management-software" className="font-bold text-orange-700 hover:underline">EduBridge School ERP</Link>. Coordinators use it to set the school’s periods, allocate a teacher and subject to every class and section for each period of the week, and publish the timetable to teachers, students and parents.
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  It checks for teacher clashes before saving, shows each teacher’s workload, prints class and teacher timetables as PDF, and handles daily substitution when a teacher is absent or on duty. Running a college? See <Link href="/college-timetable-software" className="font-bold text-orange-700 hover:underline">college timetable software</Link> for departments, programs and semesters.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {[
                    ['Schedules', 'Class and section-wise, teacher-wise, day and period-wise'],
                    ['Teacher allocation', 'Subject + teacher per period, up to five per combined period'],
                    ['Conflict checks', 'Teacher double booking flagged before saving'],
                    ['Workload', 'Periods per day and per week for every teacher'],
                    ['Access', 'Web ERP and branded iOS & Android apps'],
                    ['Output', 'Class and teacher timetable PDFs, workload and substitution reports'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                      <dt className="text-xs font-black uppercase tracking-[.14em] text-orange-700">{k}</dt>
                      <dd className="mt-1.5 text-sm font-semibold leading-6 text-slate-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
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
              <SubstitutionRules />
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

          <section className="border-t border-slate-100 py-16 md:py-24" aria-labelledby="print-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Printing & reporting</span>
                <h2 id="print-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Timetable printing and reports, ready when you need them</h2>
                <p className="mt-5 leading-7 text-slate-600">Print timetables for notice boards and staff rooms, and keep the reports principals and coordinators ask for one click away.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {printing.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-orange-400"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-24" aria-labelledby="erp-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">School ERP timetable module</span>
                <h2 id="erp-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Built into EduBridge School ERP, not bolted on</h2>
                <p className="mt-5 leading-7 text-slate-600">The timetable uses the same classes, sections, subjects and staff as the rest of the <Link href="/school-management-software" className="font-bold text-orange-700 hover:underline">school management software</Link>, so nothing is entered twice.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {erpLinks.map(([href, h, t]) => (
                  <Link key={href} href={href} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">
                    <h3 className="font-black text-slate-950 group-hover:text-orange-700">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-orange-700">Learn more <ArrowRight size={13} /></span>
                  </Link>
                ))}
              </div>

              <h3 className="mt-16 text-2xl font-black tracking-tight text-slate-950 md:text-3xl">Who uses EduBridge school timetable software</h3>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {useCases.map(({ icon: Icon, title: t, text }) => (
                  <article key={t} className="h-full rounded-3xl bg-slate-950 p-6 text-white">
                    <Icon size={22} className="text-orange-400" />
                    <h4 className="mt-4 font-black">{t}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </article>
                ))}
              </div>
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

          <TimetableContact
            source="school_timetable"
            heading="See school timetable software working on your own classes"
            text="Book a demo to see the timetable builder, clash check, smart substitution and parent app view live, and ask how your own periods, classes and teachers would be set up."
            whatsappMessage={waMessage}
          />
          <BrochureCTA location="module_page" className="pb-16" heading="See timetable and every other module in the School ERP brochure" />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
