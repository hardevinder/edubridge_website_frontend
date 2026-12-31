import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BedDouble, BookOpen, Briefcase, Building2, CalendarCheck, CheckCircle2, ClipboardCheck, Download,
  FileText, GraduationCap, Landmark, Layers3, LayoutDashboard, MessageCircle, MonitorSmartphone, Phone, ShieldCheck,
  Sparkles, UserPlus, UsersRound, Wallet, Network, Info,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import RequestDemoForm from '../components/RequestDemoForm';
import BrochureBook from '../components/brochure/BrochureBook';
import BrochureViewer from '../components/brochure/BrochureViewer';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import ModuleDirectory from '../components/brochure/ModuleDirectory';
import { trackBrochure, trackBrochureOnce, openBrochureDemo } from '../components/brochure/brochureAnalytics';
import { collegeErpBrochure as b, SITE_URL } from '../data/brochures';
import { moduleHref } from '../data/moduleLinks.mjs';
import { youtubeChannel } from '../data/social';

const path = b.landingPath;
const url = `${SITE_URL}${path}`;
const title = 'College ERP Software Brochure PDF | EduBridge ERP';
const description =
  'Download the free EduBridge College ERP brochure and explore admissions, fees, attendance, examinations, hostel management and campus administration.';

// Every capability below is taken from the College ERP brochure (page numbers noted) or the
// existing College ERP pages. Sample figures in the brochure are fictional and are not repeated.
const chapters = [
  {
    id: 'admissions', page: 5, icon: UserPlus,
    kicker: 'Admissions CRM & enquiry management',
    heading: 'College admissions and enquiry management',
    problem: 'Programme enquiries arrive from the website, phone calls, walk-ins, education fairs and Class XII outreach, and follow-ups slip when they live in notebooks and personal phones.',
    text: 'EduBridge records every enquiry with its programme, lead source, counsellor and next action. Counsellors get follow-up reminders, registrations and entrance assessment are handled in the same flow, and a confirmed admission becomes the student record for semester one without retyping.',
    points: [
      'Programme-wise enquiries with lead source',
      'Counsellor allocation and follow-up reminders',
      'Website, manual and QR enquiry capture',
      'Registrations and entrance assessment',
      'Admission types and session-wise intake',
      'Segmented campaigns for UG and PG',
      'Marketing budgets compared with admissions',
      'Counsellor performance and conversion reports',
    ],
    note: 'FieldPro (Class XII outreach), WhatsApp admission marketing and the AI website chatbot are separate EduBridge products offered alongside the CRM. Chatbot leads sit in the chatbot dashboard; automatic CRM sync is in development.',
    links: [['Admissions CRM', '/admission-crm'], ['FieldPro outreach app', '/fieldpro'], ['WhatsApp admission marketing', '/whatsapp-admission-marketing']],
  },
  {
    id: 'academics', page: 7, icon: Network,
    kicker: 'Programme, department & semester management',
    heading: 'Programmes, departments and semesters, set up the way your university works',
    problem: 'Colleges run several departments and programmes, each with its own batches, semesters, papers and credits. When that structure lives in spreadsheets, timetables, attendance and results drift apart.',
    text: 'EduBridge models the college as Department › Programme › Batch › Semester › Paper. Timetables, lecture attendance, the LMS and examinations then follow the same structure, and every HOD gets a workspace for their department.',
    points: [
      'Departments, programmes and batches',
      'Semesters, papers and credits',
      'Theory, practical and project papers',
      'Faculty mapped to paper, batch and section',
      'HOD workspace for each department',
      'Lecture timetable and faculty workload',
      'Syllabus planning and completion tracking',
      'Lesson plans and digital academic diary',
      'Academic calendar, holidays and teaching days',
    ],
    links: [['College ERP overview', '/college-erp'], ['College timetable software', '/college-timetable-software']],
  },
  {
    id: 'fees', page: 9, icon: Wallet,
    kicker: 'College fee management & financial reporting',
    heading: 'Semester-wise fees, dues and collection reports in one ledger',
    problem: 'Accounts teams track fee heads, semester instalments, concessions and outstanding dues across programmes, while management wants to know what has been collected and what is still due.',
    text: 'Counter receipts, online payments and dues sit in one connected ledger. Fee structures can be set per programme and semester, adjusted for individual students, and reported by programme, fee head and payment mode.',
    points: [
      'Fee categories and fee headings',
      'Programme- and semester-wise fee structures',
      'Student-level structures, overrides and concessions',
      'Counter collection with digital receipts',
      'Online payments in the student app (HDFC SmartGateway and PayU workflows)',
      'Outstanding, overdue and due-to-date views',
      'Reminders via app, email, SMS and WhatsApp',
      'Fine and late-fee rules; opening balances with lock controls',
      'Student fee ledger and history',
      'Daily and date-range collection reports, PDF and Excel exports',
    ],
    links: [['Fee management module', '/school-fee-management-software'], ['Fee reports & analytics', '/modules/fee-reports']],
  },
  {
    id: 'attendance-exams', page: 8, page2: 10, icon: ClipboardCheck,
    kicker: 'Attendance & examination management',
    heading: 'Lecture-wise attendance, credit-based exams and SGPA/CGPA results',
    problem: 'College attendance needs lecture-level context, and semester results depend on internal, external and practical marks, credits, grade scales and backlogs.',
    text: 'Faculty mark each lecture once, by subject and paper, from the app or the web; student records, HOD views and the student app update together. In examinations, internal, external and practical marks are entered once and EduBridge grades each paper, calculates SGPA and CGPA from credits and opens or clears backlogs automatically.',
    points: [
      'Lecture-wise attendance by subject and paper',
      'Attendance by paper, semester and section for students, mentors and HODs',
      'Exam-hall attendance by invigilators; Zoom class attendance',
      'Credit-based semester exams with theory, practical and internal components',
      'Marks entry, Excel import and locking',
      'Automatic SGPA and CGPA; grade scales and pass marks set to your university’s rules',
      'Backlog and reappear register',
      'Date sheets, seating plans and invigilation; answer-script tracking and rechecks',
      'Bulk semester marksheet PDFs',
    ],
    note: 'Biometric devices, RFID cards and direct data exchange with university portals are not described in the brochure; please raise any such requirement during your demo.',
    links: [['College lecture attendance software', '/college-lecture-attendance-software'], ['College examination management software', '/college-examination-management-software']],
  },
  {
    id: 'hostel', page: 14, icon: BedDouble,
    kicker: 'Hostel & residential students',
    heading: 'Hostel fees, gate passes and resident services on the same student record',
    problem: 'Residential colleges need to know who stays on campus, what hostel charges are due and who has left campus on a gate pass.',
    text: 'Resident students stay connected to the same ERP record as day scholars. Hostel charges are set as fee headings in programme or student fee structures, so receipts, dues and reminders follow automatically.',
    points: [
      'Hostel charges in the fee ledger, with receipts, dues and reminders',
      'Gate passes approved in the system and checked at the gate',
      'Visitor entries approved by the host',
      'Hostel stores and assets: furniture, linen and supplies tracked by location',
      'Circulars and push notifications for resident students',
    ],
    note: 'Block, room and bed allocation and mess management vary by campus and are not described in the brochure. We walk you through hostel administration for your institution during the personalised demo.',
    links: [['Gate pass module', '/modules/gate-pass'], ['Inventory management', '/school-college-inventory-management-software']],
  },
  {
    id: 'faculty', page: 13, icon: Briefcase,
    kicker: 'Faculty & department administration',
    heading: 'Faculty records, attendance, leave and payroll from one employee record',
    problem: 'HR and department heads coordinate teaching and non-teaching staff, attendance, leave, responsibilities and salaries, often in separate registers.',
    text: 'Attendance, leave, holidays and salary structures share one employee record, so payroll is calculated, reviewed and published without spreadsheets. A faculty member can also be an HOD or exam coordinator, with every screen and action permission-aware.',
    points: [
      'Teaching and non-teaching staff profiles, departments and designations',
      'Geo-fenced app punch in and out, with a campus radius set per campus',
      'HR marking and date-range corrections',
      'Leave approvals and balances',
      'Salary structures with allowances; PF, ESI, professional tax and TDS',
      'Payslips for every employee',
      'HOD and department responsibilities, duties and tasks',
      'Faculty KPI and appraisal',
    ],
    links: [['HR & payroll', '/school-hr-payroll-software'], ['Department & HOD management', '/school-task-management-software']],
  },
  {
    id: 'mobile', page: 16, page2: 12, icon: MonitorSmartphone,
    kicker: 'Mobile applications & communication',
    heading: 'Branded apps and secure communication for students and faculty',
    problem: 'Students and faculty juggle personal phone numbers and scattered messaging groups to share notes, notices and fee reminders.',
    text: 'Role-based web workspaces plus iOS and Android apps that carry your college’s name, logo and colours. Students see their timetable, attendance, assignments, results, fees and placement drives in one app, and communication runs without sharing personal phone numbers.',
    points: [
      'Institution-branded iOS and Android apps',
      'Student app: timetable, attendance, assignments, results, fees and placement drives',
      'Faculty workspace for lectures, attendance, lesson plans and marks',
      'Secure chat with read receipts',
      'Role-aware circulars and push notifications',
      'Internal messaging between staff; department notices and public pages',
      'WhatsApp Business integration; email and SMS reminders',
    ],
    links: [['Mobile apps', '/branded-mobile-apps-for-schools-colleges'], ['Secure chat', '/secure-school-chat-app']],
  },
  {
    id: 'ai', page: 17, icon: Sparkles,
    kicker: 'AI & automation',
    heading: 'AI that drafts and summarises, with people approving the outcome',
    problem: 'Leadership wants quick answers from institutional data, and faculty spend hours on question setting, evaluation and data entry.',
    text: 'AI in EduBridge is connected to your college’s own academic and administrative data. It drafts, reads and summarises; faculty and authorised staff review and approve every important outcome. Rule-based automation handles the rest without AI.',
    points: [
      'Ask EduBridge AI: management asks in plain language and gets answers from live institutional data',
      'Photograph handwritten registers or marks lists; AI reads them into the ERP for confirmation',
      'AI lesson plans and syllabus import',
      'AI-drafted questions for online tests, CBT and assessments, reviewed by faculty',
      'AI-assisted evaluation of scanned answer sheets, with faculty approval',
      'Faculty KPI insights, attendance-dip alerts and leadership summaries',
      'Rule-based automation: SGPA, CGPA and backlog register, reminders, audit trails',
    ],
    note: 'In development and not offered as available today: automatic sync of chatbot leads into the Admissions CRM, an AI assistant inside secure chat and direct advertising-platform integrations.',
    links: [['AI-powered LMS', '/lms'], ['AI website chatbot', '/ai-chatbot']],
  },
];

