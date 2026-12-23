import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, FileLock2, Lock, MessageSquare, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import LiteYouTube from '../components/LiteYouTube';
import Reveal from '../components/home/Reveal';
import HeroConsole from '../components/invigilation/HeroConsole';
import { FeatureList, Head, SampleTag, StatusTag, Tabs, panelProps } from '../components/invigilation/ui';
import {
  assignmentFactors, channels, comparison, definition, dutyFeatures, enterprise, faqs, incidentFields, institutions,
  notificationTypes, related, roles, seatingFeatures, staffAttendance, statusLabels, studentAttendance,
} from '../data/invigilation';
import { openDemo, track } from '../utils/track';

// Below-the-fold demos: rendered on the server for crawlers, their scripts split out of the main bundle.
const AssignmentLab = dynamic(() => import('../components/invigilation/AssignmentLab'));
const SeatingHall = dynamic(() => import('../components/invigilation/SeatingHall'));
const ControlRoom = dynamic(() => import('../components/invigilation/ControlRoom'));
const TeacherDuty = dynamic(() => import('../components/invigilation/TeacherDuty'));
const NotificationFlow = dynamic(() => import('../components/invigilation/FlowDemos').then((m) => m.NotificationFlow));
const ReplacementFlow = dynamic(() => import('../components/invigilation/FlowDemos').then((m) => m.ReplacementFlow));
const HallAttendance = dynamic(() => import('../components/invigilation/HallAttendance'));
const HandoverBoard = dynamic(() => import('../components/invigilation/HandoverBoard'));
const DutyAnalytics = dynamic(() => import('../components/invigilation/DutyAnalytics'));
const ExamDayWorkflow = dynamic(() => import('../components/invigilation/ExamDayWorkflow'));
const ExamDaySimulator = dynamic(() => import('../components/invigilation/ExamDaySimulator'));

const base = 'https://www.edubridgeerp.in';
const path = '/exam-invigilation-management-software';
const pageUrl = `${base}${path}`;
const title = 'Exam Invigilation Management Software | EduBridge ERP';
const description = "Simplify exam invigilation with EduBridge ERP's rule-based duty allocation, teacher scheduling, seating plans, attendance, notifications and real-time dashboards.";
const ogImage = '/images/og-exam-invigilation.jpg';

