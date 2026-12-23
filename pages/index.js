import Link from 'next/link';
import Image from 'next/image';
import { crmBrochure } from '../data/admissionsCRM';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Boxes,
  BrainCircuit,
  Briefcase,
  CalendarRange,
  DoorOpen,
  HeartPulse,
  Library,
  Navigation,
  Network,
  Settings,
  UserPlus,
  Wallet,
  Building2,
  BusFront,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Landmark,
  Receipt,
  Layers3,
  Smartphone,
  Sparkles,
  ShieldCheck,
  UsersRound,
  Workflow,
  FileDown,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import CountUp from '../components/home/CountUp';
import HomeChatbotSection from '../components/chatbot/HomeChatbotSection';
import HomeFieldProSection from '../components/fieldpro/HomeFieldProSection';
import HomeWhatsAppSection from '../components/whatsapp/HomeWhatsAppSection';
import HomeBrochureSection from '../components/brochure/HomeBrochureSection';
import BrochureChooser from '../components/brochure/BrochureChooser';
import HomeHigherEd, { HeroAudience } from '../components/higher-ed/HomeHigherEd';
import AIWorkflowDemo from '../components/home/AIWorkflowDemo';
import ModuleMarquee from '../components/home/ModuleMarquee';
import TransportAppsShowcase from '../components/home/TransportAppsShowcase';
import CampusWalkthrough from '../components/home/CampusWalkthrough';

const keyModules = [
  {
    icon: Layers3,
    title: 'Leadership & Governance',
    desc: 'Principal dashboards, HOD oversight, approvals, teacher performance and institution-wide visibility for faster, informed decisions.',
    href: '/roles/principal',
    accent: 'dark',
  },
  {
    icon: GraduationCap,
    title: 'Academic Management',
    desc: 'Attendance, timetable, syllabus planning, lesson plans, digital diary, assignments, PTM, assessments and online learning.',
    href: '/roles/teacher',
  },
  {
    icon: ClipboardCheck,
    title: 'Examination Management',
    desc: 'Manage the complete examination lifecycle from schemes and date sheets to seating, invigilation, answer scripts, marks and report cards.',
    href: '/roles/examination',
    accent: 'orange',
  },
  {
    icon: Landmark,
    title: 'Admissions & Finance',
    desc: 'Enquiries, admissions, fee structures, collections, online payments, concessions, dues and management-ready financial reporting.',
    href: '/school-fee-management-software',
  },
  {
    icon: UsersRound,
    title: 'HR & Campus Operations',
    desc: 'Employee records, attendance, leave, payroll, inventory, library, visitors, gate passes and secure document workflows.',
    href: '/roles/hr',
  },
  {
    icon: BusFront,
    title: 'Transport & Student Safety',
    desc: 'Routes, buses, live GPS, driver trips, pickup and drop attendance, transport fees and real-time operational visibility.',
    href: '/school-college-transport-management-software',
  },
];

const roleIcons = {
  management: Briefcase,
  principal: Landmark,
  admin: Settings,
  coordinator: CalendarRange,
  hod: Network,
  examination: ClipboardCheck,
  teacher: BookOpen,
  'student-parent': GraduationCap,
  accounts: Wallet,
  hr: UsersRound,
  transport: BusFront,
  driver: Navigation,
  'front-office': DoorOpen,
  admission: UserPlus,
  inventory: Boxes,
  library: Library,
  'health-staff': HeartPulse,
  security: ShieldCheck,
};

const proofPoints = [
  [Workflow, 'Connected by design', 'One source of truth across academic, administrative and operational teams'],
  [BrainCircuit, 'AI-assisted workflows', 'Practical intelligence for planning, assessment, evaluation and management insight'],
  [ShieldCheck, 'Role-based experiences', 'Focused workspaces for leadership, staff, teachers, students, parents and operations'],
  [Smartphone, 'Your branded apps', 'Institution-branded iOS and Android experiences for your community'],
];

// Module slugs shown in the scrolling marquee (titles come from data/moduleCatalog.js).
const marqueeSlugs = [
  ['ai-assistant', 'institution-command-center', 'student-360', 'timetable', 'teacher-substitution', 'lesson-plans', 'smart-assessments', 'exam-seating', 'invigilation', 'results-report-cards', 'report-card-designer', 'teacher-performance', 'online-classes', 'syllabus-monitoring'],
  ['admission-crm', 'fee-management', 'online-fee-payments', 'payroll', 'live-bus-tracking', 'transport-attendance', 'whatsapp-integration', 'circulars-notifications', 'library', 'inventory', 'visitor-management', 'gate-pass', 'branded-mobile-apps', 'document-vault'],
];