// "Designed for" list on page 2 of the brochure.
const institutions = [
  ['Engineering colleges', 'Departments, B.Tech. programmes, credit-based semesters, practical papers, lab inventory, SGPA/CGPA, backlogs and the training & placement cell.'],
  ['Nursing colleges', 'Programmes such as B.Sc. Nursing, GNM, Post Basic B.Sc. and M.Sc. Nursing, clinical training fee heads, lecture-wise attendance and resident students.'],
  ['Pharmacy colleges', 'D.Pharm. and other programmes with theory and practical papers, laboratory stock and semester results.'],
  ['Polytechnic institutes', 'Diploma programmes by semester, practical components, workshop and lab inventory, and transport for day scholars.'],
  ['Degree & arts and science colleges', 'B.Com., BCA, B.Sc. and other programmes across departments, with semester fees and results.'],
  ['Management institutes', 'BBA and MBA intake through the admissions CRM, case-study assignments in the LMS and placement drives.'],
  ['Education colleges', 'Programmes and semesters with internal assessment, lesson plans and syllabus tracking.'],
  ['Professional institutes', 'Configurable programmes, fee heads, grade scales and pass rules.'],
  ['Multi-campus groups', 'Several colleges or campuses on one platform with central visibility.'],
];

const people = [
  [Landmark, 'Chairpersons & directors', 'Students, attendance, collections, dues, admissions and results in one command center, across one campus or several.'],
  [LayoutDashboard, 'Principals', 'A unified action inbox for approvals, attendance-dip alerts, internal marks awaiting lock and results ready to publish.'],
  [Building2, 'Registrars & administrative officers', 'Admissions, registrations, certificates, gate passes and official documents handled in guided workflows.'],
  [Network, 'HODs', 'A department workspace: faculty mapping, lecture timetable and workload, syllabus progress and lesson-plan reviews.'],
  [UserPlus, 'Admission counsellors', 'Programme-wise enquiries with follow-up reminders and conversion reports.'],
  [Wallet, 'Accounts departments', 'Semester-wise fee structures, counter and online collection, dues and date-range reports in PDF and Excel.'],
  [BookOpen, 'Faculty members', 'Lecture attendance, lesson plans, assignments, online tests and marks entry from the web or the faculty app.'],
  [GraduationCap, 'Students', 'Timetable, attendance, assignments, results, fees and placement drives in an app with your college’s name.'],
];

