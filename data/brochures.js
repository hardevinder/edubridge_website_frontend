// Product brochures: one entry per brochure. Every brochure component (book, cards, viewer,
// CTAs, download button, analytics) reads from here, so a future brochure (Admissions CRM,
// Transport ERP, LMS…) is one new entry plus its assets. Do not add an entry until its
// brochure and landing page exist.
//
// Assets live in public/brochures/<id>/: pages/ (1000 px, viewer), hd/ (1656 px, loaded only
// when zoomed), thumbnails/ (220 px), cover.webp (720 px) and the social card. Regenerate them
// from the digital PDF; never publish editable sources, print masters or verification sheets.
// pdfBytes must equal the served file size: `npm run verify:brochures` checks it.

export const SITE_URL = 'https://www.edubridgeerp.in';

// Contact printed in both brochures (approved for brochure communication only).
export const BROCHURE_PHONE = '+91 94178 73297';
export const BROCHURE_PHONE_HREF = 'tel:+919417873297';
const whatsapp = (message) => `https://wa.me/919417873297?text=${encodeURIComponent(message)}`;

const pad = (n) => String(n).padStart(2, '0');
export const formatPdfSize = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;

function build(b) {
  return {
    ...b,
    pdfSizeLabel: formatPdfSize(b.pdfBytes),
    phone: BROCHURE_PHONE,
    phoneHref: BROCHURE_PHONE_HREF,
    whatsappHref: whatsapp(b.whatsappMessage),
    pages: b.pages.map(([title, section], i) => ({
      title,
      section,
      number: i + 1,
      image: `/brochures/${b.id}/pages/page-${pad(i + 1)}.webp`,
      hd: `/brochures/${b.id}/hd/page-${pad(i + 1)}.webp`,
      thumb: `/brochures/${b.id}/thumbnails/page-${pad(i + 1)}.webp`,
    })),
  };
}

export const schoolErpBrochure = build({
  id: 'school-erp', // analytics "product"
  type: 'school_erp', // analytics "brochure_type"
  name: 'School ERP',
  title: 'EduBridge School ERP Brochure',
  shortTitle: 'School ERP Brochure',
  landingPath: '/school-erp-brochure',
  pdf: '/brochures/school-erp/edubridge-school-erp-brochure.pdf',
  pdfFileName: 'EduBridge-School-ERP-Brochure.pdf',
  pdfBytes: 5393338,
  cover: '/brochures/school-erp/cover.webp',
  coverAlt: 'EduBridge School ERP brochure cover: One School. One Platform. Endless Possibilities.',
  overview: '/brochures/school-erp/overview.webp',
  ogImage: '/brochures/school-erp/og-school-erp-brochure.jpg',
  pageWidth: 1656,
  pageHeight: 2339,
  moduleCount: 108,
  functionalAreas: 11,
  roleDashboards: 18,
  // Demo form preselection and the enquiry source prefix.
  product: 'School ERP',
  institutionGroup: 'SCHOOL',
  audience: 'school',
  badge: '108 Modules',
  innerPage: 4,
  floatPage: 9,
  cardHeading: 'School ERP Software',
  tagline: '108 Integrated Modules. One Connected School.',
  description:
    'Manage admissions, attendance, fees, examinations, communication and everyday school operations through one integrated platform.',
  highlights: [
    'Student and academic management',
    'Fees and examination management',
    'Parent and teacher communication',
    'Transport, library and administration',
  ],
  shareText: 'EduBridge School ERP brochure: 108 integrated modules for school management',
  ctaHeading: 'Explore all 108 modules in the School ERP brochure',
  ctaText:
    'A free 20-page PDF covering admissions, fees, attendance, timetable, exams, LMS, HR, transport, apps and AI, with the complete module directory. No sign-up needed.',
  whatsappMessage:
    'Hello EduBridge ERP, I have explored your School ERP brochure and would like to schedule a personalised demonstration for my school.',
  // Page titles as printed in the brochure (reading order).
  pages: [
    ['One School. One Platform. Endless Possibilities.', 'Cover'],
    ['Building the Future of School Management', 'About EduBridge ERP'],
    ['108 Modules. One Connected Ecosystem.', 'The complete school ecosystem'],
    ['Your Entire School at a Glance', 'Management & leadership'],
    ['From First Enquiry to Final Admission', 'Admissions CRM & enquiries'],
    ['Every Student. Every Detail. One Digital Record.', 'Student information'],
    ['Bring Structure to Every School Day', 'Academics & timetable'],
    ['Every Attendance Record Matters', 'Smart attendance'],
    ['Complete Financial Clarity. Greater Control.', 'Fees & accounts'],
    ['From Examination Planning to Academic Excellence', 'Examinations & results'],
    ['Learning Beyond the Classroom', 'Learning management (LMS)'],
    ['Connecting Schools, Teachers and Families', 'Communication & parent engagement'],
    ['Empowering the People Behind Education', 'HR & payroll'],
    ['Smarter Routes. Better Visibility.', 'Transport management'],
    ['Every Resource Under Control', 'Library, inventory & campus operations'],
    ['Your School. Wherever You Go.', 'Mobile apps & user portals'],
    ['Intelligence Built Into Everyday Operations', 'AI & automation'],
    ['108 Modules. One Powerful Platform.', 'Complete module directory'],
    ["A Technology Partner for Your School's Growth", 'Why EduBridge ERP'],
    ["Let's Build a Smarter School Together.", 'Book a live demo'],
  ],
});

