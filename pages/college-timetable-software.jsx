import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BellRing, BookOpenCheck, Building2, CalendarClock, CalendarRange, CheckCircle2, ClipboardCheck, FlaskConical,
  GraduationCap, HeartPulse, History, Landmark, Layers, MessageCircle, Network, Phone, Printer, School, Scale, ShieldCheck, Smartphone,
  Split, Stethoscope, UserCheck, UsersRound, Wrench,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import BrochureCTA from '../components/brochure/BrochureCTA';
import { collegeErpBrochure } from '../data/brochures';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import CollegeTimetableBoard from '../components/college/CollegeTimetableBoard';
import FacultyWorkloadPreview from '../components/college/FacultyWorkloadPreview';
import TimetableContact, { TT_PHONE, TT_PHONE_LABEL, whatsappLink } from '../components/timetable/TimetableContact';
import { openDemo, track } from '../utils/track';

const base = 'https://www.edubridgeerp.in';
const path = '/college-timetable-software';
const pageUrl = `${base}${path}`;
const title = 'College Timetable Management Software | EduBridge ERP';
const description =
  'College timetable software for departments, programs and semesters: lecture, lab and tutorial periods, faculty workload, clash checks and student app access.';
const waMessage = 'Hi, I would like a demo of the EduBridge college timetable software.';

const heroPoints = [
  'Program, semester and section-wise timetables inside each department',
  'Lecture, lab and tutorial hours counted separately for every faculty member',
  'Faculty double booking flagged before the timetable is saved',
  'Students and faculty see their timetable on web and the college’s own apps',
];

const stats = [
  ['3 types', 'Lecture, lab and tutorial hours'],
  ['14–22 h', 'Default weekly faculty limits'],
  ['PDF', 'Program and faculty timetables'],
  ['Web + apps', 'Student and faculty access'],
];

const structure = [
  [Building2, 'Department', 'Computer Science, Nursing, Mechanical, Commerce…'],
  [Layers, 'Program & semester', 'BCA Sem 3, B.Sc Nursing Sem 2, B.Tech Sem 5'],
  [UsersRound, 'Section / batch', 'Section A, B or practical groups'],
  [CalendarClock, 'Day & period', 'Your college’s own period timings'],
  [GraduationCap, 'Paper & faculty', 'Subject and faculty member for that period'],
];

const sessions = [
  { icon: BookOpenCheck, title: 'Lectures', text: 'Theory papers scheduled period by period for each program, semester and section.' },
  { icon: FlaskConical, title: 'Practicals and labs', text: 'Lab, practical, workshop and clinical periods placed in consecutive slots and counted as practical hours.' },
  { icon: ClipboardCheck, title: 'Tutorials and seminars', text: 'Tutorial and seminar periods tracked separately, so contact hours are reported correctly.' },
  { icon: Split, title: 'Electives and lab batches', text: 'Up to five faculty and papers in the same period, for elective groups, split lab batches and combined sections.' },
];

const workloadPoints = [
  'Weekly contact hours calculated from the timetable, period by period',
  'Separate lecture, lab and tutorial hours for every faculty member',
  'Target, minimum and maximum weekly hours set per faculty member',
  'Balanced, underloaded and overloaded status with a department filter',
  'Substitution hours this week shown next to regular load',
  'Faculty see their own load; HODs and the principal see their team',
];

const control = [
  { icon: ShieldCheck, title: 'Scheduling conflict detection', text: 'Before a timetable is saved, EduBridge checks whether any faculty member is already booked in another class in the same period and lists every clash.' },
  { icon: History, title: 'Mid-semester changes with history', text: 'A changed timetable takes effect from the date you choose. Earlier versions stay on record for reports.' },
  { icon: BellRing, title: 'Draft, then publish', text: 'Build or revise the timetable, then publish it when it is final so students and faculty see the right version.' },
  { icon: UserCheck, title: 'Faculty availability', text: 'See who is free in any period on any date before assigning an extra lecture or a cover.' },
  { icon: Printer, title: 'Timetable printing', text: 'Open any program-semester timetable or faculty timetable as a PDF to print or share.' },
  { icon: Scale, title: 'Substitution when faculty are away', text: 'When a faculty member is on leave or on duty, free faculty are suggested for the affected periods and the cover is recorded.' },
];

