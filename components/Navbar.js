import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ChevronDown, Menu, X, Sparkles, Smartphone, GraduationCap, Building2, Wallet, ArrowRight, Bot, Workflow, MapPinned, MessageCircle, FileText, ChartColumn } from 'lucide-react';
import DemoModal from './DemoModal';
import SiteSearch from './search/SiteSearch';
import { OPEN_DEMO_EVENT } from '../utils/track';
import { trackBrochure } from './brochure/brochureAnalytics';
import { brochureList } from '../data/brochures';
import SocialLinks from './SocialLinks';

const solutions = [
  { title: 'School ERP', href: '/school-management-software', desc: 'Connected management for K-12 institutions', icon: Building2 },
  { title: 'College Management Software', href: '/college-erp', desc: 'Academic, administrative and campus workflows', icon: GraduationCap },
  { title: 'AI-Powered School Management Software', href: '/ai-school-management-software', desc: 'AI-assisted school workflows connected to the ERP', icon: Sparkles },
  { title: 'AI Result Analyzer', href: '/ai-result-analyzer-for-schools', desc: 'Exam results from Excel. First exam free', icon: ChartColumn },
  { title: 'Accounts & Fee Management', href: '/school-fee-management-software', desc: 'Collections, dues, reports and transport fees', icon: Wallet },
  { title: 'Branded Mobile Apps', href: '/branded-mobile-apps-for-schools-colleges', desc: 'Institution-branded iOS & Android apps', icon: Smartphone },
];

// Admissions products, shown together as a strip under the two columns.
const admissionsSuite = [
  { title: 'Admissions CRM', href: '/admission-crm', desc: 'Enquiries, counsellors, campus visits', icon: Workflow },
  { title: 'WhatsApp Admission Marketing', href: '/whatsapp-admission-marketing', desc: 'Automated replies, brochures, campaigns', icon: MessageCircle, isNew: true },
  { title: 'AI Website Chatbot', href: '/ai-chatbot', desc: '24/7 admission assistant', icon: Bot },
  { title: 'EduBridge FieldPro', href: '/fieldpro', desc: 'Apps for admission field teams', icon: MapPinned },
];

// College products, shown together under the popular capabilities.
const higherEd = [
  ['College ERP', '/college-erp'],
  ['IQAC Management', '/iqac-management-software'],
  ['NAAC Record Keeping', '/naac-record-keeping-software'],
  ['Placements', '/college-placement-management-software'],
  ['Hostel', '/college-hostel-management-software'],
  ['Alumni & Convocation', '/college-alumni-management-software'],
  ['Group of Colleges', '/group-of-colleges-management-software'],
];

const popularModules = [
  ['EduBridge Smart Campus', '/smart-campus'],
  ['Student 360° View', '/student-360-view'],
  ['Teacher 360° View', '/teacher-360-view'],
  ['Teacher Performance & Appraisal', '/teacher-performance-appraisal-software'],
  ['School Timetable', '/school-timetable-software'],
  ['College Timetable', '/college-timetable-software'],
  ['Report Builder & Analytics', '/school-college-report-builder-software'],
  ['Teacher Substitution', '/teacher-substitution-management-software'],
  ['Parent-Teacher Meetings', '/parent-teacher-meeting-management-software'],
  ['AI-Powered LMS', '/lms'],
  ['Online Classes with Zoom', '/online-class-management-software'],
  ['Smart Assessments', '/ai-assessment-evaluation-school'],
  ['QuestionForge AI', '/questionforge'],
  ['Examination Management', '/roles/examination'],
  ['HOD & Department Management', '/roles/hod'],
  ['Exam Management', '/school-examination-management-software'],
  ['Exam Result Analysis', '/exam-result-analysis-software'],
  ['Report Card Software', '/custom-report-card-designer-school'],
  ['HR & Payroll', '/school-hr-payroll-software'],
  ['Transport Management', '/school-college-transport-management-software'],
  ['Live Bus Tracking', '/modules/live-bus-tracking'],
  ['Inventory Management', '/school-college-inventory-management-software'],
  ['Library', '/library'],
  ['Parent App', '/parent-app-for-schools'],
  ['Secure Chat', '/secure-school-chat-app'],
  ['Task & Department Management', '/school-task-management-software'],
  ['Health & Physical Education', '/health-physical-education-software'],
];

