import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, BookOpen, BusFront, CalendarCheck, CalendarClock, CheckCircle2, ClipboardCheck, Download, FileText,
  GraduationCap, Landmark, Layers3, LayoutDashboard, Library, MessageCircle, MonitorSmartphone, Phone, Search,
  ShieldCheck, Sparkles, UserPlus, UsersRound, Wallet, Briefcase, BookMarked, Boxes, DoorOpen, Globe, Fingerprint, X,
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
import { trackBrochure, trackBrochureOnce } from '../components/brochure/brochureAnalytics';
import { schoolErpBrochure as b, SITE_URL } from '../data/brochures';
import { openDemo } from '../utils/track';

const path = b.landingPath;
const url = `${SITE_URL}${path}`;
const title = 'School ERP Software Brochure PDF | EduBridge ERP';
const description =
  'Download the free EduBridge School ERP brochure and explore 108 modules for admissions, fees, attendance, exams, academics, transport and school management.';

// Feature areas, written from the brochure pages and the product facts confirmed for this site.
const areas = [
  { icon: UserPlus, title: 'Admissions & enquiry management', page: 5, href: '/school-admission-management-software', link: 'School admission management software',
    text: 'Enquiries from the website, QR events, calls, walk-ins and field visits land in one pipeline. Each enquiry has an owner, a counsellor and a next action, and a confirmed admission becomes the ERP student record without retyping.' },
  { icon: GraduationCap, title: 'Student information management', page: 6, href: '/student-information-system-school', link: 'Student information system',
    text: 'Admission details, guardians, academics, attendance, fees, health, documents and achievements live in one record. Promotion, session transition, transfer and bonafide certificates come from the same data, and each user sees only what their role allows.' },
  { icon: Wallet, title: 'Fee collection & financial reports', page: 9, href: '/school-fee-management-software', link: 'School fee management software',
    text: 'Fee categories, structures and per-student overrides, counter collection and online payments through HDFC SmartGateway and PayU. Outstanding, overdue and due-to-date views, reminders by SMS, email, WhatsApp and app, and reports that export to Excel and PDF.' },
  { icon: CalendarCheck, title: 'Attendance management', page: 8, href: '/school-attendance-management-software', link: 'School attendance management software',
    text: 'A teacher marks the class once and the register, dashboards, Student 360° and the parent app update together. Staff punch in from the mobile app inside the campus radius, and bus pickup/drop and exam attendance are recorded in their own workflows.' },
  { icon: CalendarClock, title: 'Timetable & substitution', page: 7, href: '/school-timetable-software', link: 'School timetable software',
    text: 'Clash-free class and teacher timetables with workload in view. When a teacher is absent, substitution suggestions weigh subject fit, the day’s and week’s load and past cover, and the substitute sees the regular teacher’s lesson plan in the app.' },
  { icon: ClipboardCheck, title: 'Examinations & report cards', page: 10, href: '/school-examination-management-software', link: 'School examination management software',
    text: 'Terms, assessment components and grade schemes; date sheets, seating plans and invigilation duties; marks entry with controlled teacher access and an audit trail; report cards that fill themselves from marks, attendance, co-scholastic grades and remarks.' },
  { icon: BookOpen, title: 'Learning management (LMS)', page: 11, href: '/lms', link: 'AI-powered LMS',
    text: 'Because the LMS is part of the ERP, classes, subjects, timetables and marks are already connected. Online classes with attendance matching, online tests, and AI help with lesson plans, worksheets, question papers and answer-sheet evaluation that teachers approve.' },
  { icon: BookMarked, title: 'Homework, diary & assignments', page: 11, href: '/modules/digital-diary', link: 'Digital diary module',
    text: 'Teachers publish class or student-specific diary entries and assignments with attachments; students submit work and parents see it in the app, while coordinators monitor delivery.' },
  { icon: Briefcase, title: 'HR, staff & payroll', page: 13, href: '/school-hr-payroll-software', link: 'School HR & payroll software',
    text: 'Attendance, leave, holidays and salary structures share one employee record. Geo-fenced app punch-in (no biometric machine needed), PF, ESI, professional tax and TDS, loss-of-pay from attendance, and payroll runs from draft to published to paid with payslips emailed.' },
  { icon: MessageCircle, title: 'Parent communication', page: 12, href: '/school-communication-software', link: 'School communication software',
    text: 'Circulars, push notifications, parent-teacher meetings and secure in-app chat between students and their assigned teachers, without sharing personal phone numbers.' },
  { icon: MonitorSmartphone, title: 'School mobile apps', page: 16, href: '/mobile-app', link: 'School mobile apps',
    text: `${b.roleDashboards} role-based dashboards on the web plus iOS and Android apps that carry your school’s name, logo and colours, for leadership, teachers, parents, students, drivers and office teams.` },
  { icon: BusFront, title: 'Transport & live bus tracking', page: 14, href: '/school-college-transport-management-software', link: 'School transport management software',
    text: 'Connected apps for the transport admin, the driver and families. Live location comes from the driver app during active trips, with pickup and drop attendance, arrival alerts, transport fees in the fee ledger and insurance, registration and fitness documents for every vehicle.' },
  { icon: Library, title: 'Library management', page: 15, href: '/library', link: 'Library management',
    text: 'Book catalogue with copy-level records, issue, return and lost-book handling, availability at a glance and self-service history for students and staff.' },
  { icon: Boxes, title: 'Inventory management', page: 15, href: '/school-college-inventory-management-software', link: 'School inventory management software',
    text: 'Every department, lab, classroom and store keeps its own stock while one super admin sees it all: purchases with vendor and bill, issues, returns and transfers.' },
  { icon: DoorOpen, title: 'Visitor & gate management', page: 15, href: '/visitor-management', link: 'Visitor management',
    text: 'Visitor entries with the host to meet, and gate passes approved in the system and verified at the gate by QR.' },
  { icon: Globe, title: 'School website management', page: 18, href: '/school-website', link: 'School website',
    text: 'A school website connected to the ERP, with department pages published from the ERP by authorised staff.' },
  { icon: LayoutDashboard, title: 'Analytics & management dashboards', page: 4, href: '/roles/principal', link: 'Principal command center',
    text: 'The Institution Command Center shows attendance, collections, admissions, staff and results in one place, with a unified action inbox for approvals and a report builder for management.' },
  { icon: Fingerprint, title: 'Role-based access control', page: 16, href: '/roles', link: 'Solutions by role',
    text: 'One person can hold several roles, each screen and action is permission-aware, and multi-campus groups keep central oversight with campus-level access.' },
  { icon: Sparkles, title: 'AI built into daily work', page: 17, href: '/ai-school-management-software', link: 'AI school management software',
    text: 'Ask about attendance, fees or exams in plain language and get answers from live ERP data; draft lesson plans and papers; photograph handwritten registers and answer sheets for AI to read in. People review and approve every important outcome.' },
];

