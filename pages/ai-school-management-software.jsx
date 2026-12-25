import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  Bot,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Eye,
  FileCheck2,
  FileQuestion,
  GraduationCap,
  Landmark,
  ListChecks,
  Lock,
  MessageSquareText,
  NotebookPen,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import ProductSpotlights from '../components/ProductSpotlights';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import AiConsole from '../components/aischool/AiConsole';
import ScanToErp from '../components/aischool/ScanToErp';
import s from '../styles/AiSchool.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/ai-school-management-software';
const title = 'AI School Management Software (ERP + LMS) India | EduBridge';
const description =
  'AI school ERP + LMS: ask live school data, draft lesson plans and papers, scan marks registers and answer sheets, import calendars. Staff review every result.';

const heroPoints = [
  'AI that works on your own school’s data, not a separate chatbot',
  'Lesson plans, tests, worksheets and syllabus breakup in minutes',
  'Scan handwritten marks, answer sheets and calendars into the ERP',
  'Teachers and staff review every AI result before it is used',
];

const tools = [
  { icon: Landmark, title: 'Principal AI assistant', text: 'Ask about attendance, staff, fees, lesson plans, exams, transport and more. Answers come from live ERP data with the evidence shown.', href: '/modules/ai-assistant' },
  { icon: NotebookPen, title: 'AI lesson plans', text: 'Draft lesson plans from the syllabus and uploaded material, then edit and submit them for review.', href: '/ai-lesson-plan-generator-school' },
  { icon: ListChecks, title: 'AI lesson-plan evaluation', text: 'Coordinators get AI-suggested feedback and remarks on submitted lesson plans.', href: '/ai-lesson-plan-generator-school' },
  { icon: FileQuestion, title: 'AI question papers', text: 'Build papers from a blueprint and syllabus topics, with answer keys.', href: '/ai-question-paper-generator-school' },
  { icon: ClipboardList, title: 'AI worksheets', text: 'Practice and remedial worksheets for any class, subject and topic.', href: '/ai-worksheet-generator-school' },
  { icon: BookOpenCheck, title: 'AI syllabus breakup', text: 'Break the syllabus into month-wise and topic-wise plans for each class and teacher.', href: '/ai-syllabus-breakup-school' },
  { icon: FileCheck2, title: 'Answer-sheet evaluation', text: 'Scan handwritten answer sheets; AI suggests marks with reasons and remedials for the teacher to approve.', href: '/ai-assessment-evaluation-school' },
  { icon: ScanLine, title: 'Marks register scan', text: 'Photograph a handwritten marks register and AI fills marks entry for you to check and save.', href: '/school-exam-marks-entry-software' },
  { icon: CalendarDays, title: 'Calendar import', text: 'Upload the academic calendar document; AI finds the events and you review them before import.', href: '/modules/academic-calendar' },
  { icon: MessageSquareText, title: 'PTM feedback analysis', text: 'Scan parent–teacher meeting feedback forms and AI reads the responses into the ERP.', href: '/parent-teacher-meeting-management-software' },
  { icon: GraduationCap, title: 'AI entrance tests', text: 'Generate admission and entrance test papers for applicants.', href: '/ai-entrance-exam-software' },
  { icon: Sparkles, title: 'AI teacher assistant', text: 'One place for teachers to plan, create and assess with AI.', href: '/ai-teacher-assistant-school' },
];

const guardrails = [
  'Only the principal role can run the live-data AI assistant.',
  'The AI can use only approved, read-only ERP tools. It cannot write free-form database queries.',
  'Named student lists stay in the ERP view; the AI summary sees totals.',
  'Health details are kept out of AI summaries.',
  'Every answer shows which ERP data it was based on.',
  'Lesson plans, papers, marks and imports stay drafts until a person confirms them.',
];

