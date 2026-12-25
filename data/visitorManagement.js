// Content for /visitor-management.
//
// Feature status was checked on 2026-12-23 against the EduBridge ERP code (visitor, gate pass and
// branch-access modules, the front-office web screens and the staff app). Keep it in step with the code:
//   live    = working in the ERP or staff app today
//   planned = not in the released product; shown as a concept and never as a current feature
// People, numbers and documents below are fictional.

export const definition = [
  'A visitor management system for schools and colleges records everyone who comes on campus: who they are, why they came, whom they met, and when they arrived and left. It replaces the paper register at the reception desk.',
  'EduBridge Visitor Management is part of EduBridge ERP. Reception registers the visitor, the person being visited accepts or declines from a phone or computer, and the meeting and check-out are added to the same record. Schools, colleges, universities and groups with several campuses can use it.',
];

export const quickFacts = [
  ['Who uses it', 'Reception and front office staff, teachers and employees who receive visitors, and administrators.'],
  ['Where it runs', 'In a web browser on a computer or tablet, and in the EduBridge staff app on Android and iOS.'],
  ['What it replaces', 'The visitor register, phone calls to staff rooms and handwritten passes.'],
  ['What it connects to', 'Staff and student records, gate passes, the front-office dashboard and campus branches.'],
];

export const heroPoints = ['AI-assisted ID scanning', 'Host approval by phone', 'Printable visitor pass', 'Meeting start and end times'];

// ---- Dashboard concept -------------------------------------------------------
export const campuses = {
  all: {
    label: 'All campuses', total: 64, inside: 11, pending: 3, approved: 52, meeting: 6, completed: 44, overdue: 2, declined: 6,
    hours: [3, 9, 14, 12, 7, 5, 8, 6], cats: [['Parents and guardians', 27], ['Admission enquiries', 16], ['Vendors and suppliers', 9], ['Interview candidates', 7], ['Other guests', 5]],
    depts: [['Admissions', 18], ['Class teachers', 15], ['Accounts', 12], ['Principal’s office', 8], ['Stores and purchase', 6], ['HR', 5]],
  },
  main: {
    label: 'Main campus', total: 34, inside: 6, pending: 2, approved: 28, meeting: 3, completed: 23, overdue: 1, declined: 3,
    hours: [2, 5, 8, 6, 4, 2, 4, 3], cats: [['Parents and guardians', 15], ['Admission enquiries', 9], ['Vendors and suppliers', 4], ['Interview candidates', 4], ['Other guests', 2]],
    depts: [['Admissions', 10], ['Class teachers', 8], ['Accounts', 6], ['Principal’s office', 5], ['Stores and purchase', 3], ['HR', 2]],
  },
  city: {
    label: 'City campus', total: 30, inside: 5, pending: 1, approved: 24, meeting: 3, completed: 21, overdue: 1, declined: 3,
    hours: [1, 4, 6, 6, 3, 3, 4, 3], cats: [['Parents and guardians', 12], ['Admission enquiries', 7], ['Vendors and suppliers', 5], ['Interview candidates', 3], ['Other guests', 3]],
    depts: [['Admissions', 8], ['Class teachers', 7], ['Accounts', 6], ['Principal’s office', 3], ['Stores and purchase', 3], ['HR', 3]],
  },
};
export const hourLabels = ['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm', '2 pm', '3 pm'];
export const activity = [
  ['main', '11:42', 'Harpreet S. checked in', 'To meet Ms. Rao, class teacher'],
  ['city', '11:38', 'Ms. Iyer accepted a visitor', 'Interview candidate, HR'],
  ['main', '11:31', 'Meeting completed', 'Admission enquiry, 22 minutes'],
  ['city', '11:24', 'Dev Traders checked out', 'Stationery delivery, stores'],
  ['main', '11:15', 'Mr. Khan declined a visitor', 'Sales visit, IT office'],
];
export const dashboardStatus = [
  ['Front-office dashboard', 'live', 'Counts for recent visitors by status, recent gate passes and enquiries, with automatic refresh.'],
  ['Recent activity', 'live', 'Visitors, gate passes and enquiries in one time-ordered list.'],
  ['Hourly, category and department charts', 'planned', 'The combined screen above.'],
  ['Overdue check-out alerts', 'planned', 'Expected exit time is already saved with a visit. The alert is not built yet.'],
];

