import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight, BrainCircuit, BusFront, CheckCircle2, ClipboardCheck, GraduationCap, Landmark, Megaphone, UserPlus, UsersRound,
} from 'lucide-react';

const areas = [
  {
    icon: UserPlus, name: 'Admissions', who: 'Counsellors · Front office · Management',
    points: ['Enquiries from website, ads, QR forms and walk-ins', 'Counsellor assignment and follow-up reminders', 'Entrance tests and registration', 'Convert to admission: the student record is created in the ERP'],
    links: [['/admission-crm', 'Admission CRM'], ['/school-admission-management-software', 'Admission management']],
  },
  {
    icon: GraduationCap, name: 'Academics & LMS', who: 'Teachers · Coordinators · Students',
    points: ['Student attendance on app and web, with parent alerts', 'Timetable, teacher workload and smart substitution', 'Lesson plans, syllabus tracking and digital diary', 'Assignments, online classes and study material'],
    links: [['/school-timetable-software', 'Timetable'], ['/school-attendance-management-software', 'Attendance'], ['/lms', 'LMS']],
  },
  {
    icon: ClipboardCheck, name: 'Examinations', who: 'Exam cell · Teachers · Parents',
    points: ['Date sheets, seating plans and invigilation duties', 'Marks entry with locking and answer-script tracking', 'Report cards in CBSE, state board or your own format', 'Subject, class and teacher-wise result analysis'],
    links: [['/school-examination-management-software', 'Exam management'], ['/custom-report-card-designer-school', 'Report cards']],
  },
  {
    icon: Landmark, name: 'Fees', who: 'Accounts · Parents · Management',
    points: ['Fee structures, heads, concessions and late fines', 'Online payment through HDFC SmartGateway or PayU', 'Reminders by SMS, email, WhatsApp and app', 'Receipts, ledgers, dues and reports in Excel or PDF'],
    links: [['/school-fee-management-software', 'Fee management']],
  },
  {
    icon: BusFront, name: 'Transport', who: 'Transport in-charge · Drivers · Parents',
    points: ['Routes, stops, vehicles and student allocation', 'Live GPS tracking in the parent app', 'Pickup and drop attendance on the bus', 'Transport fees linked to the fee ledger'],
    links: [['/school-college-transport-management-software', 'Transport management']],
  },
  {
    icon: UsersRound, name: 'HR & operations', who: 'HR · Store · Library · Front office',
    points: ['Staff records, geo-fenced punch in/out from the app', 'Leave, payroll with PF, ESI, TDS and payslips', 'Inventory, library, visitors and gate passes', 'Task management for staff'],
    links: [['/school-hr-payroll-software', 'HR & payroll'], ['/school-college-inventory-management-software', 'Inventory'], ['/library', 'Library']],
  },
  {
    icon: Megaphone, name: 'Communication', who: 'Parents · Students · Staff',
    points: ['Circulars and push notifications with read status', 'Secure teacher–student chat, no phone numbers shared', 'Parent app with attendance, homework, fees, bus and results', 'Your school’s own branded iOS and Android apps'],
    links: [['/school-communication-software', 'Communication'], ['/secure-school-chat-app', 'Secure chat'], ['/parent-app-for-schools', 'Parent app']],
  },
  {
    icon: BrainCircuit, name: 'Leadership & AI', who: 'Principal · Management · HODs',
    points: ['One dashboard for attendance, fees, exams and approvals', 'Student 360° and Teacher 360° views', 'AI lesson plans, question papers and assessments', 'AI insights such as attendance dips flagged early'],
    links: [['/student-360-view', 'Student 360°'], ['/teacher-360-view', 'Teacher 360°'], ['/ai-school-management-software', 'AI features']],
  },
];

export default function ModuleExplorer() {
  const [i, setI] = useState(0);
  const a = areas[i];
  const Icon = a.icon;

  return (
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:overflow-visible lg:pb-0" role="tablist" aria-label="School ERP areas">
        {areas.map((x, n) => {
          const I = x.icon;
          return (
            <button key={x.name} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)} className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${n === i ? 'bg-slate-950 text-white shadow-lg' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-orange-200'}`}>
              <I size={18} className={n === i ? 'text-orange-300' : 'text-orange-600'} /> {x.name}
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={a.name} role="tabpanel" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.25 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white"><Icon size={22} /></span>
            <div><h3 className="text-2xl font-black text-slate-950">{a.name}</h3><p className="mt-1 text-sm font-bold text-slate-500">Used by: {a.who}</p></div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {a.points.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-500" /> {p}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {a.links.map(([href, label]) => (
              <Link key={href} href={href} className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-orange-800 hover:bg-orange-100">{label} <ArrowRight size={14} /></Link>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
