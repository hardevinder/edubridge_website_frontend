/* /group-of-colleges-management-software. Checked against the ERP code on 25 Dec 2026 (branchAccess, authMiddleware, branchContext, college* controllers).
   Real: one organisation per installation with any number of campuses ("branches": name, code, address, phone, email); almost every record belongs to a
   campus; a switcher at the top shows one campus or All Branches; administrators, principals, accounts and HR may see all; everybody else is held to
   the campuses they are assigned to and the server refuses others; staff can belong to several campuses; placement companies and drives, NAAC cycles and hostels
   can belong to one campus or to all; a campus with records cannot be deleted, only disabled.
   The Admission CRM works in one campus at a time and has no All Branches view.
   Not built: side-by-side comparison of colleges, trust or group levels above a campus, a chairperson login, a principal held to one campus, a separate
   name and logo per college inside one installation, joint accounts or transactions between institutions. The group dashboards on the page are a demonstration. */
export const path = '/group-of-colleges-management-software';
export const groupName = 'Riverside Education Group';
export const years = ['2026-27', '2025-26'];
/* campus: [name, hostel beds]; course: name, campus, students, semesters, fee in thousand rupees, collected share, concession share, enquiries, confirmed, attendance, faculty, faculty present, hostel residents, placement registered, placed, approvals waiting */
export const colleges = [
  { id: 'eng', name: 'College of Engineering', short: 'Engineering', color: '#1f5f9b', last: 0.93, campuses: [['Main Campus', 420], ['City Campus', 120]], depts: [
    ['Computer Science', [['B.Tech CSE', 0, 480, 8, 95, 0.78, 0.05, 1240, 128, 84, 26, 24, 190, 112, 61, 3], ['B.Tech AI and Data Science', 0, 180, 8, 105, 0.81, 0.04, 690, 60, 87, 11, 10, 74, 0, 0, 1], ['B.Tech CSE, evening', 1, 160, 8, 90, 0.7, 0.05, 310, 42, 79, 9, 8, 38, 36, 14, 2]]],
    ['Mechanical Engineering', [['B.Tech Mechanical', 0, 260, 8, 88, 0.72, 0.06, 402, 58, 77, 17, 15, 96, 60, 27, 2]]],
    ['Civil Engineering', [['B.Tech Civil', 1, 140, 8, 84, 0.66, 0.06, 228, 31, 75, 10, 9, 52, 32, 12, 1]]]] },
  { id: 'nur', name: 'College of Nursing', short: 'Nursing', color: '#b0315a', last: 0.96, campuses: [['Main Campus', 260]], depts: [
    ['Medical-Surgical Nursing', [['B.Sc Nursing', 0, 236, 8, 78, 0.84, 0.07, 812, 60, 93, 20, 19, 168, 58, 44, 1]]],
    ['Community Health Nursing', [['GNM', 0, 118, 3, 56, 0.8, 0.09, 344, 40, 91, 9, 9, 71, 37, 25, 1]]]] },
  { id: 'man', name: 'College of Management', short: 'Management', color: '#8a5600', last: 0.9, campuses: [['City Campus', 140], ['North Campus', 0]], depts: [
    ['Business Administration', [['MBA', 0, 176, 4, 130, 0.83, 0.04, 930, 92, 82, 13, 12, 64, 84, 49, 2], ['BBA', 0, 228, 6, 62, 0.75, 0.05, 566, 78, 76, 11, 10, 41, 40, 13, 2]]],
    ['Commerce', [['B.Com', 1, 288, 6, 38, 0.74, 0.08, 472, 96, 74, 12, 10, 0, 46, 15, 1]]]] },
  { id: 'pha', name: 'College of Pharmacy', short: 'Pharmacy', color: '#1b7350', last: 0.98, campuses: [['Main Campus', 150]], depts: [
    ['Pharmaceutics', [['B.Pharm', 0, 238, 8, 92, 0.82, 0.05, 604, 60, 88, 18, 17, 102, 52, 30, 1]]],
    ['Pharmacology', [['D.Pharm', 0, 116, 2, 64, 0.79, 0.06, 388, 58, 86, 8, 8, 28, 0, 0, 0], ['M.Pharm', 0, 34, 4, 110, 0.88, 0.03, 96, 17, 92, 6, 6, 9, 15, 11, 1]]]] },
  { id: 'edu', name: 'College of Education', short: 'Education', color: '#6b3fa0', last: 1.04, campuses: [['North Campus', 80]], depts: [
    ['Teacher Education', [['B.Ed', 0, 194, 4, 58, 0.86, 0.06, 418, 98, 89, 16, 15, 43, 88, 52, 1], ['D.El.Ed', 0, 96, 4, 42, 0.81, 0.08, 176, 48, 87, 7, 7, 18, 44, 23, 0]]]] },
];
export const sites = { 'Main Campus': 'Engineering, Nursing and Pharmacy', 'City Campus': 'Engineering and Management', 'North Campus': 'Management and Education' };
export const criteria = ['Curricular Aspects', 'Teaching-Learning and Evaluation', 'Research, Innovations and Extension', 'Infrastructure and Learning Resources', 'Student Support and Progression', 'Governance, Leadership and Management', 'Institutional Values and Best Practices'];
/* verified, waiting for review, all metrics */
export const quality = { eng: [[9, 1, 11], [12, 3, 18], [8, 4, 17], [7, 1, 9], [8, 2, 12], [7, 1, 10], [6, 2, 11]], nur: [[8, 1, 11], [15, 1, 18], [5, 3, 17], [8, 0, 9], [9, 1, 12], [8, 1, 10], [8, 1, 11]], man: [[6, 2, 11], [9, 4, 18], [4, 2, 17], [5, 1, 9], [7, 3, 12], [6, 2, 10], [5, 3, 11]], pha: [[8, 2, 11], [13, 2, 18], [10, 3, 17], [7, 1, 9], [8, 1, 12], [7, 2, 10], [7, 1, 11]], edu: [[7, 1, 11], [14, 1, 18], [3, 2, 17], [6, 2, 9], [9, 1, 12], [8, 0, 10], [9, 1, 11]] };
export const evidence = [['Course outcome mapping, semester 3', 'Computer Science', 'Submitted'], ['Student feedback analysis', 'All departments', 'Verified'], ['Faculty publication list', 'Research cell', 'Needs correction'], ['Library usage summary', 'Library', 'Verified']];
/* department: syllabus done, teaching hours a week, answer scripts checked and total, marks entered and total */
export const work = { 'Computer Science': [71, 17, 412, 620, 14, 20], 'Mechanical Engineering': [64, 16, 150, 260, 7, 12], 'Civil Engineering': [61, 15, 88, 140, 5, 10], 'Medical-Surgical Nursing': [78, 14, 236, 236, 12, 12], 'Community Health Nursing': [74, 13, 96, 118, 6, 8], 'Business Administration': [69, 18, 280, 404, 13, 18], Commerce: [66, 21, 170, 288, 8, 12], Pharmaceutics: [75, 15, 214, 238, 11, 12], Pharmacology: [72, 14, 120, 150, 8, 10], 'Teacher Education': [80, 16, 260, 290, 10, 12] };
export const levels = [
  ['Trust', 'Riverside Education Trust', 'The trust is written on documents and in your agreement. The ERP has no separate trust level.', 'agree'],
  ['Group', groupName, 'One EduBridge installation. The All Branches view adds the colleges together.', 'yes'],
  ['College and campus', 'College of Nursing, Main Campus', 'Each college at each place is one campus record, with its own students, staff, courses and fees.', 'yes'],
  ['Department', 'Medical-Surgical Nursing', 'Departments have an HOD, faculty and papers.', 'yes'],
  ['Course and semester', 'B.Sc Nursing, semester 3', 'Papers, sections, timetable, attendance and results hang from here.', 'yes'],
  ['Student and faculty', 'One person, one record', 'A teacher can belong to several campuses. A student belongs to one.', 'yes'],
];
/* who, what they may open: all, or [college, campus index] pairs */
export const people = [
  { name: 'Group administrator', sub: 'Administrator login', all: true, note: 'Sees one campus or all of them, and decides who belongs where.' },
  { name: 'Accounts head', sub: 'Accounts login', all: true, note: 'The accounts role covers every campus, so collection and dues can be read together.' },
  { name: 'Principal, Nursing', sub: 'Principal login', all: true, note: 'Today the principal login opens every campus. If each principal must be held to one college, tell us early. It is development work, not a switch.' },
  { name: 'Coordinator, Nursing', sub: 'Academic coordinator', open: [['nur', 0]], note: 'Assigned to one campus. The server refuses the others, even if the address is typed by hand.' },
  { name: 'Prof. Kapoor, Civil', sub: 'Faculty, two campuses', open: [['eng', 0], ['eng', 1]], note: 'Teaches at both engineering campuses, so both are on the staff record. One is the main one.' },
  { name: 'HOD, Commerce', sub: 'Head of department', open: [['man', 1]], note: 'Held to the North Campus, and there to the department’s faculty and work.' },
];
export const roles = [
  { id: 'chair', name: 'Chairperson or trust', does: ['Open one college or all of them', 'Read admissions, attendance and collection', 'Ask for a printed report'], now: 'Uses an administrator login today. A view-only chairperson login is not built.' },
  { id: 'director', name: 'Group director', does: ['Add a campus and assign staff to it', 'Run placement drives for one college or all', 'Follow approvals and tasks'], now: 'Uses an administrator login and the campus switcher.' },
  { id: 'principal', name: 'College principal', does: ['See the live classroom monitor', 'Read results and attendance', 'Approve leave and lesson plans'], now: 'Has a principal login. It opens every campus unless we build a limit for you.' },
  { id: 'hod', name: 'HOD', does: ['Follow syllabus and workload', 'Review faculty work', 'Record department events'], now: 'Has a department head login, held to the assigned campus.' },
  { id: 'accounts', name: 'Accounts head', does: ['Set course fees for each college', 'Read collection and dues', 'Record concessions and scholarships'], now: 'Has an accounts login for one campus or all.' },
  { id: 'iqac', name: 'IQAC coordinator', does: ['Assign NAAC metrics', 'Review evidence files', 'Record IQAC meetings and actions'], now: 'Has an IQAC login. A cycle can belong to one campus or to the whole institution.' },
  { id: 'placement', name: 'Placement officer', does: ['Add companies and drives', 'Shortlist and record rounds', 'Track offers and joining'], now: 'Works in the placement cell. A drive can be open to one campus or all.' },
];
export const setups = [
  ['Individual college', 'One campus', 'One installation, one campus record', 'Standard setup'],
  ['Multi-campus college', 'The same courses in two or more places', 'One installation, a campus record for each place', 'Standard setup, with staff assigned to campuses'],
  ['Educational trust', 'Schools and colleges under one trust', 'Usually one installation for the school side and one for the college side, because they work differently', 'Planned with you. The two do not share a joined dashboard'],
  ['Group of colleges', 'Several colleges with their own courses and fees', 'One installation when the colleges can share a name and logo, academic years and administrators', 'Campus setup, plus any limits on principals'],
  ['Multi-institution organisation', 'Separate legal bodies, universities or brands', 'A separate installation for each, with its own data, name and app', 'Enterprise project. Joint reports across installations are not ready made'],
];
export const matrix = [['Own courses, papers and timetable', 1, 1, 1], ['Own fee structure', 1, 1, 1], ['Own students and staff lists', 1, 1, 1], ['All campuses added together', 0, 1, 0], ['Own name and logo on documents', 1, 0, 1], ['Own mobile app', 1, 0, 1], ['Colleges side by side on one screen', 0, 0, 0]];
export const hub = [['Admission CRM', '/admission-crm', 'Enquiries and follow-ups'], ['FieldPro', '/fieldpro', 'School visits by the outreach team'], ['WhatsApp campaigns', '/whatsapp-admission-marketing', 'Admission messages'], ['AI chatbot', '/ai-chatbot', 'Questions on the website'], ['Fees', '/school-fee-management-software', 'Structures, receipts and dues'], ['Lecture attendance', '/college-lecture-attendance-software', 'Every paper, every lecture'], ['Examinations', '/college-examination-management-software', 'Marks, SGPA and CGPA'], ['IQAC and NAAC', '/iqac-management-software', 'Metrics and evidence'], ['HR and payroll', '/school-hr-payroll-software', 'Leave, attendance and salary'], ['Hostel', '/college-hostel-management-software', 'Rooms, roll call and outings'], ['Placement', '/college-placement-management-software', 'Drives, rounds and offers'], ['Online classes', '/online-class-management-software', 'Live lectures on Zoom']];
export const related = [['/school-college-report-builder-software', 'Report builder', 'Reports for one campus or all'], ['/college-erp', 'College management system', 'Everything one college needs'], ['/iqac-management-software', 'IQAC software', 'Quality work through the year'], ['/college-timetable-software', 'College timetable software', 'Lectures, laboratories and rooms'], ['/smart-campus', 'Smart Campus', 'QR identity and campus services'], ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Your name on the phone'], ['/teacher-performance-appraisal-software', 'Faculty appraisal', 'Evidence first, decision by people'], ['/college-alumni-management-software', 'Alumni and convocation', 'After the final semester'], ['/college-erp-brochure', 'College ERP brochure', 'To share with the board'], ['/modules', 'All modules', 'The full directory']];
export const faqs = [
  ['What is group of colleges management software?', 'It is one ERP used by several colleges or campuses under the same management. Each keeps its own students, courses, staff and fees, and the management can open any one of them or see them together.'],
  ['Can EduBridge manage multiple colleges?', 'Yes. Each college or campus is added as its own campus record in one installation. A switcher at the top of the ERP opens one campus or all of them.'],
  ['Does every college keep separate records?', 'Yes. Students, staff, courses, fees, attendance and most other records belong to a campus. Academic years, user accounts and the simple enquiry list are shared across the installation.'],
  ['Can management see consolidated reports?', 'Authorised people can choose All Branches, and the dashboards and lists then cover every campus. A screen that places colleges side by side, like the comparison on this page, is a demonstration and is not in the ERP yet.'],
  ['Can each college have its own fee structure?', 'Yes. Fees are set for the courses of each campus, with their own heads, due dates, concessions and fines.'],
  ['Can a principal be limited to one campus?', 'Not with the standard principal login, which opens every campus. Coordinators, HODs, faculty and most staff are held to the campuses they are assigned to. If you need the same limit for principals, we plan it as development for your group.'],
  ['Can admissions be managed across colleges?', 'Yes. Leads in the Admission CRM belong to a campus, with their own counsellors and follow-ups. The CRM opens one campus at a time, so there is no joined list of leads for the group yet. FieldPro, website forms, WhatsApp campaigns and the AI chatbot can bring enquiries in.'],
  ['Does it support IQAC and NAAC work for each college?', 'Yes. A NAAC cycle, its metrics and its evidence can belong to one campus or to the whole institution. EduBridge organises the documents. It does not guarantee accreditation, a grade or any approval.'],
  ['Can we follow faculty workload in every college?', 'Yes. Teaching hours come from the timetable of the chosen campus. A teacher who works at two campuses can be assigned to both.'],
  ['Are hostel and placement included for groups?', 'Yes. A hostel can serve one campus or be shared. A placement company or drive can be opened to one campus or to all eligible students of the institution.'],
  ['Can each college have its own branded app?', 'An app carries the name of one installation. Colleges that share an installation share the app. A college that needs its own app and store listing needs its own installation, which we quote separately.'],
  ['How are permissions handled?', 'A person’s role decides which modules open. The campuses assigned to that person decide whose records they see. The server checks both for each request.'],
  ['Can we add another institution later?', 'Yes. An administrator adds a campus at any time and then sets up its courses, staff and fees. A campus that already has records can be closed but not deleted.'],
  ['Does EduBridge combine the accounts of the whole group?', 'It adds up fee collection and dues across campuses. It does not prepare consolidated company accounts or handle transactions between institutions. Keep those in your accounting software.'],
  ['Does AI make decisions for the management?', 'No. AI in EduBridge helps with lesson planning, assessment and questions about records. Admissions, salaries, results and appointments are decided by people.'],
  ['How do we request an enterprise demo?', 'Use the form on this page. Tell us how many colleges and campuses you have, and we prepare the demo around your structure. You can also write on WhatsApp to +91 9417873297.'],
];
