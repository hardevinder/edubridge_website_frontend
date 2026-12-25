import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  Gauge,
  HeartHandshake,
  Landmark,
  LineChart,
  ListChecks,
  NotebookPen,
  Repeat,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  UserRoundCog,
  UsersRound,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import TeacherPreview from '../components/teacher360/TeacherPreview';
import ScoreExplorer from '../components/teacher360/ScoreExplorer';
import TeamOverview from '../components/teacher360/TeamOverview';
import s from '../styles/Student360.module.css';
import t from '../styles/Teacher360.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/teacher-360-view';
const title = 'Teacher 360 View: Complete Teacher Profile | EduBridge';
const description =
  'See every teacher in one 360° view: timetable, attendance, lesson plans, syllabus, diary, assessments, student growth, substitutions, duties and a fair score.';

const heroPoints = [
  'Timetable, attendance, leave, lesson plans, diary and assessments together',
  'Teaching result and student learning growth, class by class',
  'A rule-based professional score with the reason behind every part',
  'Teachers see their own; HODs and leaders see their teams',
];

const flow = [
  { icon: ListChecks, title: 'Teachers work as usual', text: 'Attendance, diary, lesson plans, syllabus, tests and substitutions are recorded in EduBridge.' },
  { icon: LineChart, title: 'Evidence builds up', text: 'Each record becomes evidence in the teacher’s 360° picture, with no extra forms.' },
  { icon: Gauge, title: 'Score with reasons', text: 'Nine parts are scored by rules, weighted by your policy, and explained.' },
  { icon: HeartHandshake, title: 'Support and appraise', text: 'Leaders see where each teacher needs support and use it for fair appraisal.' },
];

const areas = [
  { icon: CalendarCheck2, title: 'Attendance', text: 'Days present from geo-fenced app punch-in, with approved leave excluded.', w: 15 },
  { icon: NotebookPen, title: 'Diary compliance', text: 'Diary entries posted for the class-subject days the teacher taught.', w: 10 },
  { icon: BookOpenCheck, title: 'Lesson planning', text: 'Weekly class-subject lesson plans prepared and credited.', w: 15 },
  { icon: ListChecks, title: 'Syllabus progress', text: 'Syllabus items due by now that are actually completed.', w: 15 },
  { icon: ClipboardCheck, title: 'Assessments & results', text: 'Assessments created, evaluated and published on time against the target.', w: 15 },
  { icon: LineChart, title: 'Teaching result & growth', text: 'Learning growth of the teacher’s classes, in percentage points, plus pass percentage.', w: 15 },
  { icon: Repeat, title: 'Substitution duties', text: 'Substitutions assigned and completed, with leave and overrides excluded.', w: 5 },
  { icon: ShieldCheck, title: 'Other duties', text: 'Approved ratings for exam duty, events and other responsibilities.', w: 5 },
  { icon: Award, title: 'Achievements & contribution', text: 'Approved ratings for achievements and contributions to the school.', w: 5 },
];

const roles = [
  { icon: UserRound, who: 'Teachers', points: ['See their own 360° picture and score', 'Know exactly why each part scored as it did', 'Get AI-suggested next steps', 'No extra paperwork to collect evidence'] },
  { icon: UsersRound, who: 'HODs', points: ['Their department’s teachers in one view', 'Spot who needs support, and where', 'Check lesson plans and syllabus progress', 'Prepare for review meetings'] },
  { icon: UserRoundCog, who: 'Coordinators & HR', points: ['Add duty and achievement ratings with audit', 'Day overrides for special days', 'Set weightage versions by date', 'Download PDF reports'] },
  { icon: Landmark, who: 'Principal & management', points: ['Management overview of every teacher', 'Teaching result, growth and pass % together', 'Support opportunities, not a leaderboard', 'Fair, evidence-based appraisal'] },
];

