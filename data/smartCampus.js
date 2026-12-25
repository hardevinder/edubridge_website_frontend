// Copy for /smart-campus. Status was checked against the ERP code on 2026-12-24.
// 'live'   = working in EduBridge today.
// 'scoped' = QR student identity and the cashless canteen: delivered as a scoped implementation, confirmed with the institution.
// Scoped items must stay out of the structured data. When one goes live, change its status here and check the FAQs.

export const scopedLine = 'Delivered as a scoped implementation, confirmed with your institution.';

// Section navigation: [anchor, name, status, one line]
export const capabilities = [
  ['student-360', 'Smart Student 360°', 'live', 'Fees, attendance, marks, health, documents and remarks on one read-only timeline.'],
  ['departments', 'Department-Wise Student Information Access', 'live', 'Each department opens the part of the record its work needs.'],
  ['remarks', 'Digital Teacher Remarks', 'live', 'Dated, categorised observations, shared with parents when the teacher chooses.'],
  ['apps', 'Integrated Parent and Staff Mobile Applications', 'live', 'The same records, on the phones families and staff already carry.'],
  ['qr-identity', 'Intelligent QR Student Identity', 'scoped', 'A code on the student’s ID card that opens the right view for the right person.'],
  ['canteen', 'Cashless Canteen Management', 'scoped', 'Prepaid balances, itemised purchases and daily closing, without cash at the counter.'],
];

export const definition = [
  'EduBridge Smart Campus is the connected student experience within EduBridge ERP. It brings a student’s record, the staff who support them and the family at home onto one system, with access decided by role.',
  'Teachers write a remark, accounts records a payment and the transport team marks boarding. Each does it in their own workspace, and the student’s record stays whole.',
];

// The hero demo: one sample student, seen by each department.
export const student = { name: 'Aarav Sharma', cls: 'Class 8 - B', adm: '2019/045', initials: 'AS' };
export const lenses = [
  { id: 'teacher', label: 'Class teacher', status: 'live', rows: [['Attendance this month', '94%'], ['Unit Test 3, Mathematics', '41 / 50'], ['Latest observation', 'Led his group calmly in the lab']], hidden: 'Accounts ledger, other classes' },
  { id: 'principal', label: 'Principal', status: 'live', rows: [['Student 360° timeline', 'Admission to today'], ['Needs attention', '2 absences, 1 late submission'], ['Recognition', 'Star of the week']], hidden: 'Nothing can be edited from this view' },
  { id: 'accounts', label: 'Accounts', status: 'live', rows: [['Term 3 fees', '₹8,500 due'], ['Last receipt', '₹8,500, 4 October'], ['Transport fee', 'Paid']], hidden: 'Teacher observations' },
  { id: 'library', label: 'Library', status: 'live', rows: [['Books on loan', '1'], ['Due back', '19 December'], ['Borrower', 'Class 8 - B, roll 12']], hidden: 'Marks, fee collection' },
  { id: 'canteen', label: 'Canteen', status: 'scoped', rows: [['Canteen balance', '₹500'], ['Daily limit', '₹150'], ['Spent today', '₹0']], hidden: 'Marks, fees, health record' },
];

export const student360Points = [
  ['Ten areas of school life', 'Academics, attendance, wellbeing, health, documents, recognition, discipline, transport, activities and the student’s journey.'],
  ['From admission to today', 'Filter by area or date, search for an event, and see what needs attention first.'],
  ['Read only by design', 'Opening a student never changes a record. Corrections are made in the module that owns them.'],
  ['Opened by leadership', 'Principals, administrators and coordinators can open the full timeline.'],
];

// [department, what they work with, what stays out of view, status]
export const departments = [
  ['Principal and coordinators', 'The full Student 360° timeline, read only', 'Editing from the timeline', 'live'],
  ['Teachers', 'Students in their assigned classes: attendance, marks, diary and observations', 'The school-wide student timeline', 'live'],
  ['Accounts', 'Fee structure, dues, payments and receipts', 'The school-wide student timeline', 'live'],
  ['Library', 'Borrowers, books on loan and returns', 'Fee collection and the student timeline', 'live'],
  ['Transport', 'Route assignment and boarding attendance', 'Fee collection and the student timeline', 'live'],
  ['Health staff', 'Health profile, measurements and screenings', 'The school-wide student timeline', 'live'],
  ['Parents', 'Their own child, and the observations staff choose to share', 'Every other student', 'live'],
  ['Canteen operator', 'Name, photo, class, balance and spending limit', 'Marks, fees and health', 'scoped'],
];