const schemas = [
  {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description,
    isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN',
  },
  {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Exam Invigilation Management Software', url: pageUrl,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'Exam invigilation management software', operatingSystem: 'Web, iOS, Android',
    image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' },
    isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` },
    // Only capabilities marked "Available now" on the page.
    featureList: [
      'Hall-wise invigilator duty assignment for each examination shift',
      'Overlapping examination duty detection',
      'Uncovered hall check before publishing',
      'Exam hall, bench and seating plan management with capacity checks',
      'Duty push notifications with accept or decline in the teacher app',
      'Hall-wise student attendance: present, absent and late',
      'Answer-script count, handover and reconciliation',
      'Room-wise seating and hall layout PDFs with invigilator names',
      'Role-based access and audit log',
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Examination Management Software', item: `${base}/school-examination-management-software` },
      { '@type': 'ListItem', position: 3, name: 'Exam Invigilation Management Software', item: pageUrl },
    ],
  },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => {
  track('cta_click', { cta: `invigilation_${where}_demo` });
  openDemo(`exam_invigilation_${where}`, { product: 'Examination Management' });
};
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const textLink = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';

function Institutions() {
  const [key, setKey] = useState(institutions[0].key);
  return (
    <div className="mt-8">
      <Tabs tabs={institutions.map((x) => ({ id: x.key, label: x.label }))} value={key} onChange={setKey} label="Type of institution" idBase="inst" />
      {/* All panels stay in the HTML so every institution type is readable without scripts. */}
      <div {...panelProps('inst', key)} className="mt-4">
        {institutions.map((x) => (
          <div key={x.key} hidden={x.key !== key}>
            <div className="grid gap-8 rounded-3xl bg-orange-50 p-6 md:grid-cols-2 md:p-10">
              <div>
                <h3 className="text-2xl font-black text-slate-950">{x.types.join(', ')}</h3>
                <p className="mt-3 leading-7 text-slate-700">{x.need}</p>
                <p className="mt-4"><Link href={x.link[0]} className={textLink}>{x.link[1]}</Link></p>
              </div>
              <ul className="grid content-start gap-3">{x.fit.map((f) => <li key={f} className="flex items-start gap-3 font-semibold leading-6 text-slate-900"><Check size={18} className="mt-0.5 shrink-0 text-orange-700" /> {f}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExamInvigilationPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        image={ogImage}
        keywords={[
          'exam invigilation management software', 'rule-based exam invigilation software', 'invigilator duty allocation software', 'examination duty management system',
          'exam invigilator scheduling software', 'examination hall management software', 'exam seating arrangement software', 'invigilator attendance management system', 'examination duty roster software',
        ]}
      />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="overflow-hidden bg-[linear-gradient(180deg,#fff7ed,#fff_85%)]">
            <div className={`${wrap} grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[.88fr_1.12fr]`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-sm font-semibold text-slate-600">
                  <Link href="/" className="hover:text-orange-800">Home</Link> <span aria-hidden="true">/</span>{' '}
                  <Link href="/school-examination-management-software" className="hover:text-orange-800">Examination Management</Link> <span aria-hidden="true">/</span>{' '}
                  <span aria-current="page" className="text-slate-900">Invigilation</span>
                </nav>
                <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-5xl lg:text-[3.5rem]">Exam Invigilation Management Software for Schools and Colleges</h1>
                <p className="mt-5 text-xl font-bold leading-8 text-orange-800">Smart, rule-based duty allocation. Seamless examination operations.</p>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">Give every examination hall the right teacher, catch double bookings before they happen, and follow attendance and answer scripts from the first bell to the final handover.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} /> Book a free demo</button>
                  <a href="#ai-assignment" className="hx-btn-light">Explore features</a>
                </div>
              </div>
              <HeroConsole />
            </div>
          </section>

          <section className="border-y border-slate-200 py-14 md:py-20" aria-labelledby="what-title">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[1.2fr_.8fr]`}>
              <Reveal>
                <h2 id="what-title" className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What is exam invigilation management software?</h2>
                {definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{p}</p>)}
              </Reveal>
              <Reveal delay={0.08} className="self-center rounded-3xl bg-slate-50 p-6">
                <h3 className="font-black text-slate-950">How to read this page</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">Every feature carries one of these labels, so you know what you can use today.</p>
                <dl className="mt-4 grid gap-4">{Object.entries(statusLabels).map(([k, v]) => <div key={k}><dt><StatusTag status={k} /></dt><dd className="mt-1 text-sm leading-6 text-slate-700">{v.text}</dd></div>)}</dl>
              </Reveal>
            </div>
          </section>

          <section id="ai-assignment" className="scroll-mt-20 bg-slate-950 py-16 md:py-24" aria-labelledby="ai-title">
            <div className={wrap}>
              <Head id="ai-title" dark sub="Assisted assignment compares every available teacher with every hall, then explains its suggestion. Change a rule below and watch the list reorder.">Smart, rule-based invigilator assignment, with reasons you can check</Head>
              <Reveal delay={0.05} className="mt-10"><AssignmentLab /></Reveal>
              <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <h3 className="text-xl font-black text-white">What the scheduling engine considers</h3>
                  <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {assignmentFactors.map(([t, st, text]) => <li key={t} className="border-t border-white/15 py-4"><p className="font-bold leading-6 text-white">{t}</p><p className="mb-2 mt-1 text-sm leading-6 text-slate-300">{text}</p><StatusTag status={st} /></li>)}
                  </ul>
                </div>
                <div className="self-start rounded-3xl bg-white/[.07] p-6">
                  <h3 className="text-xl font-black text-white">Your team makes the decision</h3>
                  <p className="mt-3 leading-7 text-slate-300">The engine follows written scheduling rules. It does not score teachers, learn hidden preferences or publish anything by itself. The Examination Head can accept a suggestion, pick someone else or ignore it completely.</p>
                  <p className="mt-3 leading-7 text-slate-300">If there are too few eligible teachers, it says which halls are short. You can then ask for a best-possible plan that reports each rule it had to relax.</p>
                  <button type="button" onClick={() => demo('ai')} className="btn-primary mt-6">Explore smart invigilation <ArrowRight size={17} /></button>
                </div>
              </div>
            </div>
          </section>

          <section id="seating" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="seating-title">
            <div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
              <Reveal className="min-w-0 lg:sticky lg:top-28 lg:self-start"><SeatingHall /></Reveal>
              <div>
                <Head id="seating-title" sub="The seating plan decides which classes and papers are in a hall. That is also what decides who should invigilate it.">Examination seating plans that feed the duty list</Head>
                <FeatureList items={seatingFeatures} className="mt-8" />
                <p className="mt-6 leading-7 text-slate-600">For room setup and allocation in detail, see <Link href="/exam-seating-plan-software" className={textLink}>exam seating plan software</Link>.</p>
              </div>
            </div>
          </section>

          <section id="dashboard" className="scroll-mt-20 bg-slate-100 py-16 md:py-24" aria-labelledby="dash-title">
            <div className={wrap}>
              <Head id="dash-title" sub="See which halls are covered, who has not replied and where attendance is still coming in. Filter by day, shift or department, and regroup by hall or teacher.">One dashboard for the Examination Head</Head>
              <Reveal delay={0.05} className="mt-10"><ControlRoom /></Reveal>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <p className="leading-7 text-slate-700"><StatusTag status="live" className="mb-2" /><br />For each shift: halls, students, present, absent, late and pending counts, invigilators by hall, and script collection status.</p>
                <p className="leading-7 text-slate-700"><StatusTag status="planned" className="mb-2" /><br />The combined screen above, which brings today’s and tomorrow’s shifts, departments and replacements into one view.</p>
              </div>
            </div>
          </section>

          <section id="teacher" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="teacher-title">
            <div className={wrap}>
              <Head id="teacher-title" sub="A teacher opens the app, sees the hall and time, and replies. On exam day the same duty opens the student list.">Simple enough to use at the hall door</Head>
              <Reveal delay={0.05} className="mt-10"><TeacherDuty /></Reveal>
              <FeatureList items={dutyFeatures} className="mt-10 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:border-t md:[&>li]:border-slate-200" />
            </div>
          </section>

          <section id="notifications" className="scroll-mt-20 border-t border-slate-200 bg-orange-50/60 py-16 md:py-24" aria-labelledby="notify-title">
            <div className={wrap}>
              <Head id="notify-title" sub="Teachers hear about the duty. Students hear about their hall and seat. Nobody has to photograph a notice board.">Duty notifications that reach the right phone</Head>
              <Reveal delay={0.05} className="mt-10 rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/5 md:p-8"><NotificationFlow /></Reveal>
              <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                <FeatureList items={notificationTypes.map(([n, st, to, text]) => [n, st, `To the ${to.toLowerCase()}. ${text}`])} />
                <div>
                  <h3 className="font-black text-slate-950">Channels for invigilation duties</h3>
                  <ul className="mt-3 grid gap-2.5">{channels.map(([c, st]) => <li key={c} className="flex items-center justify-between gap-3 font-semibold text-slate-800">{c}<StatusTag status={st} /></li>)}</ul>
                  <p className="mt-4 text-sm leading-6 text-slate-600">EduBridge uses SMS, email and WhatsApp for fee reminders. Using them for invigilation duties is a separate, planned integration.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="replacement" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="replace-title">
            <div className={wrap}>
              <Head id="replace-title" sub="Someone always falls ill on exam morning. The quicker you know, the calmer the replacement.">Spot a missing invigilator and replace them</Head>
              <Reveal delay={0.05} className="mt-10"><ReplacementFlow /></Reveal>
              <h3 className="mt-12 text-xl font-black text-slate-950">Invigilator attendance and reserves</h3>
              <FeatureList items={staffAttendance} className="mt-4 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:border-t md:[&>li]:border-slate-200" />
              <p className="mt-6 max-w-3xl leading-7 text-slate-600">Until duty check-in arrives, a hall with no submitted attendance is the clearest early sign that an invigilator has not started.</p>
            </div>
          </section>

          <section id="attendance" className="scroll-mt-20 bg-slate-100 py-16 md:py-24" aria-labelledby="att-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr]`}>
              <div>
                <Head id="att-title" sub="The invigilator works through the hall seat by seat. The total sets how many answer scripts should come back.">Student attendance, marked in the hall</Head>
                <FeatureList items={studentAttendance} className="mt-8" />
                <p className="mt-6 leading-7 text-slate-600">For everyday classes, see <Link href="/school-attendance-management-software" className={textLink}>student attendance management</Link>.</p>
              </div>
              <Reveal delay={0.05} className="min-w-0"><HallAttendance /></Reveal>
            </div>
          </section>

          <section id="incidents" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="incident-title">
            <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
              <Reveal className="order-2 rounded-3xl border border-slate-200 p-6 shadow-xl shadow-slate-900/5 lg:order-1">
                <div className="flex flex-wrap items-center gap-2"><FileLock2 size={19} className="text-slate-700" /><p className="mr-auto font-black text-slate-950">Incident report, restricted</p><SampleTag concept /></div>
                <dl className="mt-4">{incidentFields.map(([k, v]) => <div key={k} className="grid gap-1 border-t border-slate-200 py-3 sm:grid-cols-[10rem_1fr]"><dt className="text-sm font-semibold text-slate-600">{k}</dt><dd className="font-semibold text-slate-950">{v}</dd></div>)}</dl>
                <ol className="mt-3 grid grid-cols-3 gap-2 text-sm font-bold">{['Reported', 'Under review', 'Action recorded'].map((t, i) => <li key={t} className={`border-t-4 pt-2 ${i < 2 ? 'border-orange-600 text-slate-950' : 'border-slate-200 text-slate-600'}`}>{t}</li>)}</ol>
              </Reveal>
              <div className="order-1 lg:order-2">
                <Head id="incident-title" sub="Unfair means and hall incidents need a careful record that few people can open.">Incident and unfair means reporting</Head>
                <div className="mt-6 grid gap-5 leading-7 text-slate-700">
                  <p><StatusTag status="live" className="mb-1.5" /><br />An invigilator can write an internal remark against a student while marking attendance. The student never sees it, and only the assigned invigilator and examination team can open that hall.</p>
                  <p><StatusTag status="planned" className="mb-1.5" /><br />A dedicated register with evidence, the reporting invigilator, department review, action taken and case status, as in this concept.</p>
                </div>
                <p className="mt-6 flex items-start gap-3 rounded-2xl bg-slate-950 p-5 font-semibold leading-7 text-white"><Lock size={18} className="mt-1.5 shrink-0 text-orange-300" /> People decide every case. EduBridge will not use AI to accuse a student or recommend a punishment.</p>
              </div>
            </div>
          </section>

          <section id="scripts" className="scroll-mt-20 border-t border-slate-200 bg-orange-50/60 py-16 md:py-24" aria-labelledby="script-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[1.05fr_.95fr]`}>
              <div>
                <Head id="script-title" sub="An invigilator’s duty ends when the scripts are safely with the examination office. EduBridge records that moment.">Every answer script counted and handed over</Head>
                <ol className="mt-8 grid gap-5">
                  {[['Collect in the hall', 'The expected number comes from hall attendance, so there is nothing to work out.'], ['Verify the count', 'Enter scripts collected, damaged scripts and extra sheets. A missing script shows at once.'], ['Hand over to the examination department', 'The invigilator’s name, time and remarks are saved.'], ['Acknowledge digitally', 'The receiving officer confirms. A mismatch stays open until it is reconciled.'], ['Create bundles', 'Scripts are bundled by class, section and subject, each with its own bundle number.']].map(([t, x], i) => (
                    <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-4"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">{i + 1}</span><div><h3 className="font-black leading-6 text-slate-950">{t}</h3><p className="mt-0.5 leading-7 text-slate-600">{x}</p></div></li>
                  ))}
                </ol>
                <p className="mt-6 leading-7 text-slate-700">Handover, PDF registers and the audit log are available now. Counting issued answer books and scanning QR codes on bundles are planned. Evaluation and rechecking continue in <Link href="/school-answer-script-management-software" className={textLink}>answer script management</Link>.</p>
              </div>
              <Reveal delay={0.05} className="min-w-0 lg:sticky lg:top-28"><HandoverBoard /></Reveal>
            </div>
          </section>

          <section id="analytics" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="analytics-title">
            <div className={wrap}>
              <div className="flex flex-wrap items-end justify-between gap-4"><Head id="analytics-title" sub="Compare duties by teacher and department, and see staffing gaps before the date sheet goes out.">See who is carrying the examination</Head><StatusTag status="planned" /></div>
              <Reveal delay={0.05} className="mt-10"><DutyAnalytics /></Reveal>
              <p className="mt-6 max-w-3xl leading-7 text-slate-600">Earlier duties are already counted in EduBridge and used by assisted assignment. This analytics screen, including late reporting and replacement history, is a concept of where we want to take it.</p>
            </div>
          </section>

          <section id="workflow" className="scroll-mt-20 bg-slate-950 py-16 md:py-24" aria-labelledby="flow-title">
            <div className={wrap}>
              <Head id="flow-title" dark sub="Twelve steps, one record. Each step uses what the step before it saved.">The complete examination day workflow</Head>
              <div className="mt-12"><ExamDayWorkflow /></div>
            </div>
          </section>

          <section id="demo" className="scroll-mt-20 bg-slate-100 py-16 md:py-24" aria-labelledby="sim-title">
            <div className={wrap}>
              <Head id="sim-title" sub="Pick a paper, allocate duties, then follow it through the tabs. What you do in one tab shows up in the others.">Run a sample examination yourself</Head>
              <Reveal delay={0.05} className="mt-10"><ExamDaySimulator /></Reveal>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-2xl text-sm leading-6 text-slate-600">The people and numbers are made up. This demo runs in your browser, is not connected to any school’s ERP and saves nothing.</p>
                <button type="button" onClick={() => demo('walkthrough')} className="btn-primary">Request product walkthrough <ArrowRight size={17} /></button>
              </div>
            </div>
          </section>

          <section id="roles" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="roles-title">
            <div className={wrap}>
              <Head id="roles-title" sub="Access follows responsibility. An invigilator sees one hall, and the examination department sees them all.">Examination roles and what each one can do</Head>
              <div className="mt-10 border-t border-slate-300">
                {roles.map((r) => (
                  <article key={r.key} className="grid gap-4 border-b border-slate-300 py-6 lg:grid-cols-[1.1fr_1fr_1.2fr] lg:gap-10">
                    <div><h3 className="text-lg font-black leading-6 text-slate-950">{r.name}</h3><p className="mb-2 mt-1 text-sm leading-6 text-slate-600">{r.also}</p><StatusTag status={r.status} /></div>
                    <div><h4 className="text-sm font-bold text-slate-600">Can see</h4><p className="mt-1 leading-7 text-slate-800">{r.sees}</p></div>
                    <div><h4 className="text-sm font-bold text-slate-600">{r.status === 'planned' ? 'Planned responsibilities' : 'Can do'}</h4><ul className="mt-1 grid gap-1 leading-7 text-slate-800 sm:grid-cols-2 sm:gap-x-4">{r.does.map((d) => <li key={d}>{d}</li>)}</ul></div>
                  </article>
                ))}
              </div>

              <h2 className="mt-16 text-2xl font-black tracking-tight text-slate-950 md:text-3xl">Built for a full examination session</h2>
              <div className="mt-6 grid gap-10 lg:grid-cols-3">{enterprise.map((g) => <div key={g.group}><h3 className="mb-3 font-black text-slate-950">{g.group}</h3><FeatureList items={g.items} /></div>)}</div>
            </div>
          </section>

          <section id="institutions" className="scroll-mt-20 border-t border-slate-200 py-16 md:py-24" aria-labelledby="inst-title">
            <div className={wrap}>
              <Head id="inst-title" sub="Invigilation looks different in a school hall, a university block and a nursing college. The setup follows how you run examinations.">For school, college and university examinations</Head>
              <Institutions />
              <p className="mt-4 text-sm leading-6 text-slate-600">Board and institution names describe who uses this kind of software. They do not imply accreditation or endorsement by any board or university.</p>
            </div>
          </section>

          <section id="compare" className="scroll-mt-20 bg-slate-950 py-16 text-white md:py-24" aria-labelledby="compare-title">
            <div className={wrap}>
              <Head id="compare-title" dark>Manual duty charts compared with EduBridge</Head>
              <div className="mt-10 hidden grid-cols-[.7fr_1fr_1.1fr] gap-x-8 pb-3 text-sm font-bold md:grid" aria-hidden="true"><span /><span className="text-slate-400">On paper and phone calls</span><span className="text-orange-300">With EduBridge</span></div>
              <dl className="mt-8 md:mt-0">
                {comparison.map(([k, a, b]) => (
                  <div key={k} className="grid gap-2 border-t border-white/15 py-5 md:grid-cols-[.7fr_1fr_1.1fr] md:gap-8">
                    <dt className="font-black">{k}</dt>
                    <dd className="flex items-start gap-2 leading-7 text-slate-400"><X size={17} className="mt-1.5 shrink-0" aria-hidden="true" /><span><span className="sr-only">Manual: </span>{a}</span></dd>
                    <dd className="flex items-start gap-2 font-semibold leading-7 text-white"><Check size={17} className="mt-1.5 shrink-0 text-orange-300" aria-hidden="true" /><span><span className="sr-only">EduBridge: </span>{b}</span></dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="connect-title">
            <div className={`${wrap} grid gap-12 lg:grid-cols-[.9fr_1.1fr]`}>
              <div>
                <Head id="connect-title" sub="Invigilation shares its students, staff and schedules with the rest of the ERP.">Connected to the rest of EduBridge</Head>
                <figure className="mt-8"><LiteYouTube id="JGlX1PpvmOI" title="Exam seating and invigilator allocation" className="aspect-video w-full rounded-3xl" /><figcaption className="mt-3 text-sm leading-6 text-slate-600">Watch: exam seating and invigilator allocation in EduBridge.</figcaption></figure>
              </div>
              <ul className="self-start border-t border-slate-200">
                {related.map(([href, label, text]) => <li key={href} className="border-b border-slate-200"><Link href={href} className="group flex items-center justify-between gap-4 py-3.5"><span><b className="block text-slate-950 group-hover:text-orange-800">{label}</b><span className="text-sm leading-6 text-slate-600">{text}</span></span><ArrowRight size={17} className="shrink-0 text-orange-700 transition group-hover:translate-x-1" aria-hidden="true" /></Link></li>)}
              </ul>
            </div>
          </section>

          <section id="faq" className="scroll-mt-20 bg-slate-50 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head id="faq-title" center>Questions about exam invigilation software</Head>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#c2410c] py-16 text-white md:py-20" aria-labelledby="cta-title">
            <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1.3fr_.7fr]`}>
              <div>
                <h2 id="cta-title" className="text-balance text-3xl font-black tracking-tight md:text-5xl">Plan your next examination with us</h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-orange-50">Bring your date sheet, hall list and duty rules. We will show how they fit in EduBridge, what is ready today and what needs setting up.</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-self-end">
                <button type="button" onClick={() => demo('final')} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold text-white transition hover:bg-slate-800"><CalendarCheck size={18} /> Book a free demo</button>
                <Link href="/contact" onClick={() => track('cta_click', { cta: 'invigilation_final_contact' })} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 transition hover:bg-orange-50"><MessageSquare size={18} /> Talk to our team</Link>
              </div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