const features = [
  { icon: UserRound, title: 'One teacher, one complete picture', text: 'Timetable, attendance, leave, lesson plans, diary, assessments, student growth, substitutions and duties together.' },
  { icon: Gauge, title: 'Nine-part professional score', text: 'Attendance, diary, lesson planning, syllabus, assessments, teaching result, substitutions, duties and achievements.' },
  { icon: SlidersHorizontal, title: 'Dynamic weightage', text: 'Set how much each part counts. Weightage is saved as versions with an effective-from date.' },
  { icon: Scale, title: 'Fair by design', text: 'Parts without evidence are not counted against the teacher, and approved leave is excluded.' },
  { icon: ListChecks, title: '“Why this score” for every part', text: 'Each part shows the evidence and the reason, such as 11 of 12 weekly plans credited.' },
  { icon: LineChart, title: 'Teaching result & student growth', text: 'Class-wise learning growth and pass percentage show the teacher’s impact on students.' },
  { icon: Sparkles, title: 'AI growth insight', text: 'An evidence-based summary of strengths and next actions. AI cannot change the score.' },
  { icon: ShieldCheck, title: 'Manual entries with audit', text: 'Duty, achievement and manual scores are added with a reason and can be revoked, all on record.' },
  { icon: FileDown, title: 'PDF performance report', text: 'Download a teacher’s performance report for review meetings and files.' },
];

const faqs = [
  { q: 'What is a Teacher 360 view?', a: 'A Teacher 360 view brings everything about a teacher’s work into one place: timetable, attendance, leave, lesson plans, syllabus progress, diary, assessments, student results, substitutions, duties and achievements. In EduBridge it comes with a rule-based professional score that explains itself.' },
  { q: 'What information does EduBridge Teacher 360° include?', a: 'Attendance and leave, the timetable and substitutions, weekly lesson plans, syllabus progress, diary entries, assessments created and evaluated, class-wise teaching results and learning growth, other duties, and achievements and contributions.' },
  { q: 'How is the teacher’s professional score calculated?', a: 'Nine parts are scored from ERP records. Each part has a weight set by the school. The final score is the weighted average of the parts that have evidence: the sum of score × weight divided by the sum of those weights.' },
  { q: 'What are the default weights?', a: 'Attendance 15%, diary compliance 10%, lesson planning 15%, syllabus progress 15%, assessments and results 15%, teaching result and student growth 15%, substitution duties 5%, other duties 5% and achievements 5%. Schools can change them.' },
  { q: 'Is the score fair if some data is missing?', a: 'Yes. A part with no evidence, such as no approved achievement rating yet, is marked not applicable and left out instead of counting as zero. Approved leave is excluded from attendance and substitution scoring.' },
  { q: 'Can teachers see why they got a score?', a: 'Yes. Every part shows “why the system gave this score” with the evidence behind it, for example 23 of 24 expected days present or 17 of 21 due syllabus items completed.' },
  { q: 'Does AI decide the teacher’s score?', a: 'No. The score is rule-based. The AI growth insight only explains the evidence and suggests strengths and next steps; it cannot change the score.' },
  { q: 'Who can see Teacher 360°?', a: 'Teachers see their own. HODs, coordinators, HR, the principal and admin can see their teachers, and managers see the management overview.' },
  { q: 'Is it a teacher leaderboard?', a: 'No. The management overview is meant for support and appraisal review. It shows each teacher’s support opportunity, the part where they can improve most, rather than ranking teachers publicly.' },
  { q: 'Can leaders add ratings for duties and achievements?', a: 'Yes. Managers can add duty and achievement ratings or manual score adjustments with a reason. Each entry is audited and can be revoked.' },
  { q: 'Can we download a teacher’s report?', a: 'Yes. A PDF performance report can be downloaded for review meetings and records.' },
  { q: 'How is Teacher 360° connected to substitution and assessments?', a: 'Substitutions from the timetable count as substitution duties, and assessments created and evaluated by the teacher count in the assessments part, so the teacher’s everyday work is recognised automatically.' },
  { q: 'Is Teacher 360° included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules included. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/teacher-performance-appraisal-software', 'Teacher performance appraisal'],
  ['/student-360-view', 'Student 360° view'],
  ['/teacher-substitution-management-software', 'Substitution management'],
  ['/lms', 'AI-powered LMS'],
  ['/ai-syllabus-breakup-school', 'AI syllabus breakup'],
  ['/ai-assessment-evaluation-school', 'Smart assessment'],
  ['/school-hr-payroll-software', 'HR & payroll'],
  ['/school-timetable-software', 'Timetable software'],
];