// ---- Journey -----------------------------------------------------------------
// who: desk | host | gate. fields = pass details filled in by the end of this step.
export const journey = [
  { t: 'Visitor arrives', who: 'desk', status: 'live', text: 'The visitor comes to reception. No register, no queue for a pen.', screen: 'New visitor', line: 'Ready for a new entry' },
  { t: 'Digital registration', who: 'desk', status: 'live', text: 'Reception enters the name, phone number and purpose. The visit gets its own number and the arrival time is saved.', screen: 'Visit VST-2026-000418', line: 'Arrived 10:12 am' },
  { t: 'Identity document capture', who: 'desk', status: 'live', text: 'Reception photographs an ID in the staff app. AI fills in the details and the receptionist checks them.', screen: 'ID read', line: 'Please review the details' },
  { t: 'Host notification', who: 'host', status: 'live', text: 'The teacher or employee being visited gets a push notification with the visitor’s name and purpose.', screen: 'Visitor waiting for your response', line: 'Meera K. wants to meet you: admission enquiry' },
  { t: 'Host approval', who: 'host', status: 'live', text: 'The host accepts or declines. Reception sees the answer against the visit.', screen: 'Accepted', line: 'Answered 10:15 am' },
  { t: 'Digital visitor pass', who: 'desk', status: 'live', text: 'Reception opens the visitor pass as a PDF with the institution’s name and logo, and prints it if needed.', screen: 'VISITOR PASS', line: 'PDF ready to print' },
  { t: 'Authorized entry', who: 'gate', status: 'live', text: 'Once the host accepts, the visit status changes to Inside. Staff with front-office access can check it by visit number or name.', screen: 'Status: Inside', line: 'Host has accepted' },
  { t: 'Meeting start', who: 'host', status: 'live', text: 'The host taps Start Meeting when the visitor sits down.', screen: 'Meeting started', line: '10:20 am' },
  { t: 'Meeting completion', who: 'host', status: 'live', text: 'The host taps Complete Meeting. Both times stay on the visit.', screen: 'Meeting completed', line: '10:41 am' },
  { t: 'Visitor check-out', who: 'gate', status: 'live', text: 'Reception checks the visitor out as they leave. The exit time is recorded.', screen: 'Status: Checked out', line: 'Left 10:46 am' },
  { t: 'Permanent visit record', who: 'desk', status: 'live', text: 'The visit stays searchable, with every step, time and staff member logged. The ID photo is deleted after 30 days.', screen: '8 events recorded', line: 'Searchable by name, phone or number' },
];
export const lanes = { desk: 'Front office', host: 'Host', gate: 'Gate and check-out' };