// Answers use only confirmed product facts (see data/roleCatalog.js).
const homeFaqs = [
  {
    q: 'What is EduBridge ERP?',
    a: 'EduBridge is AI-powered school and college management software (ERP + LMS) for Indian institutions. It connects admissions, fees, attendance, timetables, examinations, transport, HR, payroll, library and communication in one system, with web dashboards and institution-branded iOS and Android apps.',
  },
  {
    q: 'Does every role get its own dashboard?',
    a: 'Yes. Management, principal, admin, academic coordinator, department HOD, examination, teacher, student and parent, accounts, HR, transport, driver, front office, admissions, inventory, library, health staff and security teams each get a focused workspace showing only the work and data their role needs.',
  },
  {
    q: 'Are the role dashboards available on mobile?',
    a: 'Yes. The role workspaces are available in the web ERP and in mobile apps carrying your institution name and logo on iOS and Android, so teachers, parents, drivers, accounts and leadership can work from their phones.',
  },
  {
    q: 'How are parents reminded about pending fees?',
    a: 'Fee reminders go out by SMS, email, WhatsApp and app notification. Parents can pay online through connected payment gateways such as HDFC SmartGateway and PayU, and fee reports export to Excel and PDF.',
  },
  {
    q: 'Can parents track the school bus live?',
    a: 'Yes. The driver starts the trip in the driver app, which publishes the bus location during the active trip and records pickup and drop attendance. Parents see the live bus location and the transport team sees every route on one dashboard.',
  },
  {
    q: 'Does EduBridge work for colleges as well as schools?',
    a: 'Yes. Along with K-12 schools, EduBridge supports colleges and multi-campus groups, including semester examinations, credits, SGPA/CGPA results, IQAC and NAAC record keeping, placements, hostels and alumni.',
  },
  {
    q: 'How does AI help teachers and leadership?',
    a: 'AI assists with lesson plans, question papers, worksheets, assessments and evaluation support, and highlights signals such as attendance dips for leadership. Educators review and stay in control of every AI suggestion.',
  },
];

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
// Position-only (no fade) so hero text is visible in the server HTML and paints immediately.
const heroItem = {
  hidden: { y: 18 },
  show: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
// Headline animates position only (no fade) so it paints immediately for LCP.
const heroHeadline = {
  hidden: { y: 24 },
  show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function trackSpotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export async function getStaticProps() {
  const { modules, moduleCategories, moduleMap } = await import('../data/moduleCatalog');
  const { roles, roleCategories } = await import('../data/roleCatalog');
  return {
    props: {
      roleGroups: roleCategories.map((c) => ({
        ...c,
        roles: roles.filter((x) => x.category === c.id).map(({ slug, title, eyebrow }) => ({ slug, title, eyebrow })),
      })),
      stats: { modules: modules.length, categories: moduleCategories.length, roles: roles.length },
      marqueeRows: marqueeSlugs.map((row) =>
        row.filter((slug) => moduleMap[slug]).map((slug) => ({ slug, title: moduleMap[slug].title })),
      ),
    },
  };
}

export default function Home({ stats, marqueeRows, roleGroups }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.edubridgeerp.in/#organization',
    name: 'EduBridge ERP',
    url: 'https://www.edubridgeerp.in/',
    logo: 'https://www.edubridgeerp.in/logo.png',
    email: 'info@edubridgeerp.in',
    telephone: '+91 94178 73297',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73',
      addressLocality: 'SAS Nagar',
      addressRegion: 'Punjab',
      postalCode: '160055',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales and support',
      telephone: '+91 94178 73297',
      email: 'info@edubridgeerp.in',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Punjabi'],
    },
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'EduBridge ERP',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, iOS, Android',
    url: 'https://www.edubridgeerp.in/',
    description: 'AI-powered school and education ERP for schools, colleges and multi-campus institutions with academics, examinations, admissions, finance, HR, transport and institution-branded mobile apps.',
    provider: { '@id': 'https://www.edubridgeerp.in/#organization' },
    featureList: [
      'AI-assisted academic planning and lesson plans',
      'AI-assisted assessment and question generation',
      'AI-assisted evaluation with educator review',
      'Examination and result management',
      'Fees, admissions, HR and payroll',
      'College IQAC and NAAC record keeping, placements, hostel and alumni',
      'Transport and live bus operations',
      'Institution-branded iOS and Android apps',
      'Role-based dashboards for principal, teachers, parents, accounts, examination, transport and HR',
      'Live bus tracking with driver app',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.edubridgeerp.in/#website',
    name: 'EduBridge ERP',
    url: 'https://www.edubridgeerp.in/',
    publisher: { '@id': 'https://www.edubridgeerp.in/#organization' },
    inLanguage: 'en-IN',
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title="AI School & College ERP Software in India | EduBridge ERP"
        exactTitle
        description="AI-powered school and college management software (ERP + LMS) for India: admissions, fees, exams, IQAC and NAAC records, placements, transport and branded apps."
        path="/"
        keywords={[
          'education ERP India',
          'school ERP software',
          'college ERP software',
          'AI powered education ERP',
          'examination management software',
          'school management software India',
          'college management software India',
          'branded school mobile app',
        ]}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <MotionConfig reducedMotion="user">
      <main>
        <section className="hx-hero">
          <div className="hx-aurora" aria-hidden="true"><i /><i /><i /></div>
          <div className="hx-grid-floor" aria-hidden="true" />
          <div className="hx-stars" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-12 pt-16 md:px-8 md:pt-20 lg:min-h-[720px] lg:grid-cols-[.92fr_1.08fr] lg:pt-24">
            <motion.div className="relative z-10 max-w-2xl" variants={heroStagger} initial="hidden" animate="show">
              <motion.div variants={heroItem} className="hx-badge">
                <span><Sparkles size={14} /></span>
                AI-Powered Education ERP
                <i />
                <em>Built for India</em>
              </motion.div>

              <motion.h1 variants={heroHeadline} className="mt-7 text-4xl font-black leading-[1.02] tracking-[-.045em] text-slate-950 sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                School & college management software, <span className="hx-gradient-text">powered by AI.</span>
              </motion.h1>

              <motion.p variants={heroItem} className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                EduBridge is AI-powered school and college ERP software for India. Every role gets its own live dashboard — principal, teachers, students and parents, accounts, examinations, transport, HR and admissions — on the web and in your institution-branded iOS & Android apps.
              </motion.p>

              <motion.div variants={heroItem} className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary hx-btn-glow">
                  Request a Live Demo <ArrowRight size={18} />
                </Link>
                <BrochureChooser location="home_hero" className="hx-btn-light gap-2">
                  <FileDown size={18} aria-hidden="true" /> Download Brochure
                </BrochureChooser>
              </motion.div>
              <motion.p variants={heroItem} className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
                <a href="#campus-walkthrough" className="inline-flex items-center gap-1.5 text-slate-700 underline-offset-4 hover:text-orange-700 hover:underline">
                  Take an interactive tour <ArrowRight size={15} aria-hidden="true" />
                </a>
                <Link href="/brochures" className="inline-flex items-center gap-1.5 text-slate-700 underline-offset-4 hover:text-orange-700 hover:underline">
                  <BookOpen size={15} aria-hidden="true" /> School &amp; College ERP brochures
                </Link>
              </motion.p>

              <motion.div variants={heroItem} className="mt-9 border-t border-slate-200/80 pt-6">
                <p className="mb-3 text-[11px] font-black uppercase tracking-[.18em] text-slate-400">One secure experience for</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                  {['Schools, Colleges & Multi-Campus', 'Web + iOS + Android', 'Secure role-based access'].map((item) => (
                    <span key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={17} className="text-orange-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <HeroAudience />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 pb-10 md:px-8">
            <div className="hx-stats">
              {[
                [stats.modules, '+', 'Connected modules'],
                [stats.categories, '', 'Functional areas'],
                [stats.roles, '', 'Role-based workspaces'],
                [3, '', 'Platforms: Web, iOS & Android'],
              ].map(([value, suffix, label], i) => (
                <Reveal key={label} delay={i * 0.08} className="hx-stat">
                  <b><CountUp value={value} />{suffix}</b>
                  <span>{label}</span>
                </Reveal>
              ))}
            </div>
          </div>

          <ModuleMarquee rows={marqueeRows} />
        </section>

        <section className="relative z-10 border-b border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-px bg-slate-100 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
            {proofPoints.map(([Icon, title, desc], i) => (
              <Reveal key={title} delay={i * 0.08} className="home-proof-card">
                <span className="home-proof-icon"><Icon size={18} /></span>
                <div>
                  <p className="font-black text-slate-950">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <HomeHigherEd />

        <section className="home-roles-section py-16 md:py-24" aria-labelledby="home-roles-title">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="brand-kicker">A dashboard for every role</span>
                <h2 id="home-roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                  {stats.roles} role-based dashboards, on web and mobile.
                </h2>
                <p className="mt-5 max-w-2xl leading-7 text-slate-600">
                  Each person sees the work that matters to them the moment they sign in — from the principal&apos;s command center to the teacher&apos;s timetable, the parent&apos;s bus tracker and the driver&apos;s trip list.
                </p>
              </div>
              <Link href="/roles" className="inline-flex items-center gap-2 font-bold text-orange-600">
                Compare all role dashboards <ArrowRight size={18} />
              </Link>
            </Reveal>

            <div className="mt-9 flex flex-wrap gap-2" aria-hidden="true">
              {roleGroups.map((group) => (
                <span key={group.id} className={`home-role-tag home-role-tag-${group.id}`}>
                  {group.label} · {group.roles.length}
                </span>
              ))}
            </div>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {roleGroups.flatMap((group) => group.roles.map((role) => ({ ...role, group }))).map((role, i) => {
                const Icon = roleIcons[role.slug] || UsersRound;
                return (
                  <Reveal as="li" key={role.slug} delay={(i % 3) * 0.06} className="h-full">
                    <Link href={`/roles/${role.slug}`} className={`home-role-card home-role-${role.group.id} group`}>
                      <span className="home-role-icon"><Icon size={19} /></span>
                      <span className="min-w-0 flex-1">
                        <small className="home-role-cat">{role.group.label}</small>
                        <b>{role.title}</b>
                        <span className="home-role-eyebrow">{role.eyebrow}</span>
                      </span>
                      <span className="home-role-side">
                        <em><Smartphone size={11} /> Web + App</em>
                        <ArrowRight size={16} className="home-role-arrow" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <CampusWalkthrough />

        <section className="home-platform-section py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="brand-kicker">Core platform</span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                  One connected system for your most important operations.
                </h2>
                <p className="mt-5 max-w-2xl leading-7 text-slate-600">
                  Give leadership clear visibility and every team a focused workspace. EduBridge connects data and workflows across departments so your institution can operate with greater speed, control and consistency.
                </p>
              </div>
              <Link href="/modules" className="inline-flex items-center gap-2 font-bold text-orange-600">
                Explore all modules <ArrowRight size={18} />
              </Link>
            </Reveal>

            <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {keyModules.map(({ icon: Icon, title, desc, href, accent }, i) => (
                <Reveal key={title} delay={(i % 3) * 0.08} className="h-full">
                  <Link
                    href={href}
                    onPointerMove={trackSpotlight}
                    className={`home-module-card spot group h-full ${accent === 'dark' ? 'home-module-card-dark' : ''} ${accent === 'orange' ? 'home-module-card-orange' : ''}`}
                  >
                    <span className="home-module-icon"><Icon size={22} /></span>
                    <h3 className="mt-6 text-xl font-black tracking-tight">{title}</h3>
                    <p className="mt-3 text-sm leading-6">{desc}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-black">
                      Learn more <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <HomeBrochureSection />

        <section className="overflow-hidden border-y border-orange-100 bg-orange-50/60 py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.3fr_1fr]">
            <Reveal><span className="brand-kicker">Updated Admissions CRM</span><h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">Connect your entire admissions journey.</h2><p className="mt-5 leading-7 text-slate-600">Manage college and university enquiries, QR registration, counsellor follow-ups and FieldPro outreach. Prepare communication campaigns and compare marketing spend with admission outcomes.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/admission-crm" className="btn-primary">Explore Admissions CRM <ArrowRight size={18}/></Link><a href={crmBrochure} download className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800">Download CRM brochure (PDF)</a></div></Reveal>
            <Reveal delay={0.12} y={40}>
              <Link href="/admission-crm" className="crm-cover block"><Image src="/images/admissions-crm-brochure-cover.png" alt="EduBridge Admissions CRM brochure for colleges and universities; illustrative dashboard with sample data" width={1000} height={667} className="w-full rounded-2xl" sizes="(max-width: 1023px) 100vw, 40vw" /></Link>
            </Reveal>
          </div>
        </section>

        <HomeChatbotSection />

        <HomeFieldProSection />

        <HomeWhatsAppSection />

        <section className="ai-section relative overflow-hidden py-16 md:py-24">
          <div className="hx-aurora hx-aurora-soft" aria-hidden="true"><i /><i /><i /></div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr]">
            <Reveal>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30"><BrainCircuit size={23} /></span>
              <p className="mt-7 text-xs font-black uppercase tracking-[.18em] text-orange-600">AI inside everyday workflows</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">AI that supports educators and decision-makers.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-600">
                Use AI to assist lesson planning, question and assessment creation, evaluation support, academic improvement and management insight — while keeping educators and administrators in control.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/ai-school-management-software" className="inline-flex items-center gap-2 font-black text-orange-600">
                  Explore AI-Powered School Management Software <ArrowRight size={17} />
                </Link>
                <Link href="/modules/ai-assistant" className="text-sm font-bold text-slate-600 transition hover:text-slate-950">
                  View AI module
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.12} y={40}>
              <AIWorkflowDemo />
            </Reveal>
          </div>
        </section>

        <section className="apps-section relative overflow-hidden py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr]">
            <Reveal className="order-2 lg:order-1">
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Smartphone size={23} /></span>
              <p className="relative mt-7 text-xs font-black uppercase tracking-[.18em] text-orange-600">Your institution. Your identity.</p>
              <h2 className="relative mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Institution-branded iOS & Android apps.</h2>
              <p className="relative mt-5 max-w-xl leading-7 text-slate-600">
                Extend your digital campus with mobile experiences carrying your institution name, logo and visual identity, with role-focused workflows for students, parents, teachers and operational teams.
              </p>
              <Link href="/modules/branded-mobile-apps" className="relative mt-7 inline-flex items-center gap-2 font-black text-orange-600">
                Explore branded apps <ArrowRight size={17} />
              </Link>
            </Reveal>

            <Reveal delay={0.1} y={50} className="order-1 flex justify-center lg:order-2">
              <div className="phone" aria-label="Illustration of an institution-branded parent app">
                <div className="phone-notch" />
                <div className="phone-head">
                  <span className="phone-logo">YS</span>
                  <span><b>Your School</b><small>Parent app</small></span>
                </div>
                <div className="phone-feed">
                  {[
                    [CalendarCheck, 'Attendance marked', 'Aarav · Present at 8:02 AM'],
                    [BusFront, 'Bus 7 arriving', 'Pickup point in ~6 min'],
                    [Receipt, 'Fee receipt ready', 'Term 2 · download PDF'],
                    [Bell, 'New circular', 'Annual sports day schedule'],
                  ].map(([Icon, title, meta], i) => (
                    <div key={title} className="phone-card" style={{ '--d': `${i * 0.9}s` }}>
                      <span><Icon size={15} /></span>
                      <p><b>{title}</b><small>{meta}</small></p>
                    </div>
                  ))}
                </div>
                <div className="phone-glow" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </section>

        <TransportAppsShowcase />

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <span className="brand-kicker">Built for education</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Designed for schools and colleges.</h2>
              <p className="mt-5 leading-7 text-slate-600">
                A flexible foundation for institutions that need stronger academic control, efficient administration and a better digital experience for every stakeholder.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Reveal className="h-full">
                <Link href="/school-management-software" onPointerMove={trackSpotlight} className="home-audience-card spot group h-full">
                  <span className="home-audience-icon"><Building2 size={25} /></span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.16em] text-orange-600">K-12 Education</p>
                    <h3 className="mt-2 text-2xl font-black text-slate-950">School Management Software</h3>
                    <p className="mt-3 leading-7 text-slate-600">Connect academics, examinations, fees, transport, parent engagement, student wellbeing and daily school operations in one system.</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600">Explore School Management Software <ArrowRight size={17} /></span>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.1} className="h-full">
                <Link href="/college-erp" onPointerMove={trackSpotlight} className="home-audience-card spot group h-full">
                  <span className="home-audience-icon"><GraduationCap size={25} /></span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.16em] text-orange-600">Higher Education</p>
                    <h3 className="mt-2 text-2xl font-black text-slate-950">College Management Software</h3>
                    <p className="mt-3 leading-7 text-slate-600">Manage programs, credits, results, IQAC and NAAC records, placements, hostels, faculty and finance on a connected digital platform.</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600">Explore College Management Software <ArrowRight size={17} /></span>
                  </div>
                </Link>
              </Reveal>
            </div>
            <p className="mt-6 text-center text-sm font-semibold text-slate-600">
              New to school software? Read how a <Link href="/school-management-system" className="font-bold text-orange-700 hover:underline">school management system</Link> works. Planning timetables? See <Link href="/school-timetable-software" className="font-bold text-orange-700 hover:underline">school timetable software</Link> or <Link href="/college-timetable-software" className="font-bold text-orange-700 hover:underline">college timetable software</Link>.
            </p>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="home-faq-title">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <Reveal className="text-center">
              <span className="brand-kicker">FAQ</span>
              <h2 id="home-faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Questions schools and colleges ask us</h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {homeFaqs.map((item, i) => (
                <details key={item.q} className="home-faq group" open={i === 0}>
                  <summary>
                    <h3>{item.q}</h3>
                    <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