const reasons = [
  [Layers3, `${b.moduleCount} modules for colleges`, `${b.moduleCount} modules in ${b.functionalAreas} functional areas, from programme enquiry to semester results.`],
  [Network, 'Configured to your university', 'Programmes, semesters, credits, grade scales and pass marks set to your rules.'],
  [ShieldCheck, 'Role-based permissions', 'Every user sees only what their roles and permissions allow.'],
  [UsersRound, 'Connected departments', 'Admissions, HODs, the exam cell, accounts and placement share one platform and one record.'],
  [LayoutDashboard, 'Management visibility', 'Dashboards and reports for directors, principals and trustees.'],
  [GraduationCap, 'Training & placement cell', 'Placement drives tracked from registration to shortlisted, selected and joined.'],
  [Building2, 'Scalable for groups', 'Several colleges or campuses with central oversight.'],
  [MonitorSmartphone, 'Web and branded apps', 'Web workspaces and institution-branded apps for students, faculty and staff.'],
];

const journey = [
  ['Requirement understanding', 'We study your programmes, departments and priorities.'],
  ['Configuration', 'Structure, fee heads, grade scales and roles set up for you.'],
  ['Data migration', 'Assistance moving student, faculty and fee data.'],
  ['Staff training', 'Role-wise training for leadership, offices and faculty.'],
  ['Go live', 'Launch with departments, faculty and students connected.'],
  ['Ongoing support', 'Technical support after go-live.'],
];

