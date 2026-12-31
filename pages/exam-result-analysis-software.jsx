import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BarChart3, BookOpen, BrainCircuit, CheckCircle2, ClipboardCheck, FileSpreadsheet, FileText, GraduationCap, Layers, Lock,
  Sparkles, Target, TrendingUp, Trophy, UserRound, Users, X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import ResultDashboard from '../components/results/ResultDashboard';
import ResultAnalyzer from '../components/results/ResultAnalyzer';

const base = 'https://www.edubridgeerp.in';
const path = '/exam-result-analysis-software';
const pageUrl = `${base}${path}`;
const title = 'Exam Result Analysis Software: Class, Student & Teacher-wise | EduBridge';
const description = 'Exam result analysis for schools and colleges: class, student, subject and teacher-wise results, PT-1 vs Half-Yearly comparison, toppers and weak students.';

const heroPoints = [
  'Ready the moment marks are entered, with no Excel to build',
  'Class, section, student, subject and teacher-wise views',
  'Compare any two exams and see who improved or slipped',
  'Students needing support flagged, with an AI summary',
];

const stats = [
  ['5', 'performance bands, from 90–100% to below 40%'],
  ['4', 'ways to slice results: class, student, subject, teacher'],
  ['1', 'click for a whole class of A4 student reports'],
  ['0', 'marks typed twice: report cards use the same data'],
];

const views = [
  [GraduationCap, 'Class & section-wise', 'Class average, students assessed, performance distribution and section-to-section comparison for every exam.', ['Class & section summaries', 'Performance bands', 'Complete class student list']],
  [Users, 'Student-wise', 'Each student’s subject-wise comparison across exams, with subjects improved and declined, and a printable report.', ['Exam-to-exam progress', 'Subjects improved / declined', 'A4 landscape PDF report']],
  [BookOpen, 'Subject-wise', 'How each subject performed across exams and sections, with the assigned teachers alongside.', ['Subject-wise class average', 'Subject comparison summary', 'Weakest subject highlighted']],
  [UserRound, 'Teacher-wise', 'Every class and subject a teacher teaches, with averages, change and how many students improved or declined.', ['Teacher directory', 'Class & subject averages', 'Feeds Teacher Performance']],
];

const steps = [
  [ClipboardCheck, 'Teachers enter marks', 'Marks entry by subject and component, with locking once checked.'],
  [Lock, 'Marks are locked', 'The exam cell sees which teachers have finished and locks the marks.'],
  [BarChart3, 'Analysis is ready', 'Class, student, subject and teacher views update straight away.'],
  [Target, 'Action follows', 'Teachers and coordinators plan support for flagged students before the next exam.'],
];

const roles = [
  ['Principal & management', 'Whole-school and class-wise results, weakest subjects and an AI summary, without asking anyone for a report.'],
  ['Exam controller / exam cell', 'Marks-entry completion, class-wise result summary with Excel export, final result summary.'],
  ['Coordinators & HODs', 'Their classes or department: subject comparisons and students who need support.'],
  ['Teachers', 'Results of the classes and subjects they teach, and each student’s progress.'],
];

const compare = [
  ['Time to first analysis', 'Days after the exam, once someone builds the Excel', 'As soon as marks are entered'],
  ['Exam comparison', 'Copy-paste between sheets', 'Pick any two exams: PT-1, PT-2, Half-Yearly'],
  ['Weak students', 'Found when the report card comes out', 'Flagged by band and by falling marks'],
  ['Teacher-wise view', 'Rarely done', 'Built in, for every class and subject'],
  ['Student report', 'Typed one by one', 'A4 PDF for a whole class in one go'],
  ['Errors', 'Formula and copy mistakes', 'Same locked marks as the report card'],
];