// ---- Feature lists: [title, status, text] ------------------------------------
export const registrationFeatures = [
  ['Name, phone, gender and address', 'live'],
  ['Purpose of visit and remarks', 'live'],
  ['Person or department to meet', 'live', 'Choose a staff member from the ERP, or link the visit to a student.'],
  ['Automatic visit number and entry time', 'live'],
  ['Expected exit time', 'live'],
  ['Walk-in visitors', 'live'],
  ['Previous visits', 'live', 'Search earlier visits by name, phone number or visit number.'],
  ['Organization or company as its own field', 'planned', 'Today, note it under purpose or remarks.'],
  ['Visitor photograph', 'planned'],
  ['Appointments booked in advance', 'planned'],
  ['One-tap check-in for returning visitors', 'planned'],
];
export const scanFeatures = [
  ['Photograph an ID in the staff app', 'live', 'Uses the camera on an Android phone, iPhone or tablet.'],
  ['AI reads the name, document type, number and address', 'live'],
  ['Staff check and correct every field before saving', 'live'],
  ['Masked ID numbers for hosts', 'live', 'The person being visited sees only the last four characters.'],
  ['Restricted ID photo, deleted after 30 days', 'live', 'Only front-office and administrator accounts can open it. The deletion is logged.'],
  ['Scanning from the web screen', 'planned', 'On a computer, reception types the ID type and number.'],
];
export const channels = [
  ['Push notification to the staff app', 'live'], ['My Visitors list, web and app', 'live'], ['SMS', 'planned'], ['WhatsApp', 'planned'], ['Asking a visitor to wait, or rescheduling', 'planned'],
];
export const passFeatures = [
  ['Printable PDF visitor pass', 'live', 'Institution name, logo and contact details, visitor, purpose, host, times and signature lines.'],
  ['Unique visit number', 'live'],
  ['Unique QR token for each visit', 'live', 'The ERP creates a random token for every visit and can find the visit from it.'],
  ['Cancelling a visit with a reason', 'live'],
  ['QR code printed on the pass', 'planned'],
  ['Camera scanning screen for the gate', 'planned'],
  ['Visitor photograph and automatic pass expiry', 'planned'],
];
export const meetingFeatures = [
  ['Arrival and check-out times', 'live'], ['Pending, accepted and declined status', 'live'], ['Meeting start and completion times', 'live'],
  ['Visit history searchable by visitor, host or purpose', 'live'], ['Host availability before you send the request', 'planned'], ['Meeting length calculated automatically', 'planned'],
];
export const crmFeatures = [
  ['Record walk-in enquiries', 'live', 'Reception adds the family to the Admission CRM with a source and a counsellor.'],
  ['Counsellor ownership and follow-ups', 'live', 'Every call and next step stays with the enquiry.'],
  ['Convert an enquiry to an admission', 'live', 'The applicant becomes a student record without typing it again.'],
  ['Visitors and enquiries on one front-office dashboard', 'live'],
  ['Automatic link between a visit and its enquiry', 'planned', 'Today they are two records. Reception adds the enquiry separately.'],
];
export const reportFeatures = [
  ['Search across all visit records', 'live', 'By visit number, name, phone, purpose, student or staff member.'],
  ['Filter by visit status', 'live'], ['Entry, meeting and exit times on each record', 'live'], ['PDF for a single visit', 'live'],
  ['Trend, peak-hour and department analytics', 'planned'], ['Excel and PDF export of a full report', 'planned'],
];
export const campusFeatures = [
  ['Visits kept with the campus where they happened', 'live'],
  ['Staff limited to the branches assigned to them', 'live'],
  ['Combined view for authorized administrators', 'live'],
  ['Side-by-side comparison of campuses', 'planned'],
];
export const securityFeatures = [
  ['Role-based access', 'live', 'Front-office and administrator accounts manage visits. A host sees only their own visitors.'],
  ['Host approval on record', 'live', 'The decision is saved with the time and the person who made it.'],
  ['Event history', 'live', 'Check-in, approval, meeting, check-out, cancellation and ID deletion are logged with date and time.'],
  ['ID photos deleted after 30 days', 'live'],
  ['A retention period you can set yourself', 'planned'],
  ['A separate login for security guards', 'planned', 'Today, gate staff who need visit details use a front-office account.'],
];

export const analytics = {
  day: { label: 'Today', unit: 'by hour', points: [['8 am', 3], ['9 am', 9], ['10 am', 14], ['11 am', 12], ['12 pm', 7], ['1 pm', 5], ['2 pm', 8], ['3 pm', 6]] },
  week: { label: 'This week', unit: 'by day', points: [['Mon', 71], ['Tue', 58], ['Wed', 64], ['Thu', 49], ['Fri', 66], ['Sat', 82]] },
  month: { label: 'This month', unit: 'by week', points: [['Week 1', 342], ['Week 2', 390], ['Week 3', 318], ['Week 4', 365]] },
};
export const meetingLengths = { day: [['Admissions', 24], ['Principal’s office', 18], ['Class teachers', 14], ['Accounts', 9]], week: [['Admissions', 26], ['Principal’s office', 17], ['Class teachers', 15], ['Accounts', 8]], month: [['Admissions', 25], ['Principal’s office', 19], ['Class teachers', 14], ['Accounts', 9]] };