const stakeholders = [
  { icon: Landmark, who: 'Directors & chairpersons', href: '/roles/management', text: 'One view of admissions, collections, dues and staffing across the school or every campus, without waiting for month-end reports.' },
  { icon: LayoutDashboard, who: 'Principals', href: '/roles/principal', text: 'The command center and action inbox show what needs attention today: attendance dips, pending approvals, syllabus progress and results.' },
  { icon: Wallet, who: 'Accountants', href: '/school-fee-management-software', text: 'Counter and online collection on one ledger, concessions and overrides, reminders, and daily, monthly and date-range reports in Excel and PDF.' },
  { icon: BookOpen, who: 'Teachers', href: '/roles/teacher', text: 'Attendance, diary, lesson plans, marks entry and substitution alerts in the teacher app, with AI help that the teacher stays in control of.' },
  { icon: UsersRound, who: 'Administrators & front office', href: '/roles/front-office', text: 'Enquiries, admissions, certificates, visitors and gate passes handled in guided workflows instead of registers.' },
  { icon: GraduationCap, who: 'Parents & students', href: '/roles/student-parent', text: 'Attendance, homework, fees, the school bus and every circular in one branded app; students can also chat securely with their teachers.' },
];

const screenshots = [
  { page: 4, label: 'Institution Command Center', note: 'Attendance, collections, admissions and staff for the principal' },
  { page: 9, label: 'Fee ledger & collection reports', note: 'Collection trend, payment modes and outstanding summary' },
  { page: 10, label: 'Report card & result analysis', note: 'Auto-filled report card and subject-wise class averages' },
  { page: 14, label: 'Live transport view', note: 'Fleet map, ETA to the stop and pickup attendance' },
];

