import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, BookOpen, CalendarCheck, Download, MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import CommandCenter from '../components/school-system/CommandCenter';
import SectionNav from '../components/school-system/SectionNav';
import { Heading } from '../components/school-system/ui';
import { collegeDemo } from '../components/higher-ed/FeaturePage';
import { NaacVideoCard } from '../components/higher-ed/NaacVideo';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import { trackBrochure } from '../components/brochure/brochureAnalytics';
import { collegeErpBrochure as brochure } from '../data/brochures';
import { qualitySteps } from '../data/accreditation';
import { aiGroups, approvals, basics, campus, collegeWorkspaces, commandViews, department, examSteps, finance, flows, guide, heroFacts, liveFeed, lms, newFaqs, research, sections, structure, videos, welfare, workspaces } from '../data/collegeSystem';
import s from '../styles/SchoolSystem.module.css';
import h from '../styles/HigherEd.module.css';
import { moduleHref } from '../data/moduleLinks.mjs';
import { socialProfiles } from '../data/social';

// Separate chunks, server-rendered. Do not wrap these in <Suspense> (see pages/school-management-system.jsx).
const AccreditationWorkspace = dynamic(() => import('../components/higher-ed/AccreditationWorkspace'));
const EvidenceFinder = dynamic(() => import('../components/higher-ed/EvidenceFinder'));
const InstitutionMap = dynamic(() => import('../components/higher-ed/InstitutionMap'));
const HostelBoard = dynamic(() => import('../components/higher-ed/HostelBoard'));
const StructureExplorer = dynamic(() => import('../components/college/StructureExplorer'));
const SgpaCalculator = dynamic(() => import('../components/college/SgpaCalculator'));
const PlacementBoard = dynamic(() => import('../components/college/PlacementBoard'));
const ExamLifecycle = dynamic(() => import('../components/school-system/Lifecycles').then((m) => m.ExamLifecycle));
const AiByRole = dynamic(() => import('../components/school-system/AiStudio').then((m) => m.AiByRole));
const Flows = dynamic(() => import('../components/school-system/Flows'));
const Workspaces = dynamic(() => import('../components/school-system/Workspaces'));
const ModuleFinder = dynamic(() => import('../components/school-system/ModuleFinder'));
const Videos = dynamic(() => import('../components/school-system/Videos'));

const base = 'https://www.edubridgeerp.in';
const path = '/college-erp';
const pageUrl = `${base}${path}`;
const ogImage = '/images/higher-ed/og-college-erp.jpg';
const title = 'AI College ERP Software | IQAC & NAAC Records | EduBridge';
const description = 'Manage college academics, IQAC, NAAC records, examinations, placements, fees, hostel and faculty with EduBridge’s AI-powered College ERP and LMS.';