// ---- Visitors ----------------------------------------------------------------
export const categories = [
  { n: 'Parents and guardians', p: 'Discuss mathematics progress', h: 'Ms. Rao, class teacher', d: 'Class 8-B', note: 'Link the visit to the student, so the child’s name shows with the record.' },
  { n: 'Prospective students', p: 'Campus tour with family', h: 'Mr. Bedi, counsellor', d: 'Admissions', note: 'Register the visit at reception and add the enquiry to the Admission CRM.' },
  { n: 'Admission enquiries', p: 'Fee structure for Class 6', h: 'Ms. Dutta, counsellor', d: 'Admissions', note: 'The counsellor knows the family has arrived before they reach the office.' },
  { n: 'Vendors and suppliers', p: 'Lab glassware delivery', h: 'Mr. Pillai, storekeeper', d: 'Stores', note: 'Entry and exit times help when a delivery is questioned later.' },
  { n: 'Service technicians', p: 'Repair of smart board, Room 12', h: 'Mr. Anand, IT', d: 'IT and maintenance', note: 'Set an expected exit time for work that should end before the last bell.' },
  { n: 'Official delegates', p: 'Affiliation inspection', h: 'Dr. Sen, principal', d: 'Principal’s office', note: 'A printed pass with the institution’s name and logo gives a proper welcome.' },
  { n: 'Interview candidates', p: 'Interview, physics lecturer', h: 'Ms. Iyer, HR', d: 'Human resources', note: 'HR accepts each candidate when the panel is ready.' },
  { n: 'Alumni', p: 'Collect transcript', h: 'Mr. George, registrar', d: 'Examination office', note: 'The purpose and department are on record, even for a short visit.' },
  { n: 'Guest lecturers', p: 'Seminar on renewable energy', h: 'Dr. Menon, HOD', d: 'Electrical engineering', note: 'The department’s own staff can be chosen as the host.' },
  { n: 'Institutional partners', p: 'Internship agreement', h: 'Ms. Kaur, placement officer', d: 'Placements', note: 'Meeting start and completion times are saved for later reference.' },
  { n: 'Other authorized guests', p: 'Sports day chief guest', h: 'Mr. Thomas, coordinator', d: 'Events', note: 'Use purpose and remarks for anything that does not fit a set category.' },
];
export const sampleVisits = [
  { no: 'VST-2026-000418', name: 'Meera K.', purpose: 'Admission enquiry', host: 'Mr. Bedi', status: 'Checked out', times: ['10:12', '10:20', '10:41', '10:46'] },
  { no: 'VST-2026-000417', name: 'Harpreet S.', purpose: 'Parent meeting', host: 'Ms. Rao', status: 'Inside', times: ['10:05', '10:18', null, null] },
  { no: 'VST-2026-000416', name: 'Dev Traders', purpose: 'Stationery delivery', host: 'Mr. Pillai', status: 'Checked out', times: ['9:48', '9:52', '10:02', '10:09'] },
  { no: 'VST-2026-000415', name: 'Anil V.', purpose: 'Interview, physics', host: 'Ms. Iyer', status: 'Waiting', times: ['9:40', null, null, null] },
  { no: 'VST-2026-000414', name: 'Farah N.', purpose: 'Sales visit', host: 'Mr. Khan', status: 'Declined', times: ['9:31', null, null, null] },
];

// ---- Roles -------------------------------------------------------------------
export const roles = [
  { id: 'desk', label: 'Front office', status: 'live', intro: 'Reception runs the whole visit from one screen on a computer, or checks visitors in from the staff app.', does: ['Register visitors and scan an ID', 'Choose the host and send the request', 'See who has accepted, declined or not replied', 'Print the visitor pass', 'Check visitors out or cancel an entry', 'Search past visits'] },
  { id: 'gate', label: 'Security staff', status: 'planned', intro: 'Today, gate staff who need visit details use a front-office account. A dedicated guard screen, with camera scanning, is planned.', does: ['Look up a visit by name or number (with front-office access)', 'Record check-out (with front-office access)', 'Record exit and return on gate passes (with front-office access)', 'Scan a printed QR pass (planned)'] },
  { id: 'host', label: 'Host, teacher or employee', status: 'live', intro: 'Hosts see only the visitors who came to meet them, on the web or in the staff app.', does: ['Get a push notification', 'Read the visitor’s name and purpose', 'Accept or decline', 'Start and complete the meeting', 'Look back at their own visitors'] },
  { id: 'admin', label: 'Principal or administrator', status: 'live', intro: 'Administrator accounts see all visits for the campuses they are allowed to manage.', does: ['Open every visit and its status', 'Work with one campus or all of them', 'Decide who has front-office access', 'Open an ID photo while it is kept', 'See charts by department and hour (planned)'] },
];