const reasons = [
  [Layers3, 'Comprehensive', `${b.moduleCount} integrated modules across ${b.functionalAreas} functional areas, from the first enquiry to the final report card.`],
  [ShieldCheck, 'One record, role-based access', 'Every student, staff member and receipt has one record, and every user sees only what their role and permissions allow.'],
  [Sparkles, 'Configured to your policies', 'Fee structures, report card formats, roles and approvals are set up the way your school works.'],
  [CheckCircle2, 'Less administrative work', 'Registers and repeated data entry are replaced by guided workflows; information entered once flows to every report.'],
  [Wallet, 'Financial visibility', 'Collections, dues and expenses are visible to authorised leaders in real time.'],
  [MonitorSmartphone, 'Your own branded apps', 'iOS and Android apps in your school’s name keep parents, teachers and staff connected.'],
];

const journey = [
  ['Requirement discussion', 'We understand your school, its structure and priorities.'],
  ['System configuration', 'Classes, fee structures, roles and formats set up for you.'],
  ['Data migration', 'Assistance moving student, staff and fee data into the ERP.'],
  ['Staff training', 'Role-wise training for leadership, office staff and teachers.'],
  ['Go live', 'Launch with your team, apps and parents connected.'],
  ['Ongoing support', 'Technical support and continuous product improvements.'],
];

const faqs = [
  { q: 'What is included in the EduBridge ERP brochure?',
    a: `The ${b.pages.length}-page brochure covers management dashboards, admissions, student records, timetable and substitution, attendance, fees, examinations and report cards, the LMS, parent communication, HR and payroll, transport, library, inventory and campus operations, mobile apps and AI features. Page 18 lists all ${b.moduleCount} modules in ${b.functionalAreas} functional areas, and the last pages explain the implementation journey and how to book a demo.` },
  { q: 'How can I download the School ERP brochure?',
    a: `Select “Download Free PDF” on this page or the download button in the brochure viewer. The PDF (${b.pdfSizeLabel}) downloads straight away. You can also open it in a new browser tab to read or print.` },
  { q: 'Is the brochure free to download?',
    a: 'Yes. The brochure is free and you do not need to fill in a form or share your phone number or email to download it.' },
  { q: 'How many modules are available in EduBridge ERP?',
    a: `EduBridge ERP has ${b.moduleCount} modules grouped into ${b.functionalAreas} functional areas: platform and leadership, academics and learning, exams and results, student experience, admissions and front office, fees and finance, HR and staff, transport and safety, campus operations, communication, and AI, mobile apps and digital presence. The full list is in the module directory on this page.` },
  { q: 'Can I share the brochure with school management?',
    a: 'Yes. Use the share, copy link or WhatsApp buttons in the viewer, or forward the PDF. Links can open a specific page, for example the fee management page, so colleagues land exactly where you want them to look.' },
  { q: 'Can I view the brochure on my mobile phone?',
    a: 'Yes. On phones the viewer shows one page at a time; swipe to turn pages and use zoom to read dashboard details. The PDF also opens in any mobile PDF reader.' },
  { q: 'Does EduBridge ERP support fee management?',
    a: 'Yes. It covers fee categories and structures, per-student overrides and concessions, counter and online collection (HDFC SmartGateway and PayU), transport fees, reminders by SMS, email, WhatsApp and app, and outstanding and collection reports that export to Excel and PDF. It is fee management, not a full accounting ledger.' },
  { q: 'Does EduBridge ERP provide parent and teacher applications?',
    a: 'Yes. Parents and students, teachers, drivers and other staff roles use iOS and Android apps branded with your school’s name and logo. Parents see attendance, homework, fees, circulars and the live school bus; teachers mark attendance, publish diary entries and receive substitution alerts.' },
  { q: 'Can I request a personalised school ERP demonstration?',
    a: `Yes. Book a demo with the form on this page, or call or WhatsApp ${b.phone}. The demo is tailored to the modules your management team wants to see.` },
  { q: 'Can the ERP be configured according to school requirements?',
    a: 'Yes. Fee structures, report card formats (CBSE-ready or your own design), roles, permissions and approval steps are configured to your policies during setup, and you can start with the modules you need and add more as the school grows.' },
  { q: 'How can my school get started with EduBridge ERP?',
    a: 'Start with a live demo. After that the team discusses your requirements, configures the system, helps migrate student, staff and fee data, trains each role and goes live with your apps and parents connected, with ongoing support afterwards.' },
];

