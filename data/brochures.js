// Product brochures. One entry per brochure, so a College ERP, Admissions CRM or
// Transport ERP brochure can be added later without touching the components.
// Page images live in public/brochures/<slug>/: pages/ (1000 px, viewer), hd/ (full
// resolution, loaded only when zoomed), thumbnails/ (220 px). Regenerate them from the
// brochure's page previews; never publish the editable or print sources.

export const SITE_URL = 'https://www.edubridgeerp.in';

const pad = (n) => String(n).padStart(2, '0');

export const schoolErpBrochure = {
  id: 'school-erp',
  type: 'school_erp',
  title: 'EduBridge School ERP Brochure',
  landingPath: '/school-erp-brochure',
  pdf: '/brochures/school-erp/edubridge-school-erp-brochure.pdf',
  pdfFileName: 'EduBridge-School-ERP-Brochure.pdf',
  pdfSizeLabel: '5.4 MB',
  cover: '/brochures/school-erp/cover.webp',
  overview: '/brochures/school-erp/overview.webp',
  ogImage: '/brochures/school-erp/og-school-erp-brochure.jpg',
  pageWidth: 1656,
  pageHeight: 2339,
  moduleCount: 108,
  functionalAreas: 11,
  roleDashboards: 18,
  // Contact printed in the brochure (approved for brochure communication).
  phone: '+91 94178 73297',
  phoneHref: 'tel:+919417873297',
  whatsappHref:
    'https://wa.me/919417873297?text=Hello%20EduBridge%20ERP%2C%20I%20would%20like%20to%20book%20a%20personalised%20School%20ERP%20demo.',
  // Page titles as printed in the brochure (reading order).
  pages: [
    { title: 'One School. One Platform. Endless Possibilities.', section: 'Cover' },
    { title: 'Building the Future of School Management', section: 'About EduBridge ERP' },
    { title: '108 Modules. One Connected Ecosystem.', section: 'The complete school ecosystem' },
    { title: 'Your Entire School at a Glance', section: 'Management & leadership' },
    { title: 'From First Enquiry to Final Admission', section: 'Admissions CRM & enquiries' },
    { title: 'Every Student. Every Detail. One Digital Record.', section: 'Student information' },
    { title: 'Bring Structure to Every School Day', section: 'Academics & timetable' },
    { title: 'Every Attendance Record Matters', section: 'Smart attendance' },
    { title: 'Complete Financial Clarity. Greater Control.', section: 'Fees & accounts' },
    { title: 'From Examination Planning to Academic Excellence', section: 'Examinations & results' },
    { title: 'Learning Beyond the Classroom', section: 'Learning management (LMS)' },
    { title: 'Connecting Schools, Teachers and Families', section: 'Communication & parent engagement' },
    { title: 'Empowering the People Behind Education', section: 'HR & payroll' },
    { title: 'Smarter Routes. Better Visibility.', section: 'Transport management' },
    { title: 'Every Resource Under Control', section: 'Library, inventory & campus operations' },
    { title: 'Your School. Wherever You Go.', section: 'Mobile apps & user portals' },
    { title: 'Intelligence Built Into Everyday Operations', section: 'AI & automation' },
    { title: '108 Modules. One Powerful Platform.', section: 'Complete module directory' },
    { title: "A Technology Partner for Your School's Growth", section: 'Why EduBridge ERP' },
    { title: "Let's Build a Smarter School Together.", section: 'Book a live demo' },
  ].map((p, i) => ({
    ...p,
    number: i + 1,
    image: `/brochures/school-erp/pages/page-${pad(i + 1)}.webp`,
    hd: `/brochures/school-erp/hd/page-${pad(i + 1)}.webp`,
    thumb: `/brochures/school-erp/thumbnails/page-${pad(i + 1)}.webp`,
  })),
};

export const brochures = { 'school-erp': schoolErpBrochure };
