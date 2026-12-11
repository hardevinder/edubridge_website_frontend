// Per-module SEO overrides and extra content for /modules/[slug] pages.
//
// canonicalPath: the module page duplicates a stronger main page, so the canonical points there
//                and the page shows a clear link to it. These pages are left out of the sitemap.
// title / description: exact <title> and meta description (replace the generated ones).
// extraHighlights / faqs / videos: content moved here from a page that now redirects to this module.
export const moduleSeo = {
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
    canonicalPath: '/admission-crm',
    mainPage: { href: '/admission-crm', label: 'See the full Admission CRM overview for colleges & schools' },
  },
  'exam-management': {
    canonicalPath: '/school-examination-management-software',
    mainPage: { href: '/school-examination-management-software', label: 'See the full Exam Management Software overview' },
  },
  'exam-seating': {
    title: 'Exam Seating Plan Generator for Schools & Colleges | EduBridge',
    description: 'Create exam seating plans in minutes, print room charts and assign invigilators automatically. See it live in a free demo.',
    // Moved from /exam-seating-plan-software
    extraHighlightsHeading: 'Smart exam seating plans and invigilator allocation',
    extraHighlights: [
      'Room and capacity-aware seating allocation',
      'Rules to reduce same-class adjacency and seating conflicts',
      'Invigilator allocation and examination duty workflows',
      'Visual room layouts and printable seating-plan outputs',
      'Connected exam schedules, student records and publishing workflows',
    ],
    videos: [
      {
        id: 'JGlX1PpvmOI',
        title: 'AI-Powered Exam Seating & Invigilator Allocation',
        description: 'Build smart examination seating plans with room, student and invigilator workflows.',
      },
    ],
    faqs: [
      {
        q: 'Can EduBridge use exam schedules while building seating plans?',
        a: 'Yes. Seating workflows are designed to work with examination schedules, students, rooms and capacity information already available in the ERP.',
      },
      {
        q: 'Does the system support invigilator duties?',
        a: 'Yes. Examination workflows include invigilator allocation and related duty-management processes alongside seating and room planning.',
      },
    ],
  },
};