const roleUse = [
  { icon: Landmark, role: 'Principal', points: ['“What needs my attention today?” across staff, students, fees and academics', 'Live attendance, fee and lesson-plan position in plain language', 'Evidence shown with every answer'] },
  { icon: UsersRound, role: 'Coordinator & HOD', points: ['AI feedback on submitted lesson plans', 'Syllabus breakup per class and teacher', 'Review AI-made papers before tests'] },
  { icon: UserRound, role: 'Teacher', points: ['Lesson plans, tests and worksheets in minutes', 'Scan marks registers and answer sheets', 'Approve AI marks with reasons before students see them'] },
  { icon: GraduationCap, role: 'Student', points: ['Topic-wise results after teacher approval', 'Reasons for lost marks', 'Remedial practice on weak topics'] },
];

const steps = [
  ['Your data is already in EduBridge', 'Classes, timetable, syllabus, attendance, fees and exams live in one ERP + LMS.'],
  ['Ask or upload', 'Type a question, pick a topic, or photograph a document.'],
  ['AI drafts the answer', 'AI works on that school context and shows what it used.'],
  ['A person reviews', 'The teacher, coordinator or principal edits and approves.'],
  ['Saved in the ERP', 'Approved work becomes part of the school’s records and reports.'],
];

const faqs = [
  { q: 'What is AI school management software?', a: 'It is a school ERP where AI helps with everyday work: answering questions about school data, drafting lesson plans and papers, reading scanned documents and giving insight. In EduBridge, AI is built into the same ERP + LMS that runs attendance, fees, exams and timetable.' },
  { q: 'What can the EduBridge AI do today?', a: 'The principal AI assistant answers questions on live ERP data. Teachers draft lesson plans, question papers and worksheets, get syllabus breakups, and scan answer sheets and marks registers. Coordinators get AI lesson-plan feedback, and admins can import an academic calendar or PTM feedback forms by scanning them.' },
  { q: 'Who can use the AI assistant that reads live school data?', a: 'The live-data assistant is for the principal role. It can use only approved, read-only ERP tools and shows the data each answer is based on.' },
  { q: 'Does the AI change marks or records on its own?', a: 'No. AI results such as marks, lesson plans, papers and calendar events stay drafts until a teacher or authorised staff member reviews and confirms them.' },
  { q: 'Can AI evaluate handwritten answer sheets?', a: 'Yes. Teachers scan answer sheets on mobile and AI suggests marks with a reason for each question and remedial suggestions. The teacher approves before results are published.' },
  { q: 'Can I scan a handwritten marks register?', a: 'Yes. Photograph the register and AI reads roll numbers and marks into marks entry. You check, correct if needed and save.' },
  { q: 'How does AI calendar import work?', a: 'Upload the academic calendar document. AI finds the events, dates and types, and you review them before they are imported into the ERP calendar.' },
  { q: 'Is student data safe with AI?', a: 'The live-data assistant uses approved, read-only tools, keeps named lists in the ERP view, keeps health details out of summaries and is limited to the principal role. Other AI tools work inside each user’s normal ERP permissions.' },
  { q: 'Do teachers need training to use AI?', a: 'Very little. AI tools sit inside the screens teachers already use, such as lesson plans, assessments and marks entry, with simple prompts and review steps.' },
  { q: 'Is AI a separate product?', a: 'No. AI is part of EduBridge ERP + LMS, so it works with your classes, subjects, timetable, syllabus and exams without exporting data to another tool.' },
  { q: 'Does EduBridge work for colleges too?', a: 'Yes. EduBridge also runs colleges, with semesters, credits, SGPA and CGPA, lecture attendance, placements, hostel and accreditation workflows.' },
  { q: 'How much does EduBridge cost?', a: 'All modules are included at ₹10,000 per month for up to 1,000 students. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/school-management-system', 'School management system guide'],
  ['/college-erp', 'College ERP software'],
  ['/lms', 'AI-powered LMS'],
  ['/ai-assessment-evaluation-school', 'Smart assessments'],
  ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'],
  ['/ai-question-paper-generator-school', 'AI question paper generator'],
  ['/teacher-360-view', 'Teacher 360° view'],
  ['/student-360-view', 'Student 360° view'],
];