// ---- Comparison, gate pass, links, FAQ ---------------------------------------
export const comparison = [
  ['Registration', 'Handwritten in a register', 'Entered once, with a visit number and arrival time'],
  ['Identity details', 'Copied by hand', 'Read from a photo in the staff app, then checked by staff'],
  ['Reaching the host', 'Phone calls and a runner', 'A notification the host can accept or decline'],
  ['Visitor pass', 'Handwritten slip', 'Printable pass with your institution’s name and logo'],
  ['Entry and exit', 'Times filled in later, or missed', 'Times saved as each step happens'],
  ['Finding an old visit', 'Turning pages', 'Search by name, phone, purpose or host'],
  ['Management overview', 'Counting entries by hand', 'Live status list and front-office dashboard, with charts planned'],
  ['Other departments', 'Separate registers', 'Staff, students, enquiries and gate passes in one ERP'],
];
export const passCompare = [
  ['Who it is for', 'Someone coming in from outside', 'A student or staff member leaving during the day'],
  ['Direction', 'In, then out', 'Out, then back in'],
  ['Who decides', 'The person being visited', 'The office that issues the pass'],
  ['Statuses', 'Checked in, Inside, Checked out, Cancelled', 'Issued, Out, In, Cancelled'],
  ['Number', 'VST-2026-000418', 'GP-2026-000107'],
];
export const gateFeatures = [
  ['Passes for students, staff and visitors', 'live'], ['Exit and return times', 'live'], ['Printable gate pass', 'live'], ['Cancellation with a reason', 'live'], ['Searchable movement records', 'live'],
  ['Unique QR token for each pass', 'live'], ['QR scanning at the gate', 'planned'],
];
export const related = [
  ['/admission-crm', 'Admission CRM', 'Enquiries, counsellors and follow-ups'],
  ['/modules/gate-pass', 'Gate Pass Management', 'Student and staff exit and return'],
  ['/roles/front-office', 'Front office management', 'The reception team’s full workspace'],
  ['/roles/security', 'Security and gate operations', 'How gate staff work with the ERP'],
  ['/school-management-system', 'School Management System', 'All the connected school modules'],
  ['/college-erp', 'College Management System', 'For colleges and universities'],
  ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Staff, student and parent apps in your name'],
];
export const faqs = [
  { q: 'What is a school visitor management system?', a: 'It is software that records every visitor to a school: who they are, why they came, whom they met, and when they arrived and left. It replaces the paper register, and staff can search it later. EduBridge Visitor Management is one module of EduBridge ERP and works for colleges and universities too.' },
  { q: 'How does digital visitor registration work?', a: 'Reception enters the visitor’s name, phone number and purpose and chooses the person to meet. In the staff app, reception can also photograph an ID so the details are filled in automatically. EduBridge then gives the visit a number, saves the arrival time and notifies the host.' },
  { q: 'Can visitors receive QR-based entry passes?', a: 'Today visitors can be given a printable PDF pass with a unique visit number. EduBridge also creates a unique QR token for every visit. Printing that QR code on the pass and scanning it with a camera at the gate are planned, so ask us about the current status in your demo.' },
  { q: 'What happens when a host declines a visitor?', a: 'The visit is cancelled, and the decision is saved with its date and time. Reception sees the answer against the visit.' },
  { q: 'Can a closed visit be changed later?', a: 'No. Once a visit is checked out or cancelled, its details stay as they are.' },
  { q: 'Can teachers approve visitor requests from their phones?', a: 'Yes. The teacher gets a push notification in the EduBridge staff app, opens My Visitors, and taps Accept or Decline. The same list is available in a web browser. Teachers can also record when the meeting starts and ends.' },
  { q: 'Can EduBridge scan visitor identity documents?', a: 'Yes, in the staff app. Reception photographs the ID, and an AI service connected to the ERP reads the name, document type, number and address. A staff member must check the result, because AI can misread a worn or unclear document. On the web screen, ID details are typed in.' },
  { q: 'Can the system track visitor entry and exit?', a: 'Yes. Check-in, host decision, meeting start, meeting completion and check-out are saved with the date and time. It records what staff enter at each step. It does not track a visitor’s location on campus.' },
  { q: 'Is it suitable for colleges and universities?', a: 'Yes. Departments, staff members and campuses come from your ERP, so a visitor can be sent to an HOD, the registrar, the placement office or the accounts office.' },
  { q: 'Can multiple campuses be managed centrally?', a: 'Yes. Each visit belongs to a campus. Staff work with the branches assigned to them, and authorized administrators can see all campuses together. A side-by-side comparison report is planned.' },
  { q: 'Does it integrate with the Admissions CRM?', a: 'Both are part of EduBridge, and the front-office dashboard shows visitors and enquiries together. Reception can record a walk-in family as an enquiry and assign a counsellor. Linking a visit to its enquiry automatically is planned.' },
  { q: 'Can visitor reports be downloaded?', a: 'You can download a PDF for any single visit. Exporting a full list to Excel or PDF, and trend charts, are planned.' },
  { q: 'How is visitor information protected?', a: 'Access depends on the user’s role and campus. Hosts see only their own visitors, with the ID number masked to its last four characters. Only front-office and administrator accounts can open an ID photo, and the photo is deleted automatically after 30 days. Your institution should still tell visitors what it collects and why.' },
  { q: 'How can an institution request a demo?', a: 'Use the Book a Free Live Demo button on this page or the contact page. Tell us how many campuses and entry gates you have, and we will show the workflow with sample data.' },
];
