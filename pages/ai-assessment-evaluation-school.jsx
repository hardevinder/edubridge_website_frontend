import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Layers3,
  Lightbulb,
  ListChecks,
  Printer,
  ScanLine,
  Shuffle,
  Sparkles,
  Target,
  Wand2,
  GraduationCap,
  HeartHandshake,
  Users,
  Landmark,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import PaperBuilder from '../components/assessment/PaperBuilder';
import TakeModes from '../components/assessment/TakeModes';
import InsightsShowcase from '../components/assessment/InsightsShowcase';
import s from '../styles/Assessment.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/ai-assessment-evaluation-school';
const title = 'Student Assessment Software with AI Evaluation | EduBridge';
const description =
  'AI-made papers from your syllabus, online or offline tests, handwritten answer scanning with question-wise marks and reasons, and topic-wise student insights.';

const heroPoints = [
  'AI builds the paper from your syllabus topics and blueprint',
  'Online tests, or printed papers with handwritten answers scanned on mobile',
  'Question-wise marks with a reason for every mark, approved by the teacher',
  'Topic-wise insights and remedials for students, classes and leaders',
];

const journey = [
  { icon: Wand2, title: 'Create with AI', text: 'Pick topics, set the blueprint, get a full paper.' },
  { icon: CalendarClock, title: 'Assign', text: 'Online with a timer, or print for offline.' },
  { icon: ScanLine, title: 'Evaluate', text: 'Auto-check or scan handwritten sheets.' },
  { icon: CheckCircle2, title: 'Approve', text: 'Teacher reviews before students see it.' },
  { icon: BarChart3, title: 'Analyse', text: 'Topic-wise results for each student and class.' },
  { icon: Lightbulb, title: 'Remediate', text: 'Remedials for the weak topics.' },
  { icon: Award, title: 'Recognise', text: 'Counted in teacher performance.' },
];

const blueprintPoints = [
  { icon: BookOpenCheck, title: 'Topics from your syllabus', text: 'Choose the class, subject, unit and topics from the syllabus already in EduBridge — no typing chapter lists.' },
  { icon: Layers3, title: 'Blueprint and criteria', text: 'Set how many MCQ, true/false, fill-in-the-blank, short and long answer questions, their marks and difficulty, or describe the criteria in your own words.' },
  { icon: Sparkles, title: 'AI writes the paper', text: 'Questions are generated to match the blueprint, with marks and difficulty balanced and answers and explanations prepared.' },
  { icon: FileText, title: 'You stay the editor', text: 'Edit, replace or reorder any question, save as a draft and publish when you are happy.' },
];

const features = [
  { icon: Wand2, title: 'AI question paper generation', text: 'Full papers from syllabus topics and a blueprint, with answers and explanations.' },
  { icon: ListChecks, title: 'Five question types', text: 'MCQ, true/false, fill in the blank, short answer and long answer in one paper.' },
  { icon: ClipboardCheck, title: 'Tests, quizzes, worksheets', text: 'Create assessments, tests, quizzes, practice tests and worksheets.' },
  { icon: CalendarClock, title: 'Online test controls', text: 'Duration, availability window, deadline and maximum attempts for each test.' },
  { icon: Shuffle, title: 'Randomised questions', text: 'Shuffle question order and answer options for every student.' },
  { icon: Printer, title: 'Offline papers', text: 'Print the same paper for classroom tests and evaluate it digitally later.' },
  { icon: ScanLine, title: 'Handwritten answer scanning', text: 'Scan answer sheets with the mobile app; the system reads them and suggests marks.' },
  { icon: FileText, title: 'Reason for every mark', text: 'Question-wise marks with the reason marks were given or cut, visible to the student.' },
  { icon: CheckCircle2, title: 'Teacher approval first', text: 'Release results immediately for auto-checked tests, after teacher approval, or at a scheduled time.' },
  { icon: Target, title: 'Topic-wise class analysis', text: 'See which topics the class found hardest and which students need attention.' },
  { icon: Lightbulb, title: 'Remedial suggestions', text: 'Each student gets remedials for the topics where they lost marks.' },
  { icon: Award, title: 'Lesson progress & teacher performance', text: 'Principals and coordinators see lesson progress, and assessment work counts in teacher performance.' },
];