const faqs = [
  { q: 'What is exam result analysis software?', a: 'It turns exam marks into summaries and comparisons by class, section, subject, student and teacher, so schools and colleges can see what went well and which students need help.' },
  { q: 'Can we see class-wise and section-wise results?', a: 'Yes. Every class and section gets a result summary with class average, students assessed and a performance distribution, and you can compare sections subject by subject.' },
  { q: 'What are performance bands?', a: 'Students are grouped by percentage: 90–100%, 75–89%, 60–74%, 40–59% and below 40%. It shows at a glance how a class is spread and who needs support.' },
  { q: 'Can we compare one exam with another?', a: 'Yes. Compare exams such as PT-1, PT-2 and Half-Yearly for each student, class and subject. The change is shown in percentage points, with counts of students who improved and declined.' },
  { q: 'Is there teacher-wise result analysis?', a: 'Yes. Each teacher’s classes and subjects are shown with averages, change between exams and students improved or declined. These results also feed the Teacher Performance dashboard.' },
  { q: 'Can we print a performance report for each student?', a: 'Yes. The student performance report prints as an A4 landscape PDF, one page per student, and you can print the complete class at once.' },
  { q: 'Can we export results to Excel?', a: 'Yes. The class-wise result summary exports to a formatted Excel file, with options for grades, totals, decimal places and rounding.' },
  { q: 'Do we need to enter marks separately for analysis?', a: 'No. The analysis uses the same marks teachers enter for report cards, so it is ready as soon as marks are entered.' },
  { q: 'Who can see the analysis?', a: 'Access is role-based. Principals see the whole school, coordinators and HODs their classes or department, and teachers the classes and subjects they teach.' },
  { q: 'Does it work for colleges and universities?', a: 'Yes. Colleges get class, subject, student and faculty-wise analysis, plus semester results with SGPA, CGPA and a backlog register.' },
  { q: 'How does AI help with result analysis?', a: 'AI summarises results and highlights classes, subjects and students that need attention. Staff review every insight and make the decisions.' },
  { q: 'Can we analyse CBSE board results?', a: 'Yes. The free CBSE Result Analyzer reads the official Class 10 or 12 result TXT file and gives summaries, toppers, stream detection and subject-wise performance.' },
  { q: 'Is result analysis included in the price?', a: 'Yes. It is part of all modules in the ₹10,000 per month plan for schools with up to 1,000 students. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/school-college-report-builder-software', 'Report builder and management reports'],
  ['/school-exam-marks-entry-software', 'Marks entry'],
  ['/custom-report-card-designer-school', 'Report card software'],
  ['/teacher-performance-appraisal-software', 'Teacher performance & appraisal'],
  ['/student-360-view', 'Student 360° view'],
  ['/school-examination-management-software', 'School exam management'],
  ['/college-examination-management-software', 'College & university exams'],
  ['/lms', 'AI-powered LMS'],
  ['/ai-assessment-evaluation-school', 'AI assessment & evaluation'],
  ['/ai-result-analyzer-for-schools', 'Marks in Excel? AI Result Analyzer'],
  ['/cbse-analyzer', 'Free CBSE Result Analyzer'],
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-IN' },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Exam Result Analysis', url: pageUrl,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'Exam result analysis software', operatingSystem: 'Web, Android, iOS', description,
    provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' },
    featureList: ['Class-wise result analysis', 'Section-wise comparison', 'Student-wise progress', 'Subject-wise analysis', 'Teacher-wise result analysis', 'Exam-to-exam comparison', 'Performance bands', 'Toppers and students needing support', 'A4 student performance reports', 'Excel export', 'AI result summary'],
  },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Exam Result Analysis Software', item: pageUrl }] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How exam result analysis works in EduBridge', step: steps.map(([, name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

function Head2({ kicker, id, children, sub, center, dark }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] ${dark ? 'bg-white/10 text-emerald-300' : 'bg-indigo-50 text-indigo-800'}`}>{kicker}</span>
      <h2 id={id} className={`mt-4 text-3xl font-black tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-slate-950'}`}>{children}</h2>
      {sub && <p className={`mt-5 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  );
}

export default function ExamResultAnalysisPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['exam result analysis software', 'result analysis software for schools', 'student performance analysis software', 'class wise result analysis', 'subject wise result analysis', 'teacher wise result analysis', 'school result analysis', 'college result analysis software', 'exam comparison PT-1 half yearly']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_12%_18%,#4f46e5_0,transparent_32%),radial-gradient(circle_at_88%_8%,#10b981_0,transparent_26%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.92fr_1.08fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span className="text-emerald-300">Exam Result Analysis</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-black uppercase tracking-[.15em] text-emerald-300"><Sparkles size={14} /> Exam Result Analysis</span>
                <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-5xl lg:text-[3.3rem]">
                  Exam result analysis: class, student, subject and <span className="bg-gradient-to-r from-emerald-300 to-cyan-200 bg-clip-text text-transparent">teacher-wise</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                  The moment marks are entered, EduBridge shows how every class, subject, student and teacher performed. Compare PT-1 with Half-Yearly, find toppers and students who are slipping, and act before the next exam.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#try" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10">Try the analyzer <ArrowRight size={17} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><ResultDashboard /></Reveal>
            </div>
          </section>

          <section className="border-b border-slate-100 bg-white py-10" aria-label="At a glance">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 md:px-8 lg:grid-cols-4">
              {stats.map(([n, t]) => (
                <Reveal key={t} className="flex items-center gap-4">
                  <b className="text-5xl font-black tabular-nums text-indigo-700">{n}</b>
                  <span className="text-sm font-bold leading-5 text-slate-600">{t}</span>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="try" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="try-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Try it yourself" id="try-title" sub="A sample Class 10-A with three exams. Pick two exams to compare, switch views, tap a performance band, sort by the biggest drop, or open any student’s report.">
                See your results the way your principal will
              </Head2>
              <Reveal><ResultAnalyzer /></Reveal>
              <p className="mt-4 text-center text-xs font-semibold text-slate-500">Sample data. In the ERP, every view is built from the marks your teachers enter.</p>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="views-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Ways to analyse results" id="views-title" sub="Every view comes from the same marks, and each person sees what their role allows.">
                Four views of every exam
              </Head2>
              <div className="grid gap-5 md:grid-cols-2">
                {views.map(([Icon, h, t, pts], i) => (
                  <Reveal key={h} delay={(i % 2) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white"><Icon size={22} /></span>
                    <h3 className="mt-5 text-2xl font-black text-slate-950">{h} analysis</h3>
                    <p className="mt-2 leading-7 text-slate-600">{t}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {pts.map((p) => <li key={p} className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800">{p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="how-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="How it works" id="how-title">From marks entry to action, the same day</Head2>
              <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {steps.map(([Icon, h, t], i) => (
                  <Reveal as="li" key={h} delay={i * 0.06} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="absolute right-5 top-5 text-4xl font-black text-slate-100">{i + 1}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="bg-slate-950 py-16 text-white md:py-24" aria-labelledby="ai-title">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-2">
              <div>
                <Head2 kicker="AI result summary" id="ai-title" dark sub="AI reads the results and tells leadership where to look: the weakest subject, the sections that slipped and the students below the line. Staff review every insight and decide what to do.">
                  Know what the results mean in one minute
                </Head2>
                <ul className="grid gap-3">
                  {['Weakest subject and section for each exam', 'Students whose marks are falling exam after exam', 'Students below 40% who need remedial support', 'Insights reviewed by staff, never auto-acted'].map((p) => (
                    <li key={p} className="flex gap-3 font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /> {p}</li>
                  ))}
                </ul>
              </div>
              <Reveal className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] text-emerald-300"><BrainCircuit size={15} /> Sample summary · Class 10-A · Half-Yearly</p>
                <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-200">
                  <p className="rounded-2xl bg-white/5 p-4"><TrendingUp size={15} className="mr-1.5 inline text-emerald-300" /> Class average rose from 72.5% in PT-1 to 74.7%. 9 of 12 students improved.</p>
                  <p className="rounded-2xl bg-white/5 p-4"><Target size={15} className="mr-1.5 inline text-orange-300" /> Maths is the weakest subject (71.1%). Kabir Singh dropped below 40% in Maths.</p>
                  <p className="rounded-2xl bg-white/5 p-4"><Trophy size={15} className="mr-1.5 inline text-amber-300" /> Diya Patel tops the class at 96.3%. Ananya Bansal and Arjun Mehra declined in every subject.</p>
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-400">Reviewed by: Academic coordinator</p>
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="Who uses it" id="roles-title">The right view for every role</Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(([r, t]) => (
                  <Reveal key={r} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <Layers size={20} className="text-indigo-600" />
                    <h3 className="mt-3 font-black text-slate-950">{r}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[[FileText, 'A4 student performance reports', 'One landscape page per student with subject-wise comparison across exams. Print the whole class at once for the PTM.'], [FileSpreadsheet, 'Excel export', 'Class-wise result summary to a formatted Excel file, with grades, totals, decimals and rounding as you choose.']].map(([Icon, h, t]) => (
                  <Reveal key={h} className="flex gap-4 rounded-3xl bg-indigo-50 p-6">
                    <Icon size={24} className="shrink-0 text-indigo-700" />
                    <div><h3 className="font-black text-slate-950">{h}</h3><p className="mt-1 text-sm leading-6 text-slate-700">{t}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-indigo-50/50 to-white py-16 md:py-24" aria-labelledby="compare-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Head2 kicker="Before and after" id="compare-title">Excel result analysis vs EduBridge</Head2>
              <Reveal className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-950 text-white"><tr><th scope="col" className="p-4">&nbsp;</th><th scope="col" className="p-4">Excel and registers</th><th scope="col" className="p-4">EduBridge</th></tr></thead>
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
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="video-title">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <Head2 kicker="Watch & try free" id="video-title" sub="See result analysis in the ERP, or analyse your own CBSE Class 10 or 12 board result for free right now.">
                  See it in action
                </Head2>
                <Link href="/cbse-analyzer" className="group flex items-center gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white"><BarChart3 size={22} /></span>
                  <span><b className="block font-black text-slate-950 group-hover:text-emerald-800">Free CBSE Result Analyzer</b><span className="text-sm text-slate-600">Upload the official TXT file: summaries, toppers, streams and subject-wise results.</span></span>
                  <ArrowRight size={18} className="ml-auto shrink-0 text-emerald-700" />
                </Link>
              </div>
              <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="aspect-video overflow-hidden rounded-3xl bg-slate-900 shadow-xl"><LiteYouTube id="Mrq-GG5RZnQ" title="Exam result analysis in EduBridge" className="h-full w-full" /></div>
                <div className="aspect-video overflow-hidden rounded-3xl bg-slate-900 shadow-xl"><LiteYouTube id="ObbbYkWbT5U" title="Student performance analysis in EduBridge" className="h-full w-full" /></div>
              </Reveal>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head2 kicker="FAQ" id="faq-title" center>Exam result analysis: FAQs</Head2>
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

          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