export default function AiSchoolPage() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge AI School Management Software', applicationCategory: 'EducationalApplication', applicationSubCategory: 'AI school ERP + LMS', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: tools.map((t) => t.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'AI School Management Software', item: url }] },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How AI works inside EduBridge school ERP', step: steps.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: t })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['AI school management software', 'AI school ERP', 'AI powered school ERP India', 'school ERP with AI', 'AI LMS for schools', 'AI for principals', 'AI lesson plan and question paper']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-violet-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">AI School Management Software</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-violet-800"><Sparkles size={14} /> AI-powered ERP + LMS</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  AI school management software that <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">knows your school</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge puts AI inside the ERP + LMS your school already runs on. The principal asks about today’s attendance, fees and lesson plans in plain language. Teachers draft papers and lesson plans in minutes and scan handwritten sheets straight into the ERP. People approve; AI does the heavy lifting.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-violet-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#scan" className="hx-btn-light">Try the AI scan <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><AiConsole /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-14 md:py-20" aria-labelledby="how-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">How it works</span>
                <h2 id="how-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">AI on your school data, with a person in charge</h2>
              </Reveal>
              <ol className="mt-10 grid gap-4 md:grid-cols-5">
                {steps.map(([n, t], i) => (
                  <Reveal as="li" key={n} delay={i * 0.06} className="relative rounded-3xl border border-slate-200 bg-white p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-pink-500 text-sm font-black text-white">{i + 1}</span>
                    <h3 className="mt-4 font-black text-slate-950">{n}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section id="scan" className="py-16 md:py-24" aria-labelledby="scan-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">From paper to ERP</span>
                <h2 id="scan-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Photograph it. AI reads it. You confirm it.</h2>
                <p className="mt-5 leading-7 text-slate-600">No more typing marks registers or calendars by hand. Pick a document to watch AI read it into EduBridge, then confirm.</p>
              </Reveal>
              <ScanToErp />
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-violet-50/60 to-white py-16 md:py-24" aria-labelledby="tools-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">AI tools in EduBridge</span>
                <h2 id="tools-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">12 ways AI helps your school every day</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map(({ icon: Icon, title: t, text, href }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
                    <Link href={href} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Icon size={20} /></span>
                      <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{text}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-violet-700">Learn more <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">For every role</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">What AI does for each person in school</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {roleUse.map(({ icon: Icon, role, points }, i) => (
                  <Reveal key={role} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{role}</h3>
                    <ul className="mt-3 grid gap-2">
                      {points.map((p) => <li key={p} className="flex gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-violet-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-950 py-16 text-white md:py-24" aria-labelledby="safe-title">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-violet-200"><ShieldCheck size={14} /> Responsible AI</span>
                <h2 id="safe-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Guardrails are built in, not bolted on</h2>
                <p className="mt-5 leading-7 text-slate-300">School data is sensitive. EduBridge AI follows strict rules about who can ask, what it can read and what it can change.</p>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {guardrails.map((g, i) => (
                  <Reveal as="li" key={g} delay={(i % 2) * 0.06} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    {i % 2 ? <Eye size={18} className="mt-0.5 shrink-0 text-pink-300" /> : <Lock size={18} className="mt-0.5 shrink-0 text-violet-300" />}
                    <span className="text-sm leading-6 text-slate-200">{g}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="video-title">
            <div className="mx-auto max-w-5xl px-5 md:px-8">
              <Reveal className="mb-8 text-center">
                <span className="brand-kicker">Watch</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">See EduBridge AI in action</h2>
              </Reveal>
              <Reveal className="overflow-hidden rounded-3xl shadow-2xl"><LiteYouTube id="jX8am6fMDHk" title="EduBridge AI school management software demo" /></Reveal>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">AI school management software: FAQs</h2>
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
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><Bot size={14} /> {label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <ProductSpotlights chatbotText="AI for your website visitors too: an admission chatbot that answers from your approved information and hands over to your team." fieldproText="AI SmartScan reads handwritten student registers for admission field teams, with review and manager approval before import." />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