export default function Teacher360Page() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge Teacher 360°', applicationCategory: 'EducationalApplication', applicationSubCategory: 'Teacher 360 view and teacher performance software', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: features.map((f) => f.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Teacher 360° View', item: url }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How Teacher 360° builds a teacher’s complete picture', step: flow.map((f, i) => ({ '@type': 'HowToStep', position: i + 1, name: f.title, text: f.text })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['teacher 360 view', 'teacher 360 degree profile', 'teacher profile software for schools', 'teacher performance dashboard', 'teacher evaluation software', 'teacher professional score', 'school teacher monitoring software']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={t.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-violet-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">Teacher 360° View</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-violet-800"><UserRound size={14} /> Teacher 360°</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  Teacher 360 view: <span className="bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent">every teacher’s work</span>, seen fairly.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge Teacher 360° brings a teacher’s timetable, attendance, lesson plans, syllabus, diary, assessments, student growth, substitutions and duties together, with a professional score that explains every part.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-violet-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#score" className="hx-btn-light">Try the score explorer <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><TeacherPreview /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-14 md:py-20" aria-labelledby="flow-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">How it works</span>
                <h2 id="flow-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Everyday teaching becomes the evidence</h2>
              </Reveal>
              <ol className={`${s.flow} mt-9`}>
                {flow.map(({ icon: Icon, title: x, text }, i) => (
                  <Reveal as="li" key={x} delay={i * 0.06}>
                    <span><Icon size={18} /></span>
                    <h3>{x}</h3>
                    <p>{text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section id="score" className="py-16 md:py-24" aria-labelledby="score-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Try it: the professional score</span>
                <h2 id="score-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">A score teachers can trust, because it explains itself</h2>
                <p className="mt-5 leading-7 text-slate-600">Move the weight sliders to match your school’s policy and the final score recalculates with the same rule EduBridge uses. Click any part to see why the system gave that score.</p>
              </Reveal>
              <Reveal className="min-w-0"><ScoreExplorer /></Reveal>
              <p className="mt-3 text-center text-xs font-semibold text-slate-500">Sample data for illustration.</p>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-violet-50/60 to-white py-16 md:py-24" aria-labelledby="areas-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Nine parts, one picture</span>
                <h2 id="areas-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">What Teacher 360° brings together</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {areas.map(({ icon: Icon, title: x, text, w }, i) => (
                  <Reveal key={x} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Icon size={20} /></span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-600">Default {w}%</span>
                    </div>
                    <h3 className="mt-4 font-black text-slate-950">{x}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24" aria-labelledby="team-title">
            <div className="hx-aurora hx-aurora-soft opacity-30" aria-hidden="true"><i /><i /><i /></div>
            <div className="relative mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto mb-10 max-w-3xl text-center">
                <span className="text-xs font-black uppercase tracking-[.18em] text-violet-300">For principals and HODs</span>
                <h2 id="team-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Every teacher at a glance, with where they need support</h2>
                <p className="mt-5 leading-7 text-slate-300">Professional score, teaching result, growth, pass percentage and evidence coverage side by side. Click a column to sort.</p>
              </Reveal>
              <Reveal className="min-w-0"><TeamOverview /></Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who uses it</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Useful for teachers, not just about them</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(({ icon: Icon, who, points }, i) => (
                  <Reveal key={who} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <ul className="mt-3 space-y-2">
                      {points.map((p) => <li key={p} className="flex items-start gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-violet-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge Teacher 360°</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: x, text }, i) => (
                  <Reveal key={x} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{x}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-white p-6 ring-1 ring-slate-200 md:flex-row md:items-center md:justify-between md:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><Award size={22} /></span>
                  <div>
                    <h3 className="text-xl font-black text-slate-950">Using it for annual appraisal?</h3>
                    <p className="mt-1 text-slate-600">See how the same evidence powers fair teacher performance appraisal.</p>
                  </div>
                </div>
                <Link href="/teacher-performance-appraisal-software" className="btn-primary shrink-0">Teacher appraisal <ArrowRight size={18} /></Link>
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Teacher 360 view: FAQs</h2>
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