const access = [
  { icon: GraduationCap, role: 'Students', points: ['Today’s lectures and labs with faculty names', 'Full weekly timetable for their section', 'Web portal and the college’s branded app'] },
  { icon: UsersRound, role: 'Faculty', points: ['My timetable for the week', 'Covers assigned to me', 'Lecture attendance from today’s timetable slots'] },
  { icon: Network, role: 'HOD', points: ['Department timetables and faculty load', 'Underloaded and overloaded faculty', 'Faculty availability for any period'] },
  { icon: Landmark, role: 'Principal & director', points: ['Workload across all departments', 'Printed timetables for every program', 'Faculty-wise and program-wise views'] },
];

const erp = [
  ['/college-lecture-attendance-software', 'Lecture attendance', 'Faculty mark attendance against the lecture slots in their timetable for the day.'],
  ['/college-erp', 'College ERP academic structure', 'Departments, programs, semesters, papers and faculty mapping are shared with the timetable.'],
  ['/college-examination-management-software', 'Examinations', 'Semester exams, SGPA/CGPA and results use the same programs, semesters and papers.'],
  ['/school-hr-payroll-software', 'Faculty management & HR', 'Faculty records, leave and on-duty status feed availability and covers.'],
  ['/teacher-performance-appraisal-software', 'Faculty performance', 'The timetable sets the diary entries to expect, and covers taken count in the review.'],
  ['/lms', 'LMS & lesson plans', 'Syllabus progress, lesson plans and assignments sit beside each paper and faculty member.'],
];

const institutions = [
  { icon: School, title: 'Universities and their teaching departments', text: 'Department-wise timetables for every program and semester, with faculty load visible across departments.' },
  { icon: Stethoscope, title: 'Nursing and paramedical colleges', text: 'Theory, nursing lab and clinical practice periods scheduled together, with clinical hours counted as practical load.' },
  { icon: Wrench, title: 'Engineering and polytechnic colleges', text: 'Lectures, labs, workshops and tutorials across branches, with lab batches in the same period.' },
  { icon: HeartPulse, title: 'Pharmacy, management and degree colleges', text: 'BBA, B.Com, BCA, B.Sc and postgraduate programs with electives and semester-wise timetables.' },
  { icon: Building2, title: 'Groups of colleges', text: 'Each campus keeps its own timetable and periods, with central management visibility.' },
];

const faqs = [
  { q: 'What is college timetable management software?', a: 'College timetable management software organises lectures, practicals and tutorials for every department, program, semester and section, allocates faculty to each period and shows the result to students and faculty. In EduBridge it is part of the College ERP, so it shares the same departments, programs, papers and faculty records.' },
  { q: 'Does EduBridge support department and semester-wise timetables?', a: 'Yes. Timetables are built for each program and semester inside a department, section by section, using your college’s own period timings. A mid-semester change takes effect from a chosen date and the earlier version is kept.' },
  { q: 'How are lectures, practicals and labs scheduled?', a: 'Each period gets a paper and a faculty member. Lab, practical, workshop and clinical periods are placed in consecutive slots, and EduBridge counts them as practical hours. Tutorials and seminars are counted separately from lectures. Up to five faculty and papers can share one period for electives and lab batches.' },
  { q: 'How does EduBridge manage faculty workload?', a: 'EduBridge calculates each faculty member’s weekly contact hours from the timetable, split into lecture, lab and tutorial hours, and adds substitution hours for the week. Each faculty member has a target, minimum and maximum (default 18, 14 and 22 hours), and is shown as balanced, underloaded or overloaded. HODs and the principal can filter by department.' },
  { q: 'How are scheduling conflicts detected?', a: 'Before the timetable is saved, EduBridge checks whether a faculty member is already assigned to another class in the same period and day and lists each clash, so it can be fixed before students see the timetable.' },
  { q: 'Does EduBridge allocate classrooms and laboratories?', a: 'The timetable allocates programs, semesters, sections, papers and faculty to each period. A separate room-wise or lab-wise booking schedule is not part of the timetable today. Ask us in the demo how colleges currently record rooms and labs alongside the timetable.' },
  { q: 'Does EduBridge generate the college timetable automatically?', a: 'No. Your timetable coordinator or HOD arranges papers and faculty period by period. EduBridge does the checking: faculty clashes, weekly load against limits and faculty availability, so a workable timetable is built quickly and stays under your control.' },
  { q: 'Can students and faculty see the timetable on mobile?', a: 'Yes. Students see their section’s timetable and today’s lectures, and faculty see their own week and covers, on the web ERP and the college’s branded iOS and Android apps.' },
  { q: 'Can we print college timetables?', a: 'Yes. Any program-semester-section timetable and any faculty member’s timetable can be opened as a PDF to print or share.' },
  { q: 'Which institutions can use EduBridge college timetable software?', a: 'Universities and their teaching departments, nursing and paramedical colleges, engineering and polytechnic colleges, pharmacy, management and degree colleges, and groups of colleges in India.' },
  { q: 'Is there a timetable for schools too?', a: 'Yes. Schools use EduBridge school timetable software, with class and section-wise timetables, live periods for parents and smart teacher substitution.' },
];