const faqs = [
  { q: 'What is a college ERP?', a: 'A college ERP is one system that runs a college’s admissions, academic structure, attendance, LMS, examinations, results, fees, placements and administration, with every module sharing the same student and faculty records.' },
  { q: 'Does EduBridge support semesters and the credit system?', a: 'Yes. You set up Department → Program → Batch → Semester → Subject/Paper. Each paper carries credits, type (theory, practical, project) and internal, external and practical marks.' },
  { q: 'How does EduBridge calculate SGPA and CGPA?', a: 'Each paper’s total marks are converted to a percentage and a grade point using your grade scale. SGPA is the sum of grade point × credits divided by registered credits. CGPA is the credit-weighted average of SGPAs across semesters.' },
  { q: 'Can we use our university’s grade scale?', a: 'Yes. The grade scale and minimum pass marks are configurable, so results follow your university’s rules.' },
  { q: 'How are backlogs and reappears handled?', a: 'A failed or absent paper automatically opens a backlog in the reappear register. When the student passes on a later attempt, the backlog is cleared.' },
  { q: 'Does EduBridge support lecture-wise attendance?', a: 'Yes. Faculty mark attendance by lecture and subject from the app or web, and students and HODs see it.' },
  { q: 'Does the college ERP include timetable management?', a: 'Yes. Timetables are built for each program, semester and section with lecture, lab and tutorial periods. Faculty clashes are flagged before saving, and each faculty member’s weekly load is shown against minimum and maximum hours.' },
  { q: 'Is there an LMS for colleges?', a: 'Yes. Syllabus tracking, lesson plans, assignments with submissions, online and offline assessments, Zoom-linked online classes, digital diary and academic calendar are included.' },
  { q: 'Does it have a training and placement module?', a: 'Yes. The placement cell plans drives and tracks each student from registered to shortlisted, interviewed, selected and joined.' },
  { q: 'Can faculty be mapped to papers and batches?', a: 'Yes. Faculty are mapped to a subject/paper, program, batch and section, with a primary faculty marked.' },
  { q: 'Is EduBridge AI-powered?', a: 'Yes. AI helps with question generation, lesson plans, assessments and evaluation of scanned answers, and management can ask questions over live college data. Faculty review academic output before it is published.' },
  { q: 'Can colleges collect fees online?', a: 'Yes. Students pay online through HDFC SmartGateway or PayU, receipts are generated automatically and dues are tracked.' },
  { q: 'Does it work for a group of colleges?', a: 'Yes. Several colleges or campuses can run on EduBridge with central management visibility and campus-level control.' },
  { q: 'Do students and faculty get a mobile app?', a: 'Yes. Your college can have its own branded iOS and Android apps for shared features such as timetable, attendance, notices, fees and library. Hostel, placement and SGPA pages open in the web ERP.' },
  { q: 'How much does the college ERP cost?', a: 'Pricing depends on student strength and the number of campuses. Book a demo and we’ll send a quote for your college.' },
  ...newFaqs,
];

const useful = [
  ['/iqac-management-software', 'IQAC management software'],
  ['/naac-record-keeping-software', 'NAAC record keeping software'],
  ['/college-placement-management-software', 'Placement management software'],
  ['/college-hostel-management-software', 'Hostel management software'],
  ['/college-alumni-management-software', 'Alumni and convocation software'],
  ['/college-timetable-software', 'College timetable software'],
  ['/college-lecture-attendance-software', 'College lecture attendance'],
  ['/college-examination-management-software', 'College examination management'],
  ['/group-of-colleges-management-software', 'Group of colleges'],
  ['/admission-crm', 'Admission CRM'],
  ['/ai-assessment-evaluation-school', 'AI assessment and evaluation'],
  ['/school-management-software', 'School management software'],
];