const faqs = [
  { q: 'What is smart assessment software for schools?', a: 'It is software that helps teachers create, conduct and evaluate tests in one place. In EduBridge, teachers build papers with AI from the syllabus and a blueprint, run them online or on paper, evaluate them with AI assistance and get topic-wise insights and remedials for every student.' },
  { q: 'How does the AI create a question paper?', a: 'The teacher picks the class, subject and syllabus topics, then sets a blueprint — how many questions of each type, their marks and difficulty — or describes the criteria. EduBridge generates the questions with answers and explanations, balanced to the blueprint, and the teacher can edit any question before publishing.' },
  { q: 'Can students take the test online and offline?', a: 'Yes. A test can be assigned online on the student app or web, with a timer, availability window and attempt limit, or printed and conducted on paper in class.' },
  { q: 'How are handwritten answer sheets evaluated?', a: 'The teacher scans the answer sheets with the EduBridge mobile app. The system reads the handwritten answers and suggests question-wise marks with the reason for each mark. The teacher reviews and adjusts the marks before publishing.' },
  { q: 'Do students see results immediately?', a: 'Only if the school wants that. Results can be released immediately for auto-checked tests, after the teacher has reviewed and approved them, or at a scheduled time.' },
  { q: 'What insights do students and parents get?', a: 'Students and parents see the score, topic-wise performance, question-wise marks with reasons, and remedial suggestions for the weak topics, on the app and the web.' },
  { q: 'How do teachers know which topics to re-teach?', a: 'The class analysis shows topic-wise averages, the score distribution and the students who need attention, so teachers can see which topics need more focus.' },
  { q: 'Can the principal and coordinator see assessment progress?', a: 'Yes. Principals and academic coordinators see lesson progress alongside assessment results for each class, and assessment work is counted in each teacher’s performance score.' },
  { q: 'Can students see the reason marks were cut?', a: 'Yes. For every question the student sees the marks given and a short reason, such as a method slip, a missing step or an incomplete answer, so they know exactly what to improve.' },
  { q: 'What are remedial suggestions?', a: 'After each assessment, EduBridge suggests remedials for the topics where a student lost marks, such as a practice set, revision of worked examples or a re-attempt of similar questions in the next practice test.' },
  { q: 'Can parents track their child’s assessment results?', a: 'Yes. Once results are published, parents see the score, topic-wise performance, question-wise reasons and remedials in the EduBridge parent app and web login.' },
  { q: 'Can students take tests on a mobile phone?', a: 'Yes. Students can attempt online tests on the EduBridge student app or in a web browser, within the time window and attempt limit set by the teacher.' },
  { q: 'Can students practise before the real test?', a: 'Yes. Teachers can create practice tests, quizzes and worksheets as well as graded tests, so students can practise the same topics before an assessment.' },
  { q: 'Which question types are supported?', a: 'MCQ, true/false, fill in the blank, short answer and long answer questions can be combined in a single paper, with marks and difficulty set for each type.' },
  { q: 'Is it suitable for CBSE and state board schools?', a: 'Yes. Papers are built from the syllabus topics your school sets up in EduBridge, so the same workflow works for CBSE, state board and other curricula.' },
  { q: 'Does the AI replace the teacher’s judgement?', a: 'No. AI drafts papers and suggests marks, but the teacher edits the paper, reviews the evaluation and approves results before students see them.' },
];

const roleBenefits = [
  { icon: GraduationCap, who: 'Students', points: ['Attempt tests on the app or web', 'See question-wise marks with reasons', 'Know their weak topics', 'Get remedials to practise'] },
  { icon: HeartHandshake, who: 'Parents', points: ['See results after teacher approval', 'Understand topic-wise progress', 'Know what their child should revise', 'Follow every test on the parent app'] },
  { icon: Users, who: 'Teachers', points: ['Make a balanced paper in minutes', 'Evaluate handwritten sheets faster', 'See which topics to re-teach', 'Get credit in performance score'] },
  { icon: Landmark, who: 'Principal & coordinator', points: ['Lesson progress for every class', 'Assessment results side by side', 'Spot classes that need support', 'Track evaluation on time'] },
];

const related = [
  ['/ai-question-paper-generator-school', 'AI question paper generator'],
  ['/ai-worksheet-generator-school', 'AI worksheet generator'],
  ['/lms', 'AI-powered LMS'],
  ['/exam-result-analysis-software', 'Exam result analysis'],
  ['/teacher-performance-appraisal-software', 'Teacher performance appraisal'],
  ['/school-timetable-software', 'Timetable & lesson-plan link'],
];