const related = [
  ['/college-erp', 'EduBridge College ERP'],
  ['/iqac-management-software', 'IQAC management software'],
  ['/college-lecture-attendance-software', 'College lecture attendance'],
  ['/college-examination-management-software', 'College examination management'],
  ['/group-of-colleges-management-software', 'Group of colleges'],
  ['/roles/hod', 'HOD & department management'],
  ['/school-timetable-software', 'School timetable software'],
];

const schemas = [
  {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description,
    isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-IN',
  },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge College Timetable Software', url: pageUrl,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'College timetable management software', operatingSystem: 'Web, iOS, Android',
    image: `${base}/og-image.png`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' },
    isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge College ERP', url: `${base}/college-erp` },
    featureList: [
      'Department, program, semester and section-wise timetables',
      'Lecture, practical/lab and tutorial period scheduling',
      'Faculty allocation per period, including electives and lab batches',
      'Faculty workload with lecture, lab and tutorial hours and weekly limits',
      'Faculty clash detection before saving',
      'Effective-from dates for mid-semester changes',
      'Faculty availability by period and date',
      'Program and faculty timetable PDF printing',
      'Student and faculty timetable access on web and mobile apps',
      'Lecture attendance from timetable slots',
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'College ERP', item: `${base}/college-erp` },
      { '@type': 'ListItem', position: 3, name: 'College Timetable Software', item: pageUrl },
    ],
  },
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

function Check({ children }) {
  return <li className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" /> {children}</li>;
}