const org = { '@id': `${base}/#organization` };
const iso = (n) => `PT${Math.floor(n / 60)}M${n % 60}S`;
const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91-94178-73297', sameAs: socialProfiles },
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, publisher: org, inLanguage: 'en-IN' },
  {
    '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge College ERP + LMS', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'College Management Software', operatingSystem: 'Web, Android, iOS', image: `${base}${ogImage}`, description, provider: org,
    areaServed: { '@type': 'Country', name: 'India' },
    featureList: ['IQAC activity records', 'NAAC documentation and evidence verification', 'Programs, semesters and credits', 'SGPA, CGPA and backlogs', 'Lecture attendance', 'College LMS', 'AI-assisted lesson plans and assessments', 'Department management', 'Training and placement', 'Internships', 'Hostel management', 'Alumni and convocation', 'Research records', 'Fees and online payment', 'HR and payroll', 'Branded mobile apps'],
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'College ERP', item: pageUrl }] },
  ...videos.map((v) => ({ '@type': 'VideoObject', '@id': `${pageUrl}#video-${v.id}`, name: v.title, description: v.text, thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`], uploadDate: v.date, duration: iso(v.sec), embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, publisher: org })),
  { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => collegeDemo(`college_erp_${where}`);
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pad = 'py-16 md:py-24';

export async function getStaticProps() {
  // Imported here so the full catalog stays out of the browser bundle.
  const { collegeModuleGroups } = await import('../data/collegeErpModules');
  const { moduleMap } = await import('../data/moduleCatalog');
  const href = (link) => (link.startsWith('/') ? link : moduleHref(link));
  const listed = collegeModuleGroups.map((g) => ({
    id: g.id, name: g.label, blurb: g.description, pages: [],
    // A module that lives on this very page gets no link.
    modules: g.modules.map(([t, link]) => {
      if (!link.startsWith('/') && !moduleMap[link]) throw new Error(`College ERP: unknown module slug "${link}"`);
      return { title: t, summary: '', href: href(link) === path ? '' : href(link) };
    }),
  }));
  return { props: {
    total: listed.reduce((n, g) => n + g.modules.length, 0),
    groups: [{ id: 'college-only', name: 'Built for colleges', blurb: 'Workspaces that appear only when the institution is set up as a college.', pages: [], modules: collegeWorkspaces.map(([t, x, u]) => ({ title: t, summary: x, href: u })) }, ...listed],
  } };
}

const Rows = ({ items, dark = false }) => <dl className={`${h.list} ${dark ? h.listDark : ''}`}>{items.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>;
const More = ({ links, className = 'mt-8' }) => <p className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>{links.map(([u, l]) => <Link key={u} href={u} className={s.link}>{l} <ArrowRight size={15} aria-hidden="true" /></Link>)}</p>;

export default function CollegeErpPage({ groups, total }) {
  return (
    <div className={`bg-white text-slate-700 ${s.page}`}>
      <SEOHead
        title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['college ERP', 'college management system', 'AI college ERP software', 'college ERP software India', 'higher education ERP', 'IQAC management software', 'NAAC documentation software', 'SGPA CGPA software', 'college LMS']}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }) }} />

      <Navbar />
      <MotionConfig reducedMotion="user">
      <main>
        <section className={s.hero} aria-labelledby="page-title">
          <div className={`${wrap} pt-8 md:pt-12`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">College ERP</span></nav>
            <div className="grid items-end gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
              <div>
                <h1 id="page-title" className="text-balance text-4xl font-black leading-[1.06] tracking-tight md:text-5xl lg:text-[3.5rem]">AI-Powered College Management System for Higher Education</h1>
                <p className="mt-5 text-xl font-bold text-amber-300">From Admissions to Accreditation. One Intelligent Campus.</p>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">EduBridge ERP brings academic administration, IQAC records, NAAC documentation, examinations, faculty management, placements, finance, hostel operations and AI-powered learning together in one connected digital platform.</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a College ERP Demo</button>
                  <a href="#quality" className="btn-secondary-dark">Explore IQAC and NAAC Management</a>
                  <BrochureDownloadButton brochure={brochure} location="college_erp_hero" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-white underline decoration-amber-400 underline-offset-4"><Download size={17} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton>
                </div>
              </div>
              <dl className={h.factList}>{heroFacts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <div className="mt-12"><CommandCenter name="College command center" views={commandViews} approvals={approvals} feed={liveFeed} /></div>
          </div>
        </section>

        <SectionNav sections={sections} />

        <section id="what-is" className={pad} aria-labelledby="what-title">
          <div className={wrap}>
            <h2 id="what-title" className="sr-only">College management system basics</h2>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              {basics.map((b) => <div key={b.q}><h3 className="text-2xl font-black tracking-tight text-[#0b1736] md:text-3xl">{b.q}</h3>{b.a.map((p) => <p key={p} className="mt-4 text-lg leading-8">{p}</p>)}</div>)}
            </div>
          </div>
        </section>

        <section id="quality" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="quality-title">
          <div className={wrap}>
            <Heading id="quality-title" title="Strengthen Institutional Quality with Digital IQAC Management" sub="Your Internal Quality Assurance Cell (IQAC) needs records from every department. Collect them as the work happens, and annual reporting stops being a search through old folders." className="mb-10" />
            <AccreditationWorkspace start="iqac" />
            <ol className={`${s.flow} mt-14`} style={{ '--n': qualitySteps.length }}>{qualitySteps.map(([t, x], i) => <li key={t} data-on="true"><span>{i + 1}</span><b>{t}</b><p>{x}</p></li>)}</ol>
            <NaacVideoCard place="college_erp" onDemo={() => demo('video')} text="A recorded walkthrough of the quality command centre, accreditation criteria, IQAC meetings, the evidence repository and SSR and AQAR preparation drafts. The two pages below explain each part." className="mt-14" />
          </div>
        </section>

        <section id="naac" className={pad} aria-labelledby="naac-title">
          <div className={wrap}>
            <Heading id="naac-title" title="Build Your NAAC Documentation Throughout the Academic Year" sub="Set up a cycle for the National Assessment and Accreditation Council (NAAC). Give each metric an owner and a date, upload evidence, and let a coordinator verify it. This demonstration shows how records are tagged." className="mb-10" />
            <EvidenceFinder />
            <p className="mt-6 max-w-3xl leading-7">Criteria and metrics can be edited, so you can follow the manual that applies to your cycle. EduBridge supports preparation. It is not endorsed by NAAC and cannot promise an accreditation result.</p>
            <More links={[['/naac-record-keeping-software', 'Explore NAAC record keeping']]} className="mt-5" />
          </div>
        </section>

        <section id="departments-map" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="map-title">
          <div className={wrap}>
            <Heading id="map-title" title="Every Department Contributes to Institutional Quality" sub="Choose a source to see what it holds and how it reaches the quality record." className="mb-10" />
            <InstitutionMap />
          </div>
        </section>

        <section id="academics" className={pad} aria-labelledby="academics-title">
          <div className={wrap}>
            <Heading id="academics-title" title="Set up your programs the way your university runs them" sub="Department, program, batch, semester, paper. You create the programs, so the same structure works for B.Com, BBA, BCA, B.Sc, BA, M.Com, MCA, MBA, nursing, engineering or pharmacy." className="mb-10" />
            <StructureExplorer />
            <div className="mt-14"><Rows items={structure} /></div>
            <More links={[['/college-lecture-attendance-software', 'Lecture attendance'], ['/college-timetable-software', 'College timetable']]} />
          </div>
        </section>

        <section id="examinations" className={`bg-[#0b1736] ${pad}`} aria-labelledby="exam-title">
          <div className={wrap}>
            <Heading dark id="exam-title" title="From exam scheme to transcript" sub="Twelve steps, with a named person responsible for each." className="mb-10" />
            <ExamLifecycle steps={examSteps} />
          </div>
        </section>

        <section id="sgpa" className={`scroll-mt-32 bg-[#f4f6fb] ${pad}`} aria-labelledby="sgpa-title">
          <div className={wrap}>
            <Heading id="sgpa-title" title="Try the SGPA and CGPA calculator" sub="SGPA is the Semester Grade Point Average. CGPA is the Cumulative Grade Point Average. Drop a mark below the pass line and see a backlog open." className="mb-10" />
            <SgpaCalculator />
            <p className="mt-5 leading-7">These are sample grading rules. In your ERP, the grade scale and pass marks follow your university.</p>
          </div>
        </section>

        <section id="departments" className={pad} aria-labelledby="dept-title">
          <div className={wrap}>
            <Heading id="dept-title" title="Empower Every Academic Department" sub="An HOD sees the department’s faculty, papers, events, tasks and stock in one place." className="mb-8" />
            <Rows items={department} />
            <More links={[['/roles/hod', 'The HOD workspace']]} />
            <div className="mt-16 rounded-3xl bg-[#fff8e8] p-6 md:p-10">
              <h3 className="text-2xl font-black text-[#0b1736] md:text-3xl">Research and faculty development</h3>
              <p className="mt-3 max-w-3xl leading-8">Faculty submit their work with supporting files. A coordinator verifies it before it counts.</p>
              <div className="mt-6"><Rows items={research} /></div>
            </div>
          </div>
        </section>

        <section id="placement" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="placement-title">
          <div className={wrap}>
            <Heading id="placement-title" title="Placements tracked from drive to joining" sub="Move a student to the next stage. The companies and students are fictional." className="mb-10" />
            <PlacementBoard />
            <More links={[['/college-placement-management-software', 'Placement and internship management']]} />
          </div>
        </section>

        <section id="hostel" className={pad} aria-labelledby="hostel-title">
          <div className={wrap}>
            <Heading id="hostel-title" title="Know which bed is free tonight" sub="Allocate a free bed or check a student out. The same workspace handles roll call, outings, visitors, complaints and hostel charges." className="mb-10" />
            <HostelBoard />
            <More links={[['/college-hostel-management-software', 'Hostel management']]} />
          </div>
        </section>

        <section id="ai" className={`bg-[#0b1736] ${pad}`} aria-labelledby="ai-title">
          <div className={wrap}>
            <Heading dark id="ai-title" title="Artificial Intelligence for Smarter Higher Education" sub="AI prepares a first draft or finds an answer. Faculty and authorised staff review it before anyone relies on it." className="mb-10" />
            <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
              <AiByRole groups={aiGroups} />
              <div>
                <h3 className="text-xl font-black text-white">What runs on records and rules</h3>
                <p className="mt-3 leading-7 text-slate-300">IQAC and NAAC reports, including the SSR and AQAR preparation drafts, are compiled by the ERP from saved records. They are not AI-generated. Seating plans, clash checks and workload flags follow fixed rules that you set, so we do not call them AI.</p>
                <h3 className="mt-9 text-xl font-black text-white">The LMS around it</h3>
                <ul className="mt-3">{lms.map(([t, x]) => <li key={t} className="border-t border-white/15 py-2.5 leading-6 text-slate-300"><b className="text-white">{t}.</b> {x}</li>)}</ul>
                <Link href="/lms" className="mt-4 inline-flex items-center gap-2 font-bold text-amber-300 underline underline-offset-4">Explore the LMS <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section id="journey" className={pad} aria-labelledby="journey-title">
          <div className={wrap}>
            <Heading id="journey-title" title="One record from first enquiry to alumni" sub="Choose a part of the student’s journey." className="mb-10" />
            <Flows flows={flows} />
            <p className="mt-12 font-bold text-[#0b1736]">Admissions tools for colleges</p>
            <More links={[['/admission-crm', 'Admissions CRM'], ['/whatsapp-admission-marketing', 'WhatsApp marketing'], ['/ai-chatbot', 'Website chatbot'], ['/fieldpro', 'FieldPro for field teams'], ['/ai-entrance-exam-software', 'Entrance assessments'], ['/college-alumni-management-software', 'Alumni and convocation']]} className="mt-3" />
          </div>
        </section>

        <section id="campus" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="campus-title">
          <div className={wrap}>
            <Heading id="campus-title" title="Fees, welfare and the rest of the campus" className="mb-10" />
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div><h3 className="text-2xl font-black text-[#0b1736]">Fees and finance</h3><dl className="mt-4">{finance.map(([t, x]) => <div key={t} className="border-t border-slate-300 py-4"><dt className="font-bold text-[#0b1736]">{t}</dt><dd className="mt-1 leading-7">{x}</dd></div>)}</dl></div>
              <div><h3 className="text-2xl font-black text-[#0b1736]">Student welfare</h3><dl className="mt-4">{welfare.map(([t, x]) => <div key={t} className="border-t border-slate-300 py-4"><dt className="font-bold text-[#0b1736]">{t}</dt><dd className="mt-1 leading-7">{x}</dd></div>)}</dl></div>
            </div>
            <h3 className="mt-14 text-2xl font-black text-[#0b1736]">Also on the same system</h3>
            <More links={campus} className="mt-4" />
          </div>
        </section>

        <section id="roles" className={pad} aria-labelledby="roles-title">
          <div className={wrap}>
            <Heading id="roles-title" title="Every Department. Every Responsibility. Connected." sub="Each person signs in to their own work. Choose a role." className="mb-10" />
            <Workspaces workspaces={workspaces} start="iqac" />
          </div>
        </section>

        <section id="modules" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="modules-title">
          <div className={wrap}>
            <Heading id="modules-title" title="Find a college module" sub={`The ${total} modules in our College ERP directory, plus the workspaces made only for colleges.`} className="mb-10" />
            <ModuleFinder groups={groups} example="backlog or hostel" />
          </div>
        </section>

        <section id="videos" className={`bg-[#071026] ${pad}`} aria-labelledby="videos-title">
          <div className={wrap}>
            <Heading dark id="videos-title" title="Watch EduBridge at work" sub="Recorded product demonstrations. Nothing loads from YouTube until you press play." className="mb-10" />
            <Videos videos={videos} />
          </div>
        </section>

        <section id="guide" className={pad} aria-labelledby="guide-title">
          <div className={wrap}>
            <Heading id="guide-title" title="Short answers for college leaders" className="mb-10" />
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
              {guide.map((g) => <article key={g.q}><h3 className="text-xl font-black leading-snug text-[#0b1736]">{g.q}</h3><p className="mt-3 leading-7">{g.a}</p><Link href={g.link[0]} className={`${s.link} mt-3`}>{g.link[1]} <ArrowRight size={15} aria-hidden="true" /></Link></article>)}
            </div>
          </div>
        </section>

        <section id="brochure" className="border-t border-slate-200 bg-[#fff8e8] py-16" aria-labelledby="brochure-title">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
            <div className={s.fan}>
              {[4, 1, 10].map((n) => { const p = brochure.pages[n - 1]; return <Image key={n} src={p.image} alt={n === 1 ? brochure.coverAlt : `Brochure page ${n}: ${p.title}`} width={1000} height={1412} sizes="230px" loading="lazy" />; })}
            </div>
            <div>
              <Heading id="brochure-title" title="Take the College ERP brochure to your next meeting" sub={`${brochure.pages.length} pages. PDF, ${brochure.pdfSizeLabel}, no sign-up.`} />
              <div className="mt-7 flex flex-wrap gap-3">
                <BrochureDownloadButton brochure={brochure} location="college_erp_brochure"><Download size={18} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton>
                <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: 'college_erp_brochure' }, brochure)} className="hx-btn-light gap-2"><BookOpen size={18} aria-hidden="true" /> Read it online</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={pad} aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <div className="lg:sticky lg:top-40 lg:self-start">
              <Heading id="faq-title" title="College ERP questions" />
              <p className="mt-4 leading-7">Something else? <Link href="/contact" className={s.link}>Ask our team</Link>.</p>
            </div>
            <div className="grid content-start gap-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="home-faq group" open={i === 0}>
                  <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-[#cc4a10] transition group-open:rotate-90" aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <h3 className="mt-8 font-black text-[#0b1736]">Also useful</h3>
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">{useful.map(([u, l]) => <li key={u}><Link href={u} className={s.link}>{l}</Link></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bg-[#0b1736] py-16 text-white md:py-20" aria-labelledby="demo-title">
          <div className={`${wrap} grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <Heading dark id="demo-title" title="See your own college in EduBridge" sub="Tell us your programs, your university and what takes the most time today. We will show you the same work in EduBridge." />
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <button type="button" onClick={() => demo('final')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a College ERP Demo</button>
              <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> Talk to Our Higher Education Specialist</a>
              <a href="tel:+919417873297" className="inline-flex min-h-[44px] items-center gap-2 font-bold text-white underline underline-offset-4"><Phone size={16} aria-hidden="true" /> +91 94178 73297</a>
            </div>
          </div>
        </section>
      </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