const videos = [
  { id: 'fL4VYH0pvrA', title: 'EduBridge Admissions CRM product demo: AI advisor, counsellors, marketing analytics and QR registration', heading: 'Admissions CRM walkthrough', text: 'Enquiry capture, counsellor follow-ups, marketing analytics and QR registration: the admissions workflow described on page 5 of the brochure.' },
  { id: 'jX8am6fMDHk', title: 'AI-assisted assessment and answer evaluation in EduBridge', heading: 'AI-assisted assessment and evaluation', text: 'AI-drafted questions and evaluation of scanned answer sheets that faculty review and approve, as described on pages 11 and 17.' },
];

const faqs = [
  { q: 'What is included in the College ERP brochure?',
    a: `The ${b.pages.length}-page brochure covers the management dashboard, admissions CRM, student information, programme and department structure, lecture attendance, college fee management, examinations with SGPA and CGPA, the LMS, communication, faculty HR and payroll, hostel and residential students, transport, library and inventory, mobile apps, AI and automation. Page 18 lists ${b.moduleCount} modules in ${b.functionalAreas} functional areas, and the last pages cover the implementation journey and how to book a demo.` },
  { q: 'How can I download the College ERP brochure PDF?',
    a: `Select “Download Free PDF” on this page or the PDF button in the brochure viewer. The PDF (${b.pdfSizeLabel}) downloads straight away, and you can also open it in a new browser tab to read or print.` },
  { q: 'Is the College ERP brochure free?',
    a: 'Yes. The brochure is free, and you do not need to fill in a form or share your phone number or email to read or download it.' },
  { q: 'Can I view the College ERP brochure on mobile?',
    a: 'Yes. On phones the viewer shows one page at a time; swipe to turn pages and zoom in to read dashboard details. The PDF also opens in any mobile PDF reader.' },
  { q: 'What is the difference between School ERP and College ERP?',
    a: 'Both run on the same EduBridge platform. School ERP is organised around classes, sections, periods, report cards and parent communication. College ERP is organised around departments, programmes, batches, semesters and papers with credits, and adds lecture-wise attendance, credit-based examinations with SGPA and CGPA, a backlog and reappear register, HOD workspaces and a training and placement cell.' },
  { q: 'Does EduBridge ERP support semester-wise fees?',
    a: 'Yes. Fee structures can be set per programme and semester, with student-level overrides, concessions, fine and late-fee rules, counter and online collection, reminders, and outstanding and collection reports by programme, fee head and payment mode.' },
  { q: 'Can EduBridge ERP manage multiple departments and programmes?',
    a: 'Yes. The college is set up as Department › Programme › Batch › Semester › Paper, each department has an HOD workspace, and faculty are mapped to papers, batches and sections. Groups with several colleges or campuses can be managed with central visibility.' },
  { q: 'Does EduBridge ERP support hostel management?',
    a: 'EduBridge connects resident students to the same ERP record: hostel charges as fee headings with receipts, dues and reminders, approved gate passes, visitor approvals, hostel stores and assets, and notices for residents. Room and bed allocation and mess management vary by campus and are reviewed for your institution during the demo.' },
  { q: 'Can nursing colleges use EduBridge ERP?',
    a: 'Yes. Nursing colleges are one of the institution types the brochure is designed for, and its sample screens use an illustrative nursing college with programmes such as B.Sc. Nursing, GNM, Post Basic B.Sc. and M.Sc. Nursing, clinical training fee heads and lecture-wise attendance.' },
  { q: 'Is EduBridge ERP suitable for engineering colleges?',
    a: 'Yes. Engineering colleges are listed in the brochure. Departments, programmes, credit-based semesters, theory and practical papers, lab inventory, SGPA and CGPA results, backlogs and the training and placement cell are all part of the College ERP.' },
  { q: 'Does the system support college admissions and enquiry management?',
    a: 'Yes. The Admissions CRM records programme-wise enquiries with lead source and counsellor, sends follow-up reminders, handles registrations and entrance assessment, and turns a confirmed admission into the student record for semester one.' },
  { q: 'Can I request a personalised College ERP demo?',
    a: `Yes. Book a demo with the form on this page, or call or WhatsApp ${b.phone}. The demo is tailored to your programmes and priorities.` },
  { q: 'Can the platform be configured according to institutional requirements?',
    a: 'Yes. Programmes, semesters, credits, fee heads, grade scales, pass marks, roles and permissions are configured to your university’s rules and your policies during setup. You can start with the modules you need and add more as the institution grows.' },
  { q: 'Can I share the brochure with my management team?',
    a: 'Yes. Use the share, copy link or WhatsApp buttons in the viewer, or forward the PDF. Links can open a specific page, for example the fee management page, so colleagues land exactly where you want them to look.' },
  { q: 'How can my college get started with EduBridge ERP?',
    a: 'Start with a live demo. After that the team studies your programmes and departments, configures the structure, fee heads, grade scales and roles, helps migrate student, faculty and fee data, trains each role and goes live, with technical support afterwards.' },
];

