// Per-module SEO overrides and extra content for /modules/[slug] pages.
//
// Modules with their own product page are not here: see data/moduleLinks.mjs.
// mainPage: a button to the bigger page this module is a part of.
// title / description: exact <title> and meta description (replace the generated ones).
// extraHighlights / faqs / videos: content moved here from a page that now redirects to this module.
export const moduleSeo = {
  'assignments': {
    mainPage: { href: '/lms', label: 'See the full AI-powered LMS' },
  },
  'digital-diary': {
    mainPage: { href: '/lms', label: 'See the full AI-powered LMS' },
  },
  'teacher-app': {
    mainPage: { href: '/parent-teacher-meeting-management-software', label: 'See PTM forms scanned from the teacher app' },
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
};