export default function CollegeTimetableSoftware() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={[
          'college timetable software',
          'college timetable management system',
          'college timetable software in India',
          'university timetable management software',
          'faculty scheduling software',
          'college class scheduling software',
          'semester timetable management system',
          'college ERP timetable module',
        ]}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-[radial-gradient(900px_520px_at_92%_0%,rgba(79,70,229,.14),transparent_60%),radial-gradient(700px_460px_at_0%_100%,rgba(251,146,60,.12),transparent_60%),linear-gradient(180deg,#f7f7ff,#fff)]">
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-indigo-700">Home</Link> <span aria-hidden="true">/</span>{' '}
                  <Link href="/college-erp" className="hover:text-indigo-700">College ERP</Link> <span aria-hidden="true">/</span>{' '}
                  <span className="text-slate-700">College Timetable Software</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-800"><CalendarRange size={14} /> College ERP timetable module</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  College timetable software for <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">departments, programs and semesters</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge schedules lectures, labs and tutorials for every program and semester, keeps each faculty member’s weekly load within limits, catches clashes before they reach students, and puts the timetable on every student’s and faculty member’s phone.
                </p>
                <ul className="mt-7 grid gap-2.5">{heroPoints.map((p) => <Check key={p}>{p}</Check>)}</ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => { track('cta_click', { cta: 'college_timetable_hero_demo' }); openDemo('college_timetable_hero'); }} className="btn-primary hx-btn-glow">Book a demo <ArrowRight size={18} /></button>
                  <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'college_timetable_hero' })} className="hx-btn-light gap-2"><MessageCircle size={18} className="text-emerald-600" /> WhatsApp us</a>
                  <a href={`tel:${TT_PHONE}`} onClick={() => track('phone_click', { source: 'college_timetable_hero' })} className="hx-btn-light gap-2"><Phone size={17} className="text-indigo-600" /> {TT_PHONE_LABEL}</a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><CollegeTimetableBoard /></Reveal>
            </div>
            <div className="relative mx-auto max-w-7xl px-5 pb-14 md:px-8">
              <div className="hx-stats">
                {stats.map(([v, l], i) => <Reveal key={l} delay={i * 0.08} className="hx-stat"><b>{v}</b><span>{l}</span></Reveal>)}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-white py-14 md:py-20" aria-labelledby="what-title">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">
              <Reveal>
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-800">What it is</span>
                <h2 id="what-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What is EduBridge college timetable software?</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  EduBridge college timetable software is the timetable module of <Link href="/college-erp" className="font-bold text-indigo-700 hover:underline">EduBridge College ERP</Link>. A timetable coordinator or HOD sets the college’s periods, then allocates a paper and a faculty member to every period of the week for each program, semester and section.
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  EduBridge checks every faculty member for clashes, turns the timetable into weekly lecture, lab and tutorial hours for workload, prints program and faculty timetables as PDF and shows the published timetable to students and faculty. It is built for colleges and universities; schools use <Link href="/school-timetable-software" className="font-bold text-indigo-700 hover:underline">school timetable software</Link> instead.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <ol className="grid gap-2.5" aria-label="How a college timetable is organised">
                  {structure.map(([Icon, h, t], i) => (
                    <li key={h} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white"><Icon size={18} /></span>
                      <span className="min-w-0"><b className="block text-slate-950"><span className="mr-1.5 text-indigo-600">{i + 1}.</span>{h}</b><small className="block text-sm text-slate-500">{t}</small></span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="sessions-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Lecture, practical & laboratory scheduling" id="sessions-title" sub="Every kind of teaching session fits in the same weekly grid, and each one is counted the right way in faculty workload.">
                Lectures, labs and tutorials in one timetable
              </Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sessions.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={i * 0.05} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-indigo-50/60 to-white py-16 md:py-24" aria-labelledby="workload-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
              <Reveal>
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-800">Faculty allocation & workload</span>
                <h2 id="workload-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Faculty scheduling with workload you can see</h2>
                <p className="mt-5 leading-7 text-slate-600">As faculty are allocated to periods, EduBridge works out their weekly contact hours. HODs spot overloaded and underloaded faculty before the semester starts, not after complaints.</p>
                <ul className="mt-6 grid gap-3">{workloadPoints.map((p) => <Check key={p}>{p}</Check>)}</ul>
              </Reveal>
              <Reveal delay={0.1} y={40} className="min-w-0"><FacultyWorkloadPreview /></Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="control-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Conflicts, changes & printing" id="control-title" sub="The checks and records a timetable coordinator needs through the semester.">
                Clash-free timetables that stay correct all semester
              </Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {control.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.05} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-indigo-300"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-50/70 py-16 md:py-24" aria-labelledby="access-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Student & faculty timetable access" id="access-title">The right timetable for everyone on campus</Head2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {access.map(({ icon: Icon, role, points }, i) => (
                  <Reveal key={role} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-indigo-300"><Icon size={20} /></span>
                    <h3 className="mt-5 text-lg font-black text-slate-950">{role}</h3>
                    <ul className="mt-3 grid gap-2">
                      {points.map((p) => <li key={p} className="flex gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-indigo-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-500"><Smartphone size={16} className="text-indigo-600" /> On the web ERP and your college’s branded iOS and Android apps.</p>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="erp-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="College ERP integration" id="erp-title" sub="The timetable uses the same departments, programs, semesters, papers and faculty as the rest of the college ERP, so nothing is entered twice.">
                Connected to attendance, exams and faculty records
              </Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {erp.map(([href, h, t]) => (
                  <Link key={href} href={href} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
                    <h3 className="font-black text-slate-950 group-hover:text-indigo-700">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-indigo-700">Learn more <ArrowRight size={13} /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-950 py-16 text-white md:py-24" aria-labelledby="inst-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="text-xs font-black uppercase tracking-[.18em] text-indigo-300">Built for higher education</span>
                <h2 id="inst-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Timetable software for colleges and universities in India</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {institutions.map(({ icon: Icon, title: t, text }) => (
                  <article key={t} className="h-full rounded-3xl border border-white/10 bg-white/[.05] p-6">
                    <Icon size={22} className="text-indigo-300" />
                    <h3 className="mt-4 font-black leading-6">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head2 kicker="FAQ" id="faq-title" center>College timetable software: common questions</Head2>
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

          <TimetableContact
            source="college_timetable"
            tone="indigo"
            heading="See your college’s timetable in EduBridge"
            text="Book a demo to see program and semester timetables, lab scheduling, faculty workload and the student app view, and ask how your own departments would be set up."
            whatsappMessage={waMessage}
          />
          <BrochureCTA brochure={collegeErpBrochure} location="college_module_page" className="py-12" />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