const related = [
  ['College ERP Software', '/college-erp'],
  ['IQAC Management Software', '/iqac-management-software'],
  ['NAAC Record Keeping Software', '/naac-record-keeping-software'],
  ['College Hostel Management', '/college-hostel-management-software'],
  ['College Placement Management', '/college-placement-management-software'],
  ['Alumni & Convocation Management', '/college-alumni-management-software'],
  ['College Timetable Software', '/college-timetable-software'],
  ['College Lecture Attendance', '/college-lecture-attendance-software'],
  ['College Examination Management', '/college-examination-management-software'],
  ['Group of Colleges ERP', '/group-of-colleges-management-software'],
  ['Admissions CRM', '/admission-crm'],
  ['AI-Powered LMS', '/lms'],
  ['Transport Management', '/school-college-transport-management-software'],
  ['Inventory Management', '/school-college-inventory-management-software'],
  ['All Modules', '/modules'],
  ['School ERP Brochure', '/school-erp-brochure'],
  ['All Product Brochures', '/brochures'],
];

export async function getStaticProps() {
  const { collegeModuleGroups } = await import('../data/collegeErpModules');
  const { moduleMap } = await import('../data/moduleCatalog');
  const href = (link) => {
    if (link.startsWith('/')) return link;
    if (!moduleMap[link]) throw new Error(`College brochure: unknown module slug "${link}"`);
    return moduleHref(link);
  };
  const moduleGroups = collegeModuleGroups.map((g) => ({
    ...g,
    modules: g.modules.map(([t, link, note]) => ({ title: t, href: href(link), ...(note ? { note } : {}) })),
  }));
  const count = moduleGroups.reduce((n, g) => n + g.modules.length, 0);
  if (count !== b.moduleCount || moduleGroups.length !== b.functionalAreas) throw new Error(`College brochure: directory has ${count} modules in ${moduleGroups.length} areas`);
  return { props: { moduleGroups } };
}