const related = [
  ['School Management Software', '/school-management-software'],
  ['All 108 modules', '/modules'],
  ['Features', '/features'],
  ['Solutions by role', '/roles'],
  ['School Fee Management Software', '/school-fee-management-software'],
  ['School Timetable Software', '/school-timetable-software'],
  ['School Attendance Management', '/school-attendance-management-software'],
  ['School Examination Management', '/school-examination-management-software'],
  ['Report Card Software', '/school-report-card-software'],
  ['Transport Management', '/school-college-transport-management-software'],
  ['AI School Management Software', '/ai-school-management-software'],
  ['Pricing', '/pricing'],
];

export async function getStaticProps() {
  const { modules, moduleCategories } = await import('../data/moduleCatalog');
  const { moduleSeo } = await import('../data/moduleSeo');
  return {
    props: {
      moduleGroups: moduleCategories.map((c) => ({
        id: c.id,
        label: c.label,
        description: c.description,
        modules: modules
          .filter((m) => m.category === c.id)
          .map((m) => ({ slug: m.slug, title: m.title, href: moduleSeo[m.slug]?.canonicalPath || `/modules/${m.slug}` })),
      })),
    },
  };
}

function ModuleDirectory({ groups }) {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const filtered = useMemo(
    () => groups.map((g) => ({ ...g, modules: term ? g.modules.filter((m) => m.title.toLowerCase().includes(term) || g.label.toLowerCase().includes(term)) : g.modules })).filter((g) => g.modules.length),
    [groups, term],
  );
  const count = filtered.reduce((n, g) => n + g.modules.length, 0);
  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="module-search" className="sr-only">Search modules</label>
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input id="module-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search modules, e.g. fee, bus, report card" className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-11 text-sm shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
        {q && <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Clear search"><X size={16} /></button>}
      </div>
      <p className="mt-3 text-sm text-slate-500" aria-live="polite">{term ? `${count} module${count === 1 ? '' : 's'} match “${q.trim()}”` : `${count} modules in ${groups.length} functional areas`}</p>
      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        {filtered.map((g, i) => (
          <details key={g.id} className="group rounded-2xl border border-slate-200 bg-white open:shadow-md" open={Boolean(term) || i < 2}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span>
                <h3 className="text-base font-black text-slate-950">{g.label} <span className="ml-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-black text-orange-700">{g.modules.length}</span></h3>
                <span className="mt-1 block text-sm text-slate-500">{g.description}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" aria-hidden="true" />
            </summary>
            <ul className="grid gap-x-4 gap-y-1 border-t border-slate-100 px-5 pb-5 pt-3 sm:grid-cols-2">
              {g.modules.map((m) => (
                <li key={m.slug}>
                  <Link href={m.href} className="flex items-start gap-2 rounded-lg py-1.5 text-sm font-semibold text-slate-700 hover:text-orange-700">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-orange-500" aria-hidden="true" /> {m.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

function PageLink({ page, children, className = '' }) {
  return (
    <Link href={`${path}?page=${page}#brochure-viewer`} scroll={false} shallow className={className} onClick={() => document.getElementById('brochure-viewer')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
      {children}
    </Link>
  );
}

export default function SchoolErpBrochurePage({ moduleGroups }) {
  useEffect(() => {
    trackBrochureOnce('brochure_landing_page_view');
  }, []);

  const demo = (location) => {
    trackBrochure('brochure_demo_cta_click', { cta_location: location });
    openDemo(location);
  };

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
      headline: 'One School. One Platform. Endless Possibilities.',
      description: `${b.pages.length}-page brochure for EduBridge School ERP covering ${b.moduleCount} integrated modules for school management.`,
      url: `${SITE_URL}${b.pdf}`,
      encodingFormat: 'application/pdf',
      numberOfPages: b.pages.length,
      inLanguage: 'en-IN',
      isAccessibleForFree: true,
      thumbnailUrl: `${SITE_URL}${b.cover}`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@id': `${url}#software` },
      hasPart: b.pages.map((p) => ({ '@type': 'CreativeWork', position: p.number, name: p.title, url: `${url}?page=${p.number}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: 'EduBridge School ERP',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, iOS, Android',
      url: `${SITE_URL}/school-management-software`,
      provider: { '@id': `${SITE_URL}/#organization` },
      featureList: areas.map((a) => a.title),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'School ERP', item: `${SITE_URL}/school-management-software` },
        { '@type': 'ListItem', position: 3, name: 'School ERP Brochure', item: url },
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
          'school ERP software brochure',
          'school ERP brochure PDF',
          'school management software brochure',
          'school management system brochure PDF',
          'school ERP software India',
          'school ERP modules',
          'school ERP features list',
          'education ERP software brochure',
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
                    <li><Link href="/school-management-software" className="hover:text-amber-300">School ERP</Link></li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-slate-200">School ERP Brochure</li>
                  </ol>
                </nav>
                <span className="brand-kicker brand-kicker-dark inline-flex items-center gap-2"><FileText size={14} aria-hidden="true" /> Free PDF · {b.pages.length} pages · no sign-up</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl lg:text-[3.4rem]">
                  School ERP Software Brochure – <span className="text-amber-400">Explore {b.moduleCount} Integrated Modules</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                  See how EduBridge School ERP connects admissions, student records, attendance, timetable, fees, examinations, the LMS, HR and payroll, transport and parent communication on one platform. Read it page by page below, share any page with your management team, or download the PDF.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#brochure-viewer" className="btn-primary hx-btn-glow" onClick={() => trackBrochureOnce('brochure_viewer_open', { cta_location: 'brochure_page_hero' })}>
                    <BookOpen size={18} aria-hidden="true" /> View Brochure
                  </a>
                  <BrochureDownloadButton location="brochure_page_hero" className="btn-secondary-dark gap-2">
                    <Download size={18} aria-hidden="true" /> Download Free PDF
                  </BrochureDownloadButton>
                  <button type="button" onClick={() => demo('brochure_page_hero')} className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-amber-300 hover:text-amber-200">
                    <CalendarCheck size={18} aria-hidden="true" /> Book a Live Demo
                  </button>
                </div>
                <dl className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                  {[[b.moduleCount, 'Integrated modules'], [b.functionalAreas, 'Functional areas'], [b.roleDashboards, 'Role dashboards'], [3, 'Web, iOS & Android']].map(([n, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd><b className="block text-3xl font-black text-white">{n}</b><span className="text-xs font-semibold text-slate-400">{l}</span></dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mx-auto w-full max-w-sm lg:max-w-md">
                <BrochureBook priority badge={`${b.pages.length} Pages`} />
              </div>
            </div>
          </section>

          {/* Viewer */}
          <section id="brochure-viewer" className="scroll-mt-24 bg-slate-100 py-10 md:py-14" aria-labelledby="viewer-title">
            <div className={wrap}>
              <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h2 id="viewer-title" className="text-2xl font-black text-slate-950 md:text-3xl">Read the School ERP brochure online</h2>
                  <p className="mt-2 text-sm text-slate-600">Turn pages with the arrows, your keyboard or a swipe. Zoom in to read dashboard details; every page has its own shareable link.</p>
                </div>
                <a href={b.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:underline">Open the PDF in a new tab <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
              <BrochureViewer />
            </div>
          </section>

          {/* What's inside */}
          <section className="py-16 md:py-24" aria-labelledby="inside-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">What’s inside the brochure</span>
                <h2 id="inside-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{b.pages.length} pages, one chapter per department</h2>
                <p className="mt-4 leading-7 text-slate-600">Each chapter shows the real workflow and an illustrative screen with fictional sample data. Select a chapter to open that page in the viewer.</p>
              </Reveal>
              <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {b.pages.map((p) => (
                  <li key={p.number}>
                    <PageLink page={p.number} className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-orange-300 hover:bg-orange-50/50">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b1736] text-xs font-black text-amber-400">{String(p.number).padStart(2, '0')}</span>
                      <span className="min-w-0">
                        <b className="block text-sm leading-snug text-slate-950 group-hover:text-orange-700">{p.section}</b>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">{p.title}</span>
                      </span>
                    </PageLink>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Feature areas */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="areas-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">School ERP features</span>
                <h2 id="areas-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Explore the School ERP modules</h2>
                <p className="mt-4 leading-7 text-slate-600">A summary of each area in the brochure, for readers who prefer not to open the PDF. Every area links to its detailed page and to the matching brochure page.</p>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {areas.map(({ icon: Icon, title: t, text, href, link, page }) => (
                  <article key={t} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b1736] text-amber-400"><Icon size={21} aria-hidden="true" /></span>
                    <h3 className="mt-5 text-lg font-black text-slate-950">{t}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{text}</p>
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold">
                      <Link href={href} className="inline-flex items-center gap-1 text-orange-700 hover:underline">{link} <ArrowRight size={14} aria-hidden="true" /></Link>
                      <PageLink page={page} className="text-slate-500 hover:text-slate-900">Brochure p. {page}</PageLink>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Module directory */}
          <section className="py-16 md:py-24" aria-labelledby="directory-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Complete module directory</span>
                <h2 id="directory-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">All {b.moduleCount} modules, grouped as in the brochure</h2>
                <p className="mt-4 leading-7 text-slate-600">The same {b.functionalAreas} functional areas as page 18 of the brochure. Search for a module or open a group; start with what you need now and add modules as your school grows.</p>
              </Reveal>
              <div className="mt-8"><ModuleDirectory groups={moduleGroups} /></div>
            </div>
          </section>

          {/* Benefits */}
          <section className="bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="benefits-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker brand-kicker-dark">Benefits for school management</span>
                <h2 id="benefits-title" className="mt-4 text-3xl font-black tracking-tight md:text-4xl">Why schools choose EduBridge ERP</h2>
                <p className="mt-4 leading-7 text-slate-300">Built in Punjab for Indian schools, with one platform from admissions to report cards.</p>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {reasons.map(([Icon, t, text]) => (
                  <div key={t} className="rounded-3xl border border-white/10 bg-white/[.04] p-6">
                    <Icon size={22} className="text-amber-400" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-16 text-2xl font-black">Your implementation journey</h3>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {journey.map(([t, text], i) => (
                  <li key={t} className="rounded-2xl border border-white/10 p-5">
                    <span className="text-sm font-black text-amber-400">{String(i + 1).padStart(2, '0')}</span>
                    <b className="mt-2 block text-sm">{t}</b>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Stakeholders */}
          <section className="py-16 md:py-24" aria-labelledby="roles-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Solutions for every stakeholder</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What each person in your school gets</h2>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {stakeholders.map(({ icon: Icon, who, text, href }) => (
                  <Link key={who} href={href} className="group rounded-3xl border border-slate-200 p-6 transition hover:border-orange-300 hover:shadow-lg">
                    <Icon size={22} className="text-orange-600" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange-700">See the {who.toLowerCase()} view <ArrowRight size={14} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Product screens */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="screens-title">
            <div className={wrap}>
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Product screens & dashboards</span>
                <h2 id="screens-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Dashboard previews from the brochure</h2>
                <p className="mt-4 leading-7 text-slate-600">Illustrative interfaces with fictional sample data, as printed in the brochure. Open any page to zoom in on the details.</p>
              </Reveal>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {screenshots.map((s) => {
                  const p = b.pages[s.page - 1];
                  return (
                    <PageLink key={s.page} page={s.page} className="group block overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:shadow-xl">
                      <Image src={p.image} alt={`EduBridge School ERP ${s.label}: brochure page ${s.page}, illustrative interface with sample data`} width={1000} height={1412} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" loading="lazy" className="h-auto w-full transition group-hover:scale-[1.02]" />
                      <span className="block border-t border-slate-100 p-4">
                        <b className="block text-sm text-slate-950">{s.label}</b>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">{s.note}</span>
                      </span>
                    </PageLink>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Video */}
          <section className="py-16 md:py-24" aria-labelledby="video-title">
            <div className={`grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] ${wrap}`}>
              <Reveal>
                <span className="brand-kicker">Product demonstration</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">See the principal’s command center in action</h2>
                <p className="mt-4 leading-7 text-slate-600">A short walkthrough of the leadership view described on page 4 of the brochure: school-wide signals, classroom monitoring, teacher performance, examinations and student health.</p>
                <a href="https://www.youtube.com/@EduBridgeERP" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:underline">More product demos on YouTube <ArrowRight size={15} aria-hidden="true" /></a>
              </Reveal>
              <div className="aspect-video overflow-hidden rounded-3xl shadow-2xl">
                <LiteYouTube id="c3UYCTGikMM" title="EduBridge Principal Dashboard and School Command Center video demonstration" className="h-full w-full" />
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <span className="brand-kicker">FAQ</span>
              <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">School ERP brochure: frequently asked questions</h2>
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

          {/* Demo CTA with the existing enquiry form */}
          <section id="book-demo" className="scroll-mt-24 bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="demo-title">
            <div className={`grid gap-10 lg:grid-cols-[.9fr_1.1fr] ${wrap}`}>
              <div>
                <span className="brand-kicker brand-kicker-dark">Book a free demo</span>
                <h2 id="demo-title" className="mt-4 text-3xl font-black tracking-tight md:text-4xl">See your own school’s workflows in action</h2>
                <p className="mt-4 leading-7 text-slate-300">A personalised live demonstration for your management team, focused on the modules that matter most to you.</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {['Tailored to your board, classes and fee structure', 'Covers the apps parents, teachers and drivers will use', 'Ask about data migration, training and go-live'].map((x) => (
                    <li key={x} className="flex gap-2"><CheckCircle2 size={18} className="shrink-0 text-amber-400" aria-hidden="true" /> {x}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={b.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackBrochure('brochure_whatsapp_click', { cta_location: 'brochure_page_demo' })} className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700">
                    <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
                  </a>
                  <a href={b.phoneHref} className="btn-secondary-dark gap-2"><Phone size={18} aria-hidden="true" /> {b.phone}</a>
                </div>
                <p className="mt-6 text-sm text-slate-400">Prefer to read first? <BrochureDownloadButton location="brochure_page_demo" className="font-bold text-amber-300 underline underline-offset-4" showNotice={false}>Download the PDF</BrochureDownloadButton> or <Link href="/contact" className="font-bold text-amber-300 underline underline-offset-4">contact our team</Link>.</p>
              </div>
              <div className="overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl">
                <div className="border-b border-slate-100 px-6 pb-4 pt-6 md:px-8">
                  <h3 className="text-xl font-black text-slate-950">Request a personalised demonstration</h3>
                  <p className="mt-1 text-sm text-slate-600">Tell us about your school and we will plan the demo around it.</p>
                </div>
                <RequestDemoForm idPrefix="brochure-demo" defaultProduct="School ERP" defaultMessage="I viewed the School ERP brochure and would like a personalised demo." onSuccess={() => trackBrochure('brochure_demo_enquiry_success', { cta_location: 'brochure_page_form' })} />
              </div>
            </div>
          </section>

          {/* Related */}
          <section className="py-14" aria-labelledby="related-title">
            <div className={wrap}>
              <h2 id="related-title" className="text-xl font-black text-slate-950">Related modules and resources</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {related.map(([label, href]) => (
                  <li key={href}><Link href={href} className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-700">{label}</Link></li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </MotionConfig>

      <Footer />
    </div>
  );
}
