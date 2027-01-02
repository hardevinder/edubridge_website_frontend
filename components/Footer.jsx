import Link from 'next/link';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { trackBrochure } from './brochure/brochureAnalytics';
import SocialLinks from './SocialLinks';

const brochureIds = { '/school-erp-brochure': 'school-erp', '/college-erp-brochure': 'college-erp' };

const groups = [
  {
    title: 'Platform',
    links: [
      ['All Modules', '/modules'],
      ['Accounts & Fee Management', '/school-fee-management-software'],
      ['Solutions by Role', '/roles'],
      ['School Management Software', '/school-management-software'],
      ['School Management System Guide', '/school-management-system'],
      ['College Management Software', '/college-erp'],
      ['AI-Powered School Management Software', '/ai-school-management-software'],
      ['School ERP in Punjab', '/best-school-erp-punjab'],
      ['CBSE ERP + LMS', '/cbse-school-erp-lms'],
      ['AI Result Analyzer', '/ai-result-analyzer-for-schools'],
      ['QuestionForge AI', '/questionforge'],
      ['Branded Mobile Apps', '/branded-mobile-apps-for-schools-colleges'],
      ['School Website Development', '/school-website'],
    ],
  },
  {
    title: 'Popular',
    wide: true,
    links: [
      ['Examination Management', '/roles/examination'],
      ['HOD & Department Management', '/roles/hod'],
      ['Admission CRM for Schools & Colleges', '/admission-crm'],
      ['WhatsApp Marketing for Schools & Colleges', '/whatsapp-admission-marketing'],
      ['AI Chatbot for Schools & Colleges', '/ai-chatbot'],
      ['Admission Field Force Management (FieldPro)', '/fieldpro'],
      ['Fee Management Software', '/school-fee-management-software'],
      ['HR & Payroll Software', '/school-hr-payroll-software'],
      ['Certificates & TC Generation', '/school-certificate-generation-software'],
      ['School Timetable Software', '/school-timetable-software'],
      ['College Timetable Software', '/college-timetable-software'],
      ['Teacher Performance & Appraisal', '/teacher-performance-appraisal-software'],
      ['AI Principal Command Center', '/roles/principal'],
      ['Parent App for Schools', '/parent-app-for-schools'],
      ['Secure School Chat', '/secure-school-chat-app'],
      ['Task & Department Management', '/school-task-management-software'],
      ['Student Health & PE Records', '/health-physical-education-software'],
      ['School Exam Management', '/school-examination-management-software'],
      ['Library', '/library'],
      ['AI-Powered LMS', '/lms'],
      ['Report Builder & Analytics', '/school-college-report-builder-software'],
      ['Online Classes with Zoom', '/online-class-management-software'],
      ['Teacher Substitution', '/teacher-substitution-management-software'],
      ['Parent-Teacher Meetings', '/parent-teacher-meeting-management-software'],
      ['AI Assessment & Evaluation', '/ai-assessment-evaluation-school'],
      ['Exam Seating Plan Software', '/exam-seating-plan-software'],
      ['Report Card Software', '/custom-report-card-designer-school'],
      ['Exam Result Analysis', '/exam-result-analysis-software'],
      ['College & University Exams', '/college-examination-management-software'],
      ['Inventory Management', '/school-college-inventory-management-software'],
      ['Visitor Management', '/visitor-management'],
      ['EduBridge Smart Campus', '/smart-campus'],
    ],
  },
  {
    title: 'Higher Education',
    row: true,
    links: [
      ['College ERP', '/college-erp'],
      ['IQAC Management', '/iqac-management-software'],
      ['NAAC Record Keeping', '/naac-record-keeping-software'],
      ['College Placements', '/college-placement-management-software'],
      ['College Hostel', '/college-hostel-management-software'],
      ['Alumni & Convocation', '/college-alumni-management-software'],
      ['Lecture Attendance', '/college-lecture-attendance-software'],
      ['Group of Colleges', '/group-of-colleges-management-software'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['School ERP Brochure (PDF)', '/school-erp-brochure'],
      ['College ERP Brochure (PDF)', '/college-erp-brochure'],
      ['All Product Brochures', '/brochures'],
      ['Features', '/features'],
      ['Case Studies', '/case-studies'],
      ['Blog', '/blog'],
      ['Locations', '/locations'],
      ['Pricing', '/pricing'],
      ['Contact', '/contact'],
      ['Privacy Policy', '/privacy-policy'],
      ['Terms & Conditions', '/terms-and-conditions'],
      ['Cancellation Policy', '/cancellation-policy'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr]">
          <div>
            <img src="/logo.png?v=3" alt="EduBridge ERP" className="h-11 brightness-0 invert" />
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              AI-powered education ERP for schools, colleges and multi-campus institutions — connecting academics, examinations, finance, HR, transport, campus operations, communication and branded mobile experiences.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <a href="mailto:info@edubridgeerp.in" className="flex items-center gap-3 hover:text-white"><Mail size={17} className="text-orange-400" />info@edubridgeerp.in</a>
              <a href="tel:+919417873297" className="flex items-center gap-3 hover:text-white"><Phone size={17} className="text-orange-400" />+91 94178 73297</a>
              <div className="flex items-start gap-3"><MapPin size={17} className="mt-1 shrink-0 text-orange-400" /><span>NEXT57 Coworking, Plot F88, Industrial Area Phase 7, Sector 73, SAS Nagar, Mohali 160055</span></div>
            </div>
            <p className="mt-8 text-sm font-bold uppercase tracking-[.16em] text-slate-300">Follow us</p>
            <SocialLinks className="mt-4" />
          </div>

          <div className="grid gap-8 sm:grid-cols-4">
            {groups.map((g) => (
              <div key={g.title} className={g.row ? 'sm:order-last sm:col-span-4' : g.wide ? 'sm:col-span-2' : undefined}>
                <h3 className="text-sm font-bold uppercase tracking-[.16em] text-slate-300">{g.title}</h3>
                <ul className={g.row ? 'mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-4' : g.wide ? 'mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2' : 'mt-5 space-y-3'}>
                  {g.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} onClick={brochureIds[href] ? () => trackBrochure('brochure_cta_click', { cta_location: 'footer' }, brochureIds[href]) : undefined} className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">{label}<ArrowUpRight size={12} className="opacity-0 transition group-hover:opacity-100" /></Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EduBridge ERP. All rights reserved.</p>
          <p>AI-powered education management for modern institutions.</p>
        </div>
      </div>
    </footer>
  );
}