export const collegeErpBrochure = build({
  id: 'college-erp',
  type: 'college_erp',
  name: 'College ERP',
  title: 'EduBridge College ERP Software Brochure',
  shortTitle: 'College ERP Brochure',
  landingPath: '/college-erp-brochure',
  pdf: '/brochures/college-erp/edubridge-college-erp-software-brochure.pdf',
  pdfFileName: 'edubridge-college-erp-software-brochure.pdf',
  pdfBytes: 5810063,
  cover: '/brochures/college-erp/cover.webp',
  coverAlt: 'EduBridge College ERP brochure cover: One Campus. One Platform. Endless Possibilities. ERP + LMS for higher education',
  ogImage: '/brochures/college-erp/og-college-erp-brochure.jpg',
  pageWidth: 1656,
  pageHeight: 2339,
  // From the brochure's module directory (page 18): 96 modules in 10 functional areas.
  moduleCount: 96,
  functionalAreas: 10,
  product: 'College ERP',
  institutionGroup: 'COLLEGE',
  audience: 'college',
  badge: 'ERP + LMS',
  innerPage: 4,
  floatPage: 9,
  cardHeading: 'College ERP Software',
  tagline: 'One Campus. One Platform. Endless Possibilities.',
  description:
    'Connect admissions, departments, programmes, semesters, finance, faculty and campus operations through an integrated College ERP platform.',
  highlights: [
    'Programme and semester management',
    'College admissions and fee management',
    'Hostel and residential student management',
    'Faculty, academic and campus administration',
  ],
  shareText: 'EduBridge College ERP brochure: ERP + LMS for colleges and higher education',
  ctaHeading: 'Explore Our Complete College ERP Solution',
  ctaText:
    'Discover how EduBridge ERP connects admissions, academics, finance, faculty and campus operations in one integrated platform. A free 20-page PDF, no sign-up needed.',
  whatsappMessage:
    'Hello EduBridge ERP, I have explored your College ERP brochure and would like to schedule a personalised demonstration for my institution.',
  pages: [
    ['One Campus. One Platform. Endless Possibilities.', 'Cover'],
    ['Building the Future of Higher Education Management', 'About EduBridge ERP'],
    ['One Connected Ecosystem for Your Entire Institution', 'The complete college ecosystem'],
    ['Your Entire Institution at a Glance', 'Management dashboard'],
    ['From First Enquiry to Confirmed Admission', 'Admissions CRM & enquiries'],
    ['Every Student. Every Detail. One Digital Record.', 'Student information system'],
    ['Bring Structure to Every Academic Programme', 'Academics & departments'],
    ['Every Lecture. Every Student. Accounted For.', 'Lecture attendance'],
    ['Complete Financial Clarity. Greater Control.', 'College fee management'],
    ['From Examination Planning to Academic Performance', 'Examinations & results'],
    ['Learning Beyond the Lecture Hall', 'Learning management (LMS)'],
    ['A Connected Campus Community', 'Student & faculty communication'],
    ['Empowering the People Behind Higher Education', 'Faculty, HR & payroll'],
    ['Smarter Hostel Management. Better Student Living.', 'Hostel & residential students'],
    ['Every Resource. Under Control.', 'Transport, library & campus resources'],
    ['Your Campus. Wherever You Go.', 'Mobile apps & portals'],
    ['Intelligence Built Into Everyday Operations', 'AI & automation'],
    ['One Platform. Complete Campus Management.', 'College ERP module directory'],
    ["A Technology Partner for Your Institution's Growth", 'Why EduBridge ERP'],
    ["Let's Build a Smarter Campus Together.", 'Book a live demo'],
  ],
});

export const brochures = { 'school-erp': schoolErpBrochure, 'college-erp': collegeErpBrochure };
export const brochureList = [schoolErpBrochure, collegeErpBrochure];

// Accepts a brochure object, an id ('college-erp') or a legacy type ('college_erp').
export function resolveBrochure(value) {
  if (value && typeof value === 'object') return value;
  return brochures[value] || brochureList.find((b) => b.type === value) || schoolErpBrochure;
}