function PageLink({ page, children, className = '' }) {
  return (
    <Link href={`${path}?page=${page}#brochure-viewer`} scroll={false} shallow className={className} onClick={() => document.getElementById('brochure-viewer')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
      {children}
    </Link>
  );
}

function Chapter({ c, index }) {
  const p = b.pages[c.page - 1];
  const flip = index % 2 === 1;
  const Icon = c.icon;
  return (
    <section id={c.id} className={`scroll-mt-24 py-14 md:py-20 ${flip ? 'bg-slate-50/70' : ''}`} aria-labelledby={`${c.id}-title`}>
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
        <div className={flip ? 'lg:order-2' : ''}>
          <span className="brand-kicker inline-flex items-center gap-2"><Icon size={14} aria-hidden="true" /> {c.kicker}</span>
          <h2 id={`${c.id}-title`} className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{c.heading}</h2>
          <p className="mt-5 rounded-2xl border-l-4 border-amber-400 bg-amber-50/60 px-4 py-3 text-sm leading-6 text-slate-700"><b className="text-slate-900">The challenge: </b>{c.problem}</p>
          <p className="mt-5 leading-7 text-slate-600">{c.text}</p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {c.points.map((x) => (
              <li key={x} className="flex gap-2 text-sm font-semibold leading-6 text-slate-700"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-orange-500" aria-hidden="true" /> {x}</li>
            ))}
          </ul>
          {c.note && <p className="mt-6 flex gap-2 text-xs leading-5 text-slate-500"><Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {c.note}</p>}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
            {c.links.map(([label, href]) => (
              <Link key={href} href={href} className="inline-flex items-center gap-1 text-orange-700 hover:underline">{label} <ArrowRight size={14} aria-hidden="true" /></Link>
            ))}
            <PageLink page={c.page} className="text-slate-500 hover:text-slate-900">Brochure p. {c.page}{c.page2 ? ` & ${c.page2}` : ''}</PageLink>
          </div>
        </div>
        <PageLink page={c.page} className={`group mx-auto block w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-2xl ${flip ? 'lg:order-1' : ''}`}>
          <Image src={p.image} alt={`EduBridge College ERP brochure page ${c.page}: ${p.title} (illustrative interface with fictional sample data)`} width={1000} height={1412} sizes="(max-width: 1024px) 90vw, 384px" loading="lazy" className="h-auto w-full" />
          <span className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-xs font-bold text-slate-600">Open page {c.page} in the viewer <ArrowRight size={14} className="text-orange-600 transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </PageLink>
      </div>
    </section>
  );
}

export default function CollegeErpBrochurePage({ moduleGroups }) {
  useEffect(() => {
    trackBrochureOnce('brochure_landing_page_view', { cta_location: 'brochure_landing_page' }, 'brochure_landing_page_view', b);
  }, []);

  const demo = (location) => openBrochureDemo(b, location);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${b.ogImage}`, width: 1200, height: 630 },
      mainEntity: { '@id': `${url}#brochure` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'DigitalDocument',
      '@id': `${url}#brochure`,
      name: b.title,
      headline: 'One Campus. One Platform. Endless Possibilities.',
      description: `${b.pages.length}-page brochure for EduBridge College ERP + LMS covering admissions, programmes and semesters, lecture attendance, fees, examinations, hostel, faculty and campus administration, with a directory of ${b.moduleCount} modules.`,
      url: `${SITE_URL}${b.pdf}`,
      encodingFormat: 'application/pdf',
      numberOfPages: b.pages.length,
      inLanguage: 'en-IN',
      isAccessibleForFree: true,
      thumbnailUrl: `${SITE_URL}${b.cover}`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@id': `${url}#software` },
      hasPart: b.pages.map((pg) => ({ '@type': 'CreativeWork', position: pg.number, name: pg.title, url: `${url}?page=${pg.number}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: 'EduBridge College ERP',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, iOS, Android',
      url: `${SITE_URL}/college-erp`,
      provider: { '@id': `${SITE_URL}/#organization` },
      featureList: chapters.map((c) => c.kicker),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'College ERP', item: `${SITE_URL}/college-erp` },
        { '@type': 'ListItem', position: 3, name: 'College ERP Brochure', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const wrap = 'mx-auto max-w-7xl px-5 md:px-8';

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        image={b.ogImage}
        keywords={[
          'college ERP software brochure',
          'college ERP brochure PDF',
          'college management software brochure',
          'college management system PDF',
          'college ERP modules',
          'college management software features',
          'higher education ERP software',
          'college campus management software',
        ]}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          {/* Hero */}
          <section className="relative overflow-hidden bg-[#0b1736] text-white">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ background: 'radial-gradient(55% 70% at 80% 30%, rgba(37,72,150,.65), transparent 70%), radial-gradient(35% 40% at 10% 90%, rgba(245,158,11,.10), transparent 70%)' }} />
            <div className={`relative grid items-center gap-10 pb-14 pt-10 md:pt-14 lg:grid-cols-[1.1fr_.9fr] lg:pb-20 ${wrap}`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <ol className="flex flex-wrap items-center gap-1.5">
                    <li><Link href="/" className="hover:text-amber-300">Home</Link></li>
                    <li aria-hidden="true">/</li>
                    <li><Link href="/college-erp" className="hover:text-amber-300">College ERP</Link></li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-slate-200">College ERP Brochure</li>
                  </ol>
                </nav>
                <span className="brand-kicker brand-kicker-dark inline-flex items-center gap-2"><FileText size={14} aria-hidden="true" /> Free PDF · {b.pages.length} pages · no sign-up</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl lg:text-[3.4rem]">
                  College ERP Software Brochure – <span className="text-amber-400">Explore Complete Campus Management</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                  A practical guide for chairpersons, directors, principals and management teams evaluating a College ERP. See how EduBridge connects admissions, departments, programmes and semesters, lecture attendance, fees, examinations, hostel, faculty and campus operations on one platform with institution-branded apps. Read it page by page below, share any page with your team, or download the PDF.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#brochure-viewer" className="btn-primary hx-btn-glow" onClick={() => trackBrochureOnce('brochure_viewer_open', { cta_location: 'brochure_page_hero' }, 'brochure_viewer_open', b)}>
                    <BookOpen size={18} aria-hidden="true" /> View Interactive Brochure
                  </a>
                  <BrochureDownloadButton brochure={b} location="brochure_page_hero" className="btn-secondary-dark gap-2">
                    <Download size={18} aria-hidden="true" /> Download Free PDF
                  </BrochureDownloadButton>
                  <button type="button" onClick={() => demo('brochure_page_hero')} className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-amber-300 hover:text-amber-200">
                    <CalendarCheck size={18} aria-hidden="true" /> Book a College ERP Demo
                  </button>
                </div>
                <dl className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                  {[[b.moduleCount, 'Modules for colleges'], [b.functionalAreas, 'Functional areas'], [b.pages.length, 'Brochure pages'], [3, 'Web, iOS & Android']].map(([n, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd><b className="block text-3xl font-black text-white">{n}</b><span className="text-xs font-semibold text-slate-400">{l}</span></dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mx-auto w-full max-w-sm lg:max-w-md">
                <BrochureBook brochure={b} priority badge={`${b.pages.length} Pages`} />
              </div>
            </div>
          </section>

          {/* Viewer */}
          <section id="brochure-viewer" className="scroll-mt-24 bg-slate-100 py-10 md:py-14" aria-labelledby="viewer-title">
            <div className={wrap}>
              <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h2 id="viewer-title" className="text-2xl font-black text-slate-950 md:text-3xl">Read the College ERP brochure online</h2>
                  <p className="mt-2 text-sm text-slate-600">Turn pages with the arrows, your keyboard or a swipe. Zoom in to read dashboard details; every page has its own shareable link.</p>
                </div>
                <a href={b.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:underline">Open the PDF in a new tab <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
              <BrochureViewer brochure={b} />
            </div>
          </section>

          {/* What's inside */}
          <section className="py-16 md:py-24" aria-labelledby="inside-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">What’s inside the College ERP brochure</span>
                <h2 id="inside-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{b.pages.length} pages, from first enquiry to semester results</h2>
                <p className="mt-4 leading-7 text-slate-600">Each chapter explains one part of college administration with an illustrative screen using fictional sample data. Select a chapter to open that page in the viewer.</p>
              </Reveal>
              <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {b.pages.map((pg) => (
                  <li key={pg.number}>
                    <PageLink page={pg.number} className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-orange-300 hover:bg-orange-50/50">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b1736] text-xs font-black text-amber-400">{String(pg.number).padStart(2, '0')}</span>
                      <span className="min-w-0">
                        <b className="block text-sm leading-snug text-slate-950 group-hover:text-orange-700">{pg.section}</b>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">{pg.title}</span>
                      </span>
                    </PageLink>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Module directory */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="directory-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">College ERP features and modules</span>
                <h2 id="directory-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{b.moduleCount} modules for colleges in {b.functionalAreas} functional areas</h2>
                <p className="mt-4 leading-7 text-slate-600">
                  The module directory from page 18 of the brochure: {b.moduleCount - 3} modules from the EduBridge module directory that apply to higher education, plus 3 college capabilities marked ◆. Search for a module or open a group; start with what you need now and expand as your institution grows.
                </p>
              </Reveal>
              <div className="mt-8"><ModuleDirectory groups={moduleGroups} placeholder="Search modules, e.g. semester, hostel, SGPA" /></div>
            </div>
          </section>

          {/* Chapters: admissions → AI */}
          {chapters.map((c, i) => <Chapter key={c.id} c={c} index={i} />)}

          {/* Suitable institutions */}
          <section className="bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="institutions-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker brand-kicker-dark">Suitable institutions</span>
                <h2 id="institutions-title" className="mt-4 text-3xl font-black tracking-tight md:text-4xl">Designed for colleges and higher education institutions</h2>
                <p className="mt-4 leading-7 text-slate-300">The institution types listed in the brochure, and how the College ERP fits each. Programme names are examples; your own programmes, papers and rules are configured during setup.</p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {institutions.map(([t, text]) => (
                  <div key={t} className="rounded-3xl border border-white/10 bg-white/[.04] p-6">
                    <GraduationCap size={22} className="text-amber-400" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* People */}
          <section className="py-16 md:py-24" aria-labelledby="people-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">For every office on campus</span>
                <h2 id="people-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What each team in your college gets</h2>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {people.map(([Icon, who, text]) => (
                  <div key={who} className="rounded-3xl border border-slate-200 p-6">
                    <Icon size={22} className="text-orange-600" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Videos */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="video-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Product demonstrations</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">See the platform in action</h2>
                <p className="mt-4 leading-7 text-slate-600">Short walkthroughs of workflows that colleges use on the same EduBridge platform.</p>
              </Reveal>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {videos.map((v) => (
                  <article key={v.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="aspect-video bg-slate-950"><LiteYouTube id={v.id} title={v.title} className="h-full w-full" /></div>
                    <div className="p-6">
                      <h3 className="text-lg font-black text-slate-950">{v.heading}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{v.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:underline">More product demos on YouTube <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </section>

          {/* Why EduBridge */}
          <section className="py-16 md:py-24" aria-labelledby="why-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Why choose EduBridge ERP</span>
                <h2 id="why-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">A technology partner for your institution’s growth</h2>
                <p className="mt-4 leading-7 text-slate-600">Built in Punjab and serving institutions across India, with one platform from programme enquiry to semester results.</p>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {reasons.map(([Icon, t, text]) => (
                  <div key={t} className="rounded-3xl border border-slate-200 p-6">
                    <Icon size={22} className="text-orange-600" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-16 text-2xl font-black text-slate-950">Your implementation journey</h3>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {journey.map(([t, text], i) => (
                  <li key={t} className="rounded-2xl border border-slate-200 p-5">
                    <span className="text-sm font-black text-orange-600">{String(i + 1).padStart(2, '0')}</span>
                    <b className="mt-2 block text-sm text-slate-950">{t}</b>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* FAQ */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <span className="brand-kicker">FAQ</span>
              <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">College ERP brochure: frequently asked questions</h2>
              <div className="mt-8 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Related */}
          <section className="py-14" aria-labelledby="related-title">
            <div className={wrap}>
              <h2 id="related-title" className="text-xl font-black text-slate-950">Related College ERP solutions</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {related.map(([label, href]) => (
                  <li key={href}><Link href={href} className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-700">{label}</Link></li>
                ))}
              </ul>
            </div>
          </section>

          {/* Demo CTA with the existing enquiry form */}
          <section id="book-demo" className="scroll-mt-24 bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="demo-title">
            <div className={`grid gap-10 lg:grid-cols-[.9fr_1.1fr] ${wrap}`}>
              <div>
                <span className="brand-kicker brand-kicker-dark">Book a free College ERP demo</span>
                <h2 id="demo-title" className="mt-4 text-3xl font-black tracking-tight md:text-4xl">See your own college’s workflows in action</h2>
                <p className="mt-4 leading-7 text-slate-300">A personalised live demonstration for your management team, tailored to your programmes and priorities.</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {['Set up around your departments, programmes and semesters', 'Covers fees, examinations, hostel and the student and faculty apps', 'Ask about data migration, training and go-live'].map((x) => (
                    <li key={x} className="flex gap-2"><CheckCircle2 size={18} className="shrink-0 text-amber-400" aria-hidden="true" /> {x}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={b.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackBrochure('brochure_whatsapp_click', { cta_location: 'brochure_page_demo' }, b)} className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700">
                    <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
                  </a>
                  <a href={b.phoneHref} className="btn-secondary-dark gap-2"><Phone size={18} aria-hidden="true" /> {b.phone}</a>
                </div>
                <p className="mt-6 text-sm text-slate-400">Prefer to read first? <BrochureDownloadButton brochure={b} location="brochure_page_demo" className="font-bold text-amber-300 underline underline-offset-4" showNotice={false}>Download the PDF</BrochureDownloadButton> or <Link href="/contact" className="font-bold text-amber-300 underline underline-offset-4">contact our team</Link>.</p>
              </div>
              <div className="overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl">
                <div className="border-b border-slate-100 px-6 pb-4 pt-6 md:px-8">
                  <h3 className="text-xl font-black text-slate-950">Request a personalised College ERP demonstration</h3>
                  <p className="mt-1 text-sm text-slate-600">Tell us about your college and we will plan the demo around it.</p>
                </div>
                <RequestDemoForm idPrefix="college-brochure-demo" defaultProduct="College ERP" defaultInstitutionGroup="COLLEGE" defaultMessage="I viewed the College ERP brochure and would like a personalised demo." enquirySource="college-erp:brochure_landing_form" />
              </div>
            </div>
          </section>
        </main>
      </MotionConfig>

      <Footer />
    </div>
  );
}