export default function Navbar() {
  const { pathname } = useRouter();
  const current = (href) => (pathname === href ? 'page' : undefined);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoOptions, setDemoOptions] = useState({});

  // Lets the sticky mobile CTA and other components open this one demo form.
  useEffect(() => {
    const open = (event) => {
      const { product, institutionGroup, enquirySource, message } = event.detail || {};
      setDemoOptions({ product, institutionGroup, enquirySource, message });
      setDemoOpen(true);
    };
    window.addEventListener(OPEN_DEMO_EVENT, open);
    return () => window.removeEventListener(OPEN_DEMO_EVENT, open);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="EduBridge ERP home">
            <img src="/logo.png?v=3" alt="EduBridge ERP" className="h-11 w-auto" />
          </Link>

          <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex">
            <div className="relative" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
              <button type="button" aria-expanded={productsOpen} aria-controls="platform-menu" onClick={() => setProductsOpen(!productsOpen)} onKeyDown={event => { if (event.key === 'Escape') setProductsOpen(false); }} className={`nav-link flex items-center gap-1.5 ${solutions.some((x) => current(x.href)) ? '!text-orange-600' : ''}`}>Platform <ChevronDown size={16} /></button>
              <div id="platform-menu" onKeyDown={event => { if (event.key === 'Escape') setProductsOpen(false); }} className={`absolute -left-28 top-full w-[min(940px,calc(100vw-2rem))] whitespace-normal pt-5 transition ${productsOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}>
                <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-2">
                  <div className="rounded-2xl bg-slate-950 p-4 text-white">
                    <p className="px-2 text-xs font-bold uppercase tracking-[.18em] text-orange-300">Solutions</p>
                    <div className="mt-2 space-y-1">
                      {solutions.map(({ title, href, desc, icon: Icon }) => (
                        <Link key={href} href={href} aria-current={current(href)} className="group flex gap-3 rounded-xl px-3 py-2 hover:bg-white/10 aria-[current=page]:bg-white/15">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300"><Icon size={18} /></span>
                          <span><b className="block text-sm">{title}</b><small className="mt-0.5 block leading-5 text-slate-400">{desc}</small></span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-2">
                      <p className="flex items-center gap-2 px-1.5 text-xs font-bold uppercase tracking-[.18em] text-amber-300"><FileText size={14} /> Brochures <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] tracking-wide text-amber-200">PDF</span></p>
                      <div className="mt-1.5 grid grid-cols-2 gap-1">
                        {brochureList.map((b) => (
                          <Link key={b.id} href={b.landingPath} onClick={() => { setProductsOpen(false); trackBrochure('brochure_cta_click', { cta_location: 'header_navigation' }, b); }} className="rounded-lg px-2 py-1.5 hover:bg-amber-400/20">
                            <b className="block text-sm">{b.shortTitle}</b><small className="block text-xs text-slate-400">{b.pages.length} pages · free</small>
                          </Link>
                        ))}
                      </div>
                      <Link href="/brochures" onClick={() => setProductsOpen(false)} className="mt-1 flex items-center gap-1 px-2 py-1 text-xs font-bold text-amber-300 hover:text-amber-200">View all brochures <ArrowRight size={13} /></Link>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-[.18em] text-slate-400">Popular capabilities</p>
                      <Link href="/modules" className="flex items-center gap-1 text-xs font-bold text-orange-600">View all <ArrowRight size={13} /></Link>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-0.5">
                      {popularModules.map(([name, href]) => (
                        <Link key={href} href={href} className="group/item flex min-w-0 items-start gap-2.5 rounded-xl px-3 py-1.5 text-sm font-semibold leading-snug text-slate-700 transition hover:bg-orange-50 hover:text-orange-700"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 transition group-hover/item:bg-orange-500" /><span className="min-w-0">{name}</span></Link>
                      ))}
                    </div>
                    <div className="mt-4 rounded-2xl bg-slate-100 p-3">
                      <p className="px-2.5 text-xs font-bold uppercase tracking-[.18em] text-slate-600">Higher education</p>
                      <div className="mt-1 grid grid-cols-3">
                        {higherEd.map(([name, href]) => <Link key={href} href={href} className="rounded-lg px-2.5 py-1.5 text-sm font-bold text-slate-900 transition hover:bg-white hover:text-orange-700">{name}</Link>)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-2 rounded-2xl border border-orange-100 bg-orange-50/70 p-3">
                  <p className="px-2 text-xs font-bold uppercase tracking-[.18em] text-orange-700">Admissions suite</p>
                  <div className="mt-1 grid grid-cols-4 gap-1">
                    {admissionsSuite.map(({ title, href, desc, icon: Icon, isNew }) => (
                      <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-white ${isNew ? 'bg-white ring-1 ring-emerald-200' : ''}`}>
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${isNew ? 'bg-emerald-600' : 'bg-orange-600'}`}><Icon size={18} /></span>
                        <span className="min-w-0"><b className="block text-sm leading-tight text-slate-950">{title}{isNew && <span className="ml-1.5 rounded-full bg-emerald-100 px-1.5 py-0.5 align-middle text-[10px] font-black uppercase tracking-wide text-emerald-800">New</span>}</b><small className="block truncate leading-5 text-slate-600">{desc}</small></span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </div>
            <Link href="/modules" className="nav-link">Modules</Link>
            <Link href="/roles" className="nav-link">Solutions by Role</Link>
            <Link href="/features" className="nav-link">Features</Link>
            <Link href="/case-studies" className="nav-link">Case Studies</Link>
            <Link href="/branded-mobile-apps-for-schools-colleges" className="nav-link">Mobile Apps</Link>
            <Link href="/custom-report-card-designer-school" className="nav-link">Report Cards</Link>
            <Link href="/pricing" className="nav-link">Pricing</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
          </nav>

          <div className="flex items-center gap-2">
            <SiteSearch onOpen={() => { setMobileOpen(false); setProductsOpen(false); }} />
            <button onClick={() => setDemoOpen(true)} className="hidden xl:block rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600">Request Demo</button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-800 xl:hidden" aria-label="Open menu">
            {mobileOpen ? <X /> : <Menu />}
          </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="max-h-[calc(100dvh_-_5rem_-_var(--cta-h,0px))] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-6 pt-4 xl:hidden">
            <div className="mx-auto max-w-7xl space-y-1">
              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Explore EduBridge</p>
              <Link href="/whatsapp-admission-marketing" onClick={() => setMobileOpen(false)} className="mb-2 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-3 font-bold text-emerald-900"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white"><MessageCircle size={18} /></span><span className="min-w-0">WhatsApp Admission Marketing<small className="block font-semibold text-emerald-700">New · automated replies &amp; brochures</small></span></Link>
              <div className="mb-2 rounded-2xl border border-amber-200 bg-amber-50 p-2">
                <p className="flex items-center gap-2 px-2 pb-1 pt-1 text-xs font-bold uppercase tracking-wider text-amber-800"><FileText size={14} /> Free brochures (PDF)</p>
                <div className="grid grid-cols-2 gap-2">
                  {brochureList.map((b) => (
                    <Link key={b.id} href={b.landingPath} onClick={() => { setMobileOpen(false); trackBrochure('brochure_cta_click', { cta_location: 'mobile_navigation' }, b); }} className="rounded-xl bg-white px-3 py-2.5 font-bold text-slate-900 shadow-sm">
                      {b.shortTitle}<small className="block text-xs font-semibold text-slate-500">{b.pages.length} pages · read or download</small>
                    </Link>
                  ))}
                </div>
                <Link href="/brochures" onClick={() => setMobileOpen(false)} className="mt-1 block px-2 py-1.5 text-sm font-bold text-amber-800">View all brochures →</Link>
              </div>
              {[
                ['Home', '/'],
                ['All Modules', '/modules'],
                ['AI Result Analyzer', '/ai-result-analyzer-for-schools'],
                ['School Timetable', '/school-timetable-software'],
                ['College Timetable', '/college-timetable-software'],
                ['Admissions CRM', '/admission-crm'],
                ['AI Website Chatbot', '/ai-chatbot'],
                ['EduBridge FieldPro', '/fieldpro'],
                ['Accounts & Fee Management', '/school-fee-management-software'],
                ['Transport Management', '/school-college-transport-management-software'],
                ['Solutions by Role', '/roles'],
                ['Examination Management', '/roles/examination'],
                ['HOD & Department Management', '/roles/hod'],
                ['School ERP', '/school-management-software'],
                ['College Management Software', '/college-erp'],
                ...higherEd.slice(1),
                ['AI-Powered School Management Software', '/ai-school-management-software'],
                ['QuestionForge AI', '/questionforge'],
                ['Parent App', '/parent-app-for-schools'],
                ['Branded iOS & Android Apps', '/branded-mobile-apps-for-schools-colleges'],
                ['Health & Physical Education', '/health-physical-education-software'],
                ['Report Card Software & Designer', '/custom-report-card-designer-school'],
                ['Features', '/features'],
                ['Case Studies', '/case-studies'],
                ['Pricing', '/pricing'],
                ['Contact', '/contact'],
              ].map(([x, h]) => (
                <Link key={h} href={h} aria-current={current(h)} onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 font-semibold text-slate-800 hover:bg-slate-50 aria-[current=page]:bg-orange-50 aria-[current=page]:text-orange-700">{x}</Link>
              ))}
              <button onClick={() => { setMobileOpen(false); setDemoOpen(true); }} className="mt-3 w-full rounded-xl bg-orange-500 px-5 py-3 font-bold text-white">Request Demo</button>
              <p className="px-3 pt-5 text-xs font-bold uppercase tracking-wider text-slate-500">Follow us</p>
              <SocialLinks variant="light" className="max-w-[19rem] pl-3 pt-2 sm:max-w-none" />
            </div>
          </div>
        )}
      </header>
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} {...demoOptions} />
    </>
  );
}