export const remarkSteps = [
  ['Only their own students', 'A teacher can record observations for the classes and sections assigned to them.'],
  ['A category and a tone', 'Positive, neutral, developmental or concern, so a pattern is easy to see later.'],
  ['Private unless shared', 'An observation stays with staff until someone chooses to show it to the student and parent.'],
  ['Corrections are controlled', 'Teachers can edit for 48 hours. After that, the class in-charge or an administrator makes the correction.'],
];
export const samples = [
  { tone: 'Positive', category: 'Teamwork', text: 'Led his group calmly during the lab activity and made sure everyone had a turn.' },
  { tone: 'Developmental', category: 'Academic Progress', text: 'Understands fractions well. Needs regular practice with word problems.' },
  { tone: 'Concern', category: 'Concern / Support Needed', text: 'Late to the first period three times this month. Bus delay reported.' },
];

export const parentApp = ['Attendance, diary and circulars', 'Fees, online payment and receipts', 'Results and report cards', 'Transport and live bus tracking', 'Observations shared by teachers'];
export const staffApp = ['Attendance, diary and marks entry', 'Student observations', 'Timetable and substitutions', 'Leave requests and approvals', 'Dashboards for each role'];

export const qrPoints = [
  ['No personal data in the code', 'The code is only a reference. Name, marks, fees and health details are never printed inside it.'],
  ['Sign in first', 'A scan by someone who is not signed in shows no student information.'],
  ['The role decides the view', 'The same card opens fees for accounts and academics for a class teacher.'],
  ['Lost card, new code', 'The old code is switched off and a new card issued. The student’s record is untouched.'],
];
export const canteenPoints = [
  ['Top up in advance', 'Families add money to a balance used only in the school canteen, kept apart from tuition fees.'],
  ['Limits that hold', 'A purchase over the balance or the daily limit is declined, and nothing is deducted.'],
  ['Itemised for parents', 'Each purchase shows the items, the amount and what is left.'],
  ['Closing that adds up', 'Accounts compares top-ups, sales and refunds at the end of the day.'],
];
export const menu = [['Sandwich', 40], ['Fresh juice', 30], ['Idli plate', 35], ['Fruit bowl', 45]];
export const wallet = { balance: 500, limit: 150 };

export const scopeItems = [
  ['Card and scanning', 'Card design, how codes are printed, and which phones or scanners staff will use.'],
  ['Access policy', 'Which roles may scan, and exactly which fields each one sees.'],
  ['Canteen rules', 'Top-up methods, daily limits, menu, refunds and who closes the day.'],
  ['Rollout', 'A first class or wing, staff training and written sign-off before the whole campus.'],
];

// scoped: true keeps an answer out of the FAQPage structured data.
export const faqs = [
  { q: 'What is EduBridge Smart Campus?', a: 'It is the connected student experience within EduBridge ERP. Smart Student 360°, department-wise access, digital teacher remarks and the parent and staff apps all work from the same student record.' },
  { q: 'Which parts are available now?', scoped: true, a: 'Smart Student 360°, department-wise access, digital teacher remarks and the parent and staff mobile apps work in EduBridge today. QR student identity and the cashless canteen are delivered as a scoped implementation, confirmed with your institution.' },
  { q: 'What does “scoped implementation” mean?', scoped: true, a: 'It means the feature is not switched on with a standard EduBridge setup. We agree the cards, devices, access rules, canteen policy, timeline and cost with you in writing before work starts.' },
  { q: 'Can every teacher see everything about a student?', a: 'No. Teachers work with the classes and sections assigned to them. The full Student 360° timeline opens only for principals, administrators and coordinators.' },
  { q: 'Do parents see every teacher remark?', a: 'No. An observation is private to staff by default. It appears to the student and parent only when staff choose to share it.' },
  { q: 'Would the QR code contain student data?', scoped: true, a: 'No. The code is designed as a reference only. Student information appears after an authorised person signs in, and only the fields their role allows.' },
  { q: 'Can the canteen balance be used to pay school fees?', scoped: true, a: 'No. The canteen balance is designed to stay separate from tuition and transport fees, so the two are never mixed in your accounts.' },
  { q: 'Is Smart Campus suitable for colleges?', a: 'Yes. EduBridge ERP has a college edition with its own Student 360° view. Tell us you are a college when you book the demo, so we show you the right screens.' },
  { q: 'Do we need to replace our current EduBridge setup?', a: 'No. Smart Campus uses the students, staff, classes and roles already in your EduBridge ERP.' },
];

export const related = [
  ['/student-360-view', 'Student 360° View', 'The complete timeline in detail'],
  ['/modules/student-id-cards', 'Student ID Cards', 'Templates, previews and bulk PDFs'],
  ['/branded-mobile-apps-for-schools-colleges', 'Branded Mobile Apps', 'Your school’s name and logo'],
  ['/school-fee-management-software', 'Fee Management', 'Dues, payments and receipts'],
  ['/visitor-management', 'Visitor Management', 'Who is on campus, and why'],
  ['/health-physical-education-software', 'Health & Physical Education', 'Growth, screenings and fitness'],
];