export default function SmartAssessmentPage() {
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
      name: 'EduBridge Smart Assessment',
      applicationCategory: 'EducationalApplication',
      applicationSubCategory: 'Assessment and AI answer evaluation software',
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
        { '@type': 'ListItem', position: 2, name: 'Smart Assessment', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to run a smart student assessment with EduBridge',
      description: 'Create, assign, evaluate and analyse a school assessment with AI assistance and teacher approval.',
      step: journey.map((j, i) => ({ '@type': 'HowToStep', position: i + 1, name: j.title, text: j.text })),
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
        keywords={['student assessment software', 'online assessment platform for schools', 'smart assessment software', 'AI answer sheet evaluation', 'AI question paper generator', 'online test software for schools', 'handwritten answer evaluation', 'school assessment software India', 'topic-wise analysis']}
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
                  <Link href="/" className="hover:text-indigo-600">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">Smart Assessment</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-indigo-700"><Sparkles size={14} /> Smart Assessment</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.5rem]">
                  Smart student assessment, from AI-made paper to <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">topic-wise insight</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  EduBridge Smart Assessment creates papers with AI from your syllabus and blueprint, runs them online or on paper, reads handwritten answers from a mobile scan and shows every student, class and leader exactly where learning stands.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#insights" className="hx-btn-light">See the insights <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><PaperBuilder /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-14 md:py-20" aria-labelledby="journey-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">The complete cycle</span>
                <h2 id="journey-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Seven steps, one connected workflow</h2>
              </Reveal>
              <ol className={`${s.journey} mt-9`}>
                {journey.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal as="li" key={t} delay={i * 0.05}>
                    <span><Icon size={18} /></span>
                    <h3>{t}</h3>
                    <p>{text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="blueprint-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">AI paper builder</span>
                <h2 id="blueprint-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">A balanced paper in minutes, built your way</h2>
                <p className="mt-5 leading-7 text-slate-600">Tell EduBridge what to test and how. The AI does the drafting; the teacher keeps full control.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {blueprintPoints.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-indigo-50/50 to-white py-16 md:py-24" aria-labelledby="modes-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Online or offline</span>
                <h2 id="modes-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Test online, or on paper. Evaluate both digitally.</h2>
                <p className="mt-5 leading-7 text-slate-600">Online answers are checked as soon as they are submitted. Handwritten sheets are scanned with the mobile app and read by the system, with marks and reasons for each question.</p>
              </Reveal>
              <TakeModes />
            </div>
          </section>

          <section id="insights" className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24" aria-labelledby="insights-title">
            <div className="hx-aurora hx-aurora-soft opacity-30" aria-hidden="true"><i /><i /><i /></div>
            <div className="relative mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto mb-10 max-w-3xl text-center">
                <span className="text-xs font-black uppercase tracking-[.18em] text-indigo-300">Insights on desktop and mobile</span>
                <h2 id="insights-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Every student, every class, every topic — clearly.</h2>
                <p className="mt-5 leading-7 text-slate-300">Students see why they lost marks and what to practise. Teachers see which topics to re-teach. Principals and coordinators see lesson progress and results side by side.</p>
              </Reveal>
              <InsightsShowcase />
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who it helps</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Student assessment that helps everyone in the school</h2>
                <p className="mt-5 leading-7 text-slate-600">One assessment gives each person what they need: a clear report for the student, peace of mind for parents, focus for teachers and an overview for leaders.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roleBenefits.map(({ icon: Icon, who, points }, i) => (
                  <Reveal key={who} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">For {who.toLowerCase().startsWith('principal') ? 'the principal & coordinator' : who.toLowerCase()}</h3>
                    <ul className="mt-3 space-y-2">
                      {points.map((p) => <li key={p} className="flex items-start gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-indigo-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="video-title">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr]">
              <Reveal className="aspect-video overflow-hidden rounded-3xl shadow-2xl">
                <LiteYouTube id="jX8am6fMDHk" title="AI-assisted assessment and answer evaluation in EduBridge" className="h-full w-full" />
              </Reveal>
              <Reveal>
                <span className="brand-kicker">Product walkthrough</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Watch Smart Assessment in action</h2>
                <p className="mt-5 leading-7 text-slate-600">See a test created, handwritten answer sheets scanned, AI-assisted evaluation reviewed and detailed student results published.</p>
                <a href="https://youtu.be/jX8am6fMDHk" className="mt-6 inline-flex items-center gap-2 font-bold text-orange-700 underline underline-offset-4">Watch on YouTube <ArrowRight size={16} /></a>
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge Smart Assessment</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: t, text }, i) => (
                  <Reveal key={t} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span>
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
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Student assessment software: FAQs</h2>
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
