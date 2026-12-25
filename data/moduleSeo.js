// Per-module SEO overrides and extra content for /modules/[slug] pages.
//
// canonicalPath: the module page duplicates a stronger main page, so the canonical points there
//                and the page shows a clear link to it. These pages are left out of the sitemap.
// title / description: exact <title> and meta description (replace the generated ones).
// extraHighlights / faqs / videos: content moved here from a page that now redirects to this module.
export const moduleSeo = {
  // Reference detail for people who already know the product; /visitor-management is the main landing page.
  'visitor-management': {
    title: 'Visitor Management Module: Fields, Statuses & Access Rights',
    description: 'Reference for the EduBridge Visitor Management module: what each visit records, the visit and approval statuses, and which roles can register, approve or view visitors.',
    mainPage: { href: '/visitor-management', label: 'See the full Visitor Management System overview' },
    extraHighlightsHeading: 'What the module records',
    extraHighlights: [
      'Visit statuses: Checked in, Inside, Checked out, Cancelled', 'Host response: Pending, Accepted, Declined', 'Visitor name, phone, gender, address, purpose and remarks',
      'Host, department or linked student', 'ID type and number, with a photo kept for 30 days', 'Check-in, expected exit, meeting start, meeting end and check-out times',
    ],
    faqs: [
      { q: 'Which roles can register a visitor?', a: 'Front-office and administrator accounts can register, edit, check out and cancel visitors. A host can respond to and manage only the visitors who came to meet them.' },
      { q: 'What happens when a host declines?', a: 'The visit status changes to Cancelled and the decision is saved with its date and time. Reception sees the response against the visit.' },
      { q: 'Can a closed visit be edited?', a: 'No. Once a visit is checked out or cancelled, its details can no longer be changed.' },
    ],
  },
  'assignments': {
    mainPage: { href: '/lms', label: 'See the full AI-powered LMS' },
  },
  // Redirected in next.config, see data/moduleLinks.js.
  'report-builder': { canonicalPath: '/school-college-report-builder-software' },
  'online-classes': { canonicalPath: '/online-class-management-software' },
  'teacher-substitution': { canonicalPath: '/teacher-substitution-management-software' },
  'digital-diary': {
    mainPage: { href: '/lms', label: 'See the full AI-powered LMS' },
  },
  'syllabus-monitoring': {
    canonicalPath: '/ai-syllabus-breakup-school',
    mainPage: { href: '/ai-syllabus-breakup-school', label: 'See the full AI Syllabus Breakup overview' },
  },
  'lesson-plans': {
    canonicalPath: '/ai-lesson-plan-generator-school',
    mainPage: { href: '/ai-lesson-plan-generator-school', label: 'See the full AI Lesson Plan Generator overview' },
  },
  invigilation: {
    canonicalPath: '/exam-invigilation-management-software',
    mainPage: { href: '/exam-invigilation-management-software', label: 'See the full Exam Invigilation Management Software overview' },
  },
  timetable: {
    canonicalPath: '/school-timetable-software',
    mainPage: { href: '/school-timetable-software', label: 'See the full School Timetable Software overview' },
  },
  'student-360': {
    canonicalPath: '/student-360-view',
    mainPage: { href: '/student-360-view', label: 'See the full Student 360° View overview' },
  },
  library: {
    canonicalPath: '/library',
    mainPage: { href: '/library', label: 'Try the interactive library demo' },
  },
  'student-parent-app': {
    canonicalPath: '/parent-app-for-schools',
    mainPage: { href: '/parent-app-for-schools', label: 'Try the interactive Parent App demo' },
  },
  'secure-chat': {
    canonicalPath: '/secure-school-chat-app',
    mainPage: { href: '/secure-school-chat-app', label: 'See the full Secure School Chat overview' },
  },
  'department-hod': {
    canonicalPath: '/school-task-management-software',
    mainPage: { href: '/school-task-management-software', label: 'See Task & Department Management' },
  },
  'teacher-performance': {
    canonicalPath: '/teacher-performance-appraisal-software',
    mainPage: { href: '/teacher-performance-appraisal-software', label: 'See the full Teacher Performance & Appraisal overview' },
  },
  'institution-command-center': {
    canonicalPath: '/roles/principal',
    mainPage: { href: '/roles/principal', label: 'See the AI Principal Command Center' },
  },
  'certificates': {
    canonicalPath: '/school-certificate-generation-software',
    mainPage: { href: '/school-certificate-generation-software', label: 'See the full Certificate & TC Generation overview' },
  },
  'employee-management': {
    canonicalPath: '/school-hr-payroll-software',
    mainPage: { href: '/school-hr-payroll-software', label: 'See the full HR & Payroll Software overview' },
  },
  'payroll': {
    canonicalPath: '/school-hr-payroll-software',
    mainPage: { href: '/school-hr-payroll-software', label: 'See the full HR & Payroll Software overview' },
  },
  'employee-attendance': {
    title: 'Staff Attendance Management System for Schools & Colleges | EduBridge',
    description: 'Staff punch in and out from the mobile app, or HR marks attendance daily or by date range. Monthly registers ready for payroll. Book a demo.',
    mainPage: { href: '/school-hr-payroll-software', label: 'See the full HR & Payroll Software overview' },
  },
  'leave-management': {
    title: 'Leave Management System for School & College Staff | EduBridge',
    description: 'Staff apply for leave online, HODs and principals approve, and leave balances update automatically. Book a demo.',
    mainPage: { href: '/school-hr-payroll-software', label: 'See the full HR & Payroll Software overview' },
  },
  'student-health': {
    canonicalPath: '/health-physical-education-software',
    mainPage: { href: '/health-physical-education-software', label: 'See Student Health & Physical Education Software' },
  },
  'health-physical-education': {
    canonicalPath: '/health-physical-education-software',
    mainPage: { href: '/health-physical-education-software', label: 'See Student Health & Physical Education Software' },
  },
  'fee-management': {
    canonicalPath: '/school-fee-management-software',
    mainPage: { href: '/school-fee-management-software', label: 'See the full Fee Management Software overview' },
  },
  'online-fee-payments': {
    title: 'Online Fee Payment System for Schools & Colleges (HDFC, PayU) | EduBridge',
    description: 'Parents pay school and college fees online from the app or web through HDFC SmartGateway or PayU, with automatic reconciliation and instant receipts.',
    mainPage: { href: '/school-fee-management-software', label: 'See the full Fee Management Software overview' },
  },
  'fee-reports': {
    title: 'School Fee Reports: Day-wise, Class-wise, Dues & Fee-head | EduBridge',
    description: 'Day collection, class-wise, fee-head-wise and mode-wise reports, student dues, concessions and cancelled receipts, exported to Excel or PDF.',
    mainPage: { href: '/school-fee-management-software', label: 'See the full Fee Management Software overview' },
  },
  'inventory': {
    canonicalPath: '/school-college-inventory-management-software',
    mainPage: { href: '/school-college-inventory-management-software', label: 'See the full Inventory Management Software overview' },
  },
  'department-inventory': {
    canonicalPath: '/school-college-inventory-management-software',
    mainPage: { href: '/school-college-inventory-management-software', label: 'See department-wise inventory with a super admin' },
  },
  'smart-assessments': {
    canonicalPath: '/ai-assessment-evaluation-school',
    mainPage: { href: '/ai-assessment-evaluation-school', label: 'See the full Smart Assessment overview' },
  },
  'transport-management': {
    canonicalPath: '/school-college-transport-management-software',
    mainPage: { href: '/school-college-transport-management-software', label: 'See the full Transport Management Software overview' },
  },
  'live-bus-tracking': {
    title: 'Live School Bus Tracking App with Arrival Alerts | EduBridge',
    description: 'Parents and students track the bus live on Google Maps and get an alert before it reaches their stop. Drivers share GPS from the driver app. Book a demo.',
  },
  'transport-attendance': {
    title: 'School Bus Attendance App for Pickup & Drop | EduBridge',
    description: 'Drivers and conductors mark pickup and drop attendance from the bus, and transport admins see bus-wise and school-wide reports. Book a demo.',
  },
  'transport-expenses': {
    title: 'School Bus Fuel & Transport Expense Management | EduBridge',
    description: 'Record fuel, repairs and other transport expenses with odometer and receipt photos, and review transport spend by category. Book a demo.',
  },
  'admission-crm': {
    title: 'Admission CRM Features & Campaign Workflows | EduBridge',
    description: 'Explore admission enquiry management, QR registration, FieldPro, email campaign preparation, WhatsApp integration requirements and marketing reports.',
    canonicalPath: '/admission-crm',
    mainPage: { href: '/admission-crm', label: 'See the full Admission CRM overview for colleges & schools' },
  },
  // Redirected in next.config, see data/moduleLinks.js.
  'branded-mobile-apps': { canonicalPath: '/branded-mobile-apps-for-schools-colleges' },
  'exam-management': {
    canonicalPath: '/school-examination-management-software',
    mainPage: { href: '/school-examination-management-software', label: 'See the full Exam Management Software overview' },
  },
  'exam-seating': {
    canonicalPath: '/exam-seating-plan-software',
    mainPage: { href: '/exam-seating-plan-software', label: 'See the full Exam Seating Plan Software overview' },
  },
  'results-report-cards': {
    canonicalPath: '/custom-report-card-designer-school',
    mainPage: { href: '/custom-report-card-designer-school', label: 'See the full Report Card Software overview' },
  },
};
