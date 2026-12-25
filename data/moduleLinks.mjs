// The one list of modules that have their own product page.
//
// To move a module: add one line here, then run `npm run build`, `npm run sitemap` and `npm run check:links`.
// That line gives you the 301 redirect from /modules/<slug> (next.config.mjs), takes the generic page out of
// the build and the sitemap, and points every card, menu and list built with moduleHref() at the new page.
// `npm run check:links` then names any hand-written link that still uses the old address.
//
// Only add a page that covers the same subject. A module that is one part of a bigger page (online fee
// payments, leave, live bus tracking, transfer certificate) keeps its own page and can point to the bigger
// one with `mainPage` in data/moduleSeo.js.
//
// This file is .mjs so that next.config.mjs can load it on any Node version.
export const movedModules = {
  // Leadership and people
  'institution-command-center': '/roles/principal',
  'multi-campus-institute-management': '/institute-management',
  'department-hod': '/school-task-management-software',
  'report-builder': '/school-college-report-builder-software',
  'employee-management': '/school-hr-payroll-software',
  payroll: '/school-hr-payroll-software',
  'teacher-performance': '/teacher-performance-appraisal-software',
  // Students and admissions
  'admission-crm': '/admission-crm',
  'entrance-assessment': '/ai-entrance-exam-software',
  'student-information-system': '/student-information-system-school',
  'student-360': '/student-360-view',
  'attendance-management': '/school-attendance-management-software',
  'student-health': '/health-physical-education-software',
  'health-physical-education': '/health-physical-education-software',
  certificates: '/school-certificate-generation-software',
  'visitor-management': '/visitor-management',
  // Teaching
  timetable: '/school-timetable-software',
  'teacher-substitution': '/teacher-substitution-management-software',
  'lesson-plans': '/ai-lesson-plan-generator-school',
  'syllabus-monitoring': '/ai-syllabus-breakup-school',
  'online-classes': '/online-class-management-software',
  'smart-assessments': '/ai-assessment-evaluation-school',
  // Examinations
  'exam-management': '/school-examination-management-software',
  'exam-date-sheet': '/school-exam-scheduling-software',
  'exam-seating': '/exam-seating-plan-software',
  invigilation: '/exam-invigilation-management-software',
  'answer-scripts': '/school-answer-script-management-software',
  'marks-management': '/school-exam-marks-entry-software',
  'results-report-cards': '/custom-report-card-designer-school',
  'report-card-designer': '/custom-report-card-designer-school',
  // Parents, apps and website
  ptm: '/parent-teacher-meeting-management-software',
  'secure-chat': '/secure-school-chat-app',
  'student-parent-app': '/parent-app-for-schools',
  'branded-mobile-apps': '/branded-mobile-apps-for-schools-colleges',
  'institution-website': '/school-website',
  // Finance and campus
  'fee-management': '/school-fee-management-software',
  'transport-management': '/school-college-transport-management-software',
  inventory: '/school-college-inventory-management-software',
  'department-inventory': '/school-college-inventory-management-software',
  library: '/library',
};

// Use this for every link to a module, never `/modules/${slug}`.
export const moduleHref = (slug) => movedModules[slug] || `/modules/${slug}`;

export const moduleRedirects = Object.entries(movedModules).map(([slug, destination]) => ({ source: `/modules/${slug}`, destination, statusCode: 301 }));
