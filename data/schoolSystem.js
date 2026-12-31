// Content for /school-management-system (pillar guide + interactive showcase).
//
// Facts were checked on 2026-12-23 against data/moduleCatalog.js, data/roleCatalog.js, the School ERP
// brochure and the ERP code. Rules for editing:
//  - Every dashboard figure and name is fictional sample data.
//  - "AI" is used only where a model is called (drafting, scanning, evaluation, assistant). Seating,
//    substitution and duty suggestions follow written rules, so they are listed under `smartRules`.
//  - Chatbot-to-CRM lead sync is still in development; the student AI assistant is not live yet.

export const sections = [
  ['what-is', 'The basics'],
  ['connected', 'Departments'],
  ['school-day', 'School day'],
  ['ai', 'AI'],
  ['modules', '108 modules'],
  ['examinations', 'Exams'],
  ['fees', 'Fees'],
  ['transport', 'Transport'],
  ['roles', 'Roles'],
  ['videos', 'Videos'],
  ['faq', 'FAQ'],
];

export const heroFacts = [
  ['108', 'connected modules'],
  ['18', 'role-based workspaces'],
  ['ERP + LMS', 'on one set of records'],
  ['Web, Android, iOS', 'with apps in your school’s name'],
  ['Many campuses', 'one management view'],
];

// Widget shapes are documented in components/school-system/Widget.jsx.
export const commandViews = [
  {
    id: 'overview', label: 'Overview', heading: 'Good morning, Principal',
    widgets: [
      { type: 'kpis', wide: true, items: [['Students present', '94.2%', '1,735 of 1,842'], ['Staff present', '86 / 91', '5 on approved leave'], ['Fees collected today', '₹3,42,500', '86 receipts'], ['Buses on road', '12 / 14', '2 at school']] },
      { type: 'bars', title: 'Attendance this week', unit: '%', min: 80, data: [['Mon', 92], ['Tue', 95], ['Wed', 91], ['Thu', 96], ['Fri', 94], ['Sat', 89]] },
      { type: 'progress', title: 'Syllabus covered', rows: [['Class 10 Science', 86], ['Class 9 Maths', 71], ['Class 8 English', 78], ['Class 7 Hindi', 64]] },
      { type: 'insight', wide: true, title: 'AI insight', text: 'Attendance in Class 9-B has dipped three days in a row. Suggested next step: ask the class in-charge to call the families of four students.' },
    ],
  },
  {
    id: 'academics', label: 'Academics', heading: 'Academic progress, Term 2',
    widgets: [
      { type: 'line', title: 'School average by exam', labels: ['PT 1', 'PT 2', 'Half-yearly', 'PT 3'], data: [68, 72, 71, 77] },
      { type: 'bars', title: 'Class average', unit: '%', min: 50, data: [['VI', 84], ['VII', 72], ['VIII', 79], ['IX', 76], ['X', 81]] },
      { type: 'list', wide: true, title: 'Needs a look', rows: [['Class 8', 'Social Science average is 66%, lowest of six subjects'], ['Class 7', 'Hindi syllabus is two weeks behind plan'], ['Lesson plans', '6 submitted plans are waiting for HOD review']] },
    ],
  },
  {
    id: 'fees', label: 'Fees', heading: 'Fee position, session 2026–27',
    widgets: [
      { type: 'kpis', wide: true, items: [['Expected', '₹52.4 L', 'Full session'], ['Collected', '₹31.9 L', '60.8%'], ['Pending', '₹20.5 L', '5 class groups'], ['Overdue', '₹4.6 L', '212 students']] },
      { type: 'bars', title: 'Collection by month (₹ lakh)', data: [['Jul', 4.2], ['Aug', 5.2], ['Sep', 3.8], ['Oct', 5.9], ['Nov', 3.7], ['Dec', 6.1]] },
      { type: 'progress', title: 'How families paid', rows: [['Online gateway', 46], ['UPI at counter', 27], ['Cash', 17], ['Cheque or DD', 10]] },
    ],
  },
  {
    id: 'exams', label: 'Exams', heading: 'Half-yearly examination',
    widgets: [
      { type: 'progress', title: 'Marks entry', rows: [['Class 9', 92], ['Class 10', 81], ['Class 11', 66], ['Class 12', 74]] },
      { type: 'list', title: 'Today in the exam cell', rows: [['9:30', '18 halls open, 18 invigilators confirmed'], ['12:45', '312 of 320 scripts received'], ['2:10', 'English bundles sent to evaluators']] },
      { type: 'table', wide: true, title: 'Halls', cols: ['Hall', 'Seated', 'Absent', 'Scripts'], rows: [['Room 12', '40', '1', '39 received'], ['Room 14', '36', '0', '36 received'], ['Lab 2', '28', '2', 'Counting']] },
    ],
  },
  {
    id: 'transport', label: 'Transport', heading: 'Morning routes',
    widgets: [
      { type: 'stops', title: 'Bus 7, Route 3', rows: [['City Park', '7:12', 'done'], ['Model Town', '7:21', 'done'], ['Lake View', '7:34', 'now'], ['School', '7:55', 'next']] },
      { type: 'list', title: 'Fleet', rows: [['Bus 4', 'On time, 31 on board'], ['Bus 7', 'Moving, 6 min to Lake View'], ['Bus 9', 'Running 8 min late, families alerted']] },
      { type: 'kpis', wide: true, items: [['Students on board', '418', 'of 447 expected'], ['On-time trips', '92%', 'this week'], ['Papers expiring', '2', 'within 30 days']] },
    ],
  },
];

export const approvals = [
  ['Leave request', 'Science department, 2 days'],
  ['Sibling concession', 'Class 4, 10% on tuition'],
  ['Syllabus breakup', 'Class 9 Maths, Term 3'],
];

export const liveFeed = [
  ['8:02', 'Class 7-A attendance marked, 1 absent'],
  ['8:14', 'Bus 7 reached school, 38 students'],
  ['8:31', 'Substitute assigned for 8-A, period 4'],
  ['8:47', 'Fee receipt issued, ₹12,500 online'],
  ['9:05', 'Annual Sports Day circular opened by 78%'],
  ['9:20', 'New enquiry from the website, Class 6'],
];

export const erpVsLms = [
  ['Main job', 'Runs the school: people, money, records, operations', 'Runs learning: content, homework, tests, feedback'],
  ['Used most by', 'Office, accounts, HR, transport, exam cell, principal', 'Teachers, students, HODs, academic coordinators'],
  ['Typical records', 'Admissions, fees, attendance, payroll, report cards', 'Lesson plans, assignments, submissions, online tests'],
  ['When they are separate', 'Class lists and marks are copied into the LMS', 'Test scores are copied back for report cards'],
  ['In EduBridge', 'One login and one set of classes, subjects and students', 'The LMS uses the same timetable, classes and marks'],
];

const role = (slug) => `/roles/${slug}`;

// `gives` = information this department passes on. Used to draw the links in the map.
export const departments = [
  { id: 'management', name: 'Management', job: 'Sees every campus and department in one place and follows up where a number looks wrong.', kpis: [['Campuses', '3'], ['Collection', '61%'], ['Staff present', '95%']], gives: [['principal', 'Targets and policies'], ['accounts', 'Fee structure approval']], does: ['Compare campuses, sessions and departments', 'Read exported PDF and Excel reports', 'Check teacher performance and fee position'], links: [[role('management'), 'Management workspace'], ['/institute-management', 'Multi-campus management']] },
  { id: 'principal', name: 'Principal', job: 'Starts the day with attendance, approvals and academic progress, then opens only what needs attention.', kpis: [['Approvals', '4'], ['Present', '94.2%'], ['Syllabus', '78%']], gives: [['coordinator', 'Approved plans'], ['hr', 'Leave decisions'], ['parents', 'Circulars']], does: ['Approve leave, syllabus and concessions', 'Ask the AI assistant about live school data', 'Review exams, health and staff duties'], links: [[role('principal'), 'Principal dashboard'], ['/student-360-view', 'Student 360° view']] },
  { id: 'coordinator', name: 'Academic coordinator', job: 'Keeps classes covered and the syllabus on schedule.', kpis: [['Teachers away', '3'], ['Periods covered', '11 / 11'], ['Plans due', '6']], gives: [['teachers', 'Timetable and substitutions'], ['examination', 'Syllabus covered'], ['principal', 'Academic progress']], does: ['Build class and teacher timetables', 'Assign substitutes with reasons shown', 'Return or approve syllabus breakups'], links: [[role('coordinator'), 'Coordinator workspace'], ['/school-timetable-software', 'School timetable software'], ['/teacher-substitution-management-software', 'Teacher substitution']] },
  { id: 'hod', name: 'HOD', job: 'Runs a department: its teachers, tasks, stock, events and annual report.', kpis: [['Members', '9'], ['Open tasks', '5'], ['Plans to review', '4']], gives: [['teachers', 'Lesson-plan feedback'], ['inventory', 'Stock requests'], ['principal', 'Department report']], does: ['Review lesson plans and syllabus progress', 'Assign tasks and event duties', 'Issue and collect department stock'], links: [[role('hod'), 'HOD management'], ['/school-task-management-software', 'Tasks and departments']] },
  { id: 'teachers', name: 'Teachers', job: 'Mark attendance, teach, set work and enter marks from a phone or a computer.', kpis: [['Periods today', '6'], ['To check', '23'], ['Attendance', 'Done']], gives: [['students', 'Assignments and diary'], ['examination', 'Marks'], ['parents', 'Attendance and remarks']], does: ['Mark attendance once for every report', 'Draft lesson plans and worksheets with AI', 'Collect submissions and enter marks'], links: [[role('teacher'), 'Teacher workspace'], ['/teacher-360-view', 'Teacher 360° view'], ['/school-attendance-management-software', 'Attendance software']] },
  { id: 'students', name: 'Students', job: 'Follow the timetable, submit work, take tests and check results.', kpis: [['Homework due', '3'], ['Attendance', '96%'], ['Last test', '87%']], gives: [['teachers', 'Submissions and answers'], ['library', 'Returned books']], does: ['Open study material and assignments', 'See date sheet, hall and seat', 'Ask assigned teachers in secure chat'], links: [[role('student-parent'), 'Student and parent workspace'], ['/lms', 'AI-powered LMS'], ['/secure-school-chat-app', 'Secure school chat']] },
  { id: 'parents', name: 'Parents', job: 'See attendance, homework, fees, bus and report cards in the school’s own app.', kpis: [['Child', 'Present'], ['Bus', '6 min'], ['Fees', 'Paid']], gives: [['accounts', 'Online payments'], ['teachers', 'Consent and PTM feedback']], does: ['Pay fees and download receipts', 'Track the assigned school bus', 'Answer consent requests without paper'], links: [['/parent-app-for-schools', 'Parent app for schools'], ['/school-communication-software', 'School communication']] },
  { id: 'examination', name: 'Examination', job: 'Plans exams, tracks every answer script and publishes results.', kpis: [['Halls', '18'], ['Marks entered', '78%'], ['Scripts back', '312']], gives: [['parents', 'Report cards'], ['teachers', 'Invigilation duties'], ['principal', 'Result analysis']], does: ['Set date sheets, halls and seats', 'Control who can enter which marks', 'Generate report cards in your format'], links: [['/school-examination-management-software', 'Examination management'], ['/custom-report-card-designer-school', 'Report card software']] },
  { id: 'accounts', name: 'Accounts', job: 'Collects fees online and at the counter into one ledger.', kpis: [['Today', '₹2.9 L'], ['Receipts', '142'], ['Overdue', '38']], gives: [['parents', 'Receipts and reminders'], ['management', 'Collection reports']], does: ['Set structures, concessions and late fees', 'Collect, cancel and restore with a record', 'Export day, class and fee-head reports'], links: [['/school-fee-management-software', 'Fee management software'], ['/modules/online-fee-payments', 'Online fee payments']] },
  { id: 'admissions', name: 'Admissions', job: 'Turns an enquiry into an admitted student without retyping the form.', kpis: [['Enquiries', '126'], ['Follow-ups', '31'], ['Admitted', '18']], gives: [['accounts', 'New fee ledgers'], ['teachers', 'New class lists'], ['management', 'Admission pipeline']], does: ['Capture website, QR, call and walk-in enquiries', 'Assign counsellors and follow-up dates', 'Run entrance assessments'], links: [['/admission-crm', 'Admissions CRM'], ['/school-admission-management-software', 'Admission management']] },
  { id: 'hr', name: 'HR', job: 'Keeps staff records, leave and payroll on one employee file.', kpis: [['On leave', '5'], ['Requests', '3'], ['Payroll', 'In review']], gives: [['coordinator', 'Who is absent today'], ['management', 'Staff strength']], does: ['Read app punches inside the campus radius', 'Approve leave and update balances', 'Run payroll with PF, ESI and TDS'], links: [['/school-hr-payroll-software', 'HR and payroll software'], ['/teacher-performance-appraisal-software', 'Teacher performance and appraisal']] },
  { id: 'transport', name: 'Transport', job: 'Runs routes, drivers and buses, and tells families where the bus is.', kpis: [['On road', '12 / 14'], ['On board', '418'], ['On time', '92%']], gives: [['parents', 'Live bus and pickup updates'], ['accounts', 'Transport fees']], does: ['Assign students to routes and stops', 'Follow live trips from driver phones', 'Record fuel, repairs and documents'], links: [['/school-college-transport-management-software', 'Transport management'], ['/modules/live-bus-tracking', 'Live bus tracking']] },
  { id: 'front-office', name: 'Front office', job: 'Receives visitors, enquiries and early-leave requests.', kpis: [['Visitors in', '4'], ['Gate passes', '7'], ['Enquiries', '5']], gives: [['admissions', 'Walk-in enquiries'], ['security', 'Approved gate passes']], does: ['Check visitors in with host approval', 'Create and print gate passes', 'Print certificates and ID cards'], links: [['/visitor-management', 'Visitor management'], ['/school-certificate-generation-software', 'Certificates and TC']] },
  { id: 'library', name: 'Library', job: 'Knows where every copy of every book is.', kpis: [['Issued today', '46'], ['Overdue', '12'], ['Titles', '6,480']], gives: [['students', 'My Library history'], ['teachers', 'Issued books']], does: ['Issue and return by borrower search', 'Track copies and lost books', 'Show each member their own history'], links: [[role('library'), 'Librarian workspace'], ['/library', 'Library management']] },
  { id: 'inventory', name: 'Inventory', job: 'Tracks stock across the store, labs, departments and classrooms.', kpis: [['Items', '412'], ['Low stock', '7'], ['Returns due', '9']], gives: [['hod', 'Issued items'], ['management', 'Stock reports']], does: ['Receive stock with vendor and bill', 'Issue, transfer and take returns', 'See who holds which item'], links: [['/school-college-inventory-management-software', 'Inventory management'], ['/school-laboratory-inventory-management-software', 'Laboratory inventory']] },
  { id: 'security', name: 'Security', job: 'Checks who may enter and who may leave.', kpis: [['Passes verified', '7'], ['Out now', '3'], ['Visitors out', '11']], gives: [['front-office', 'Entry and exit times']], does: ['Look up the gate pass', 'Record out and in movement', 'Check visitors out'], links: [[role('security'), 'Security workspace'], ['/modules/gate-pass', 'Gate pass management']] },
  { id: 'health', name: 'Health and PE', job: 'Keeps growth records, screenings and sports participation with the student record.', kpis: [['Screened', '312'], ['Follow-ups', '4'], ['Activities', '9']], gives: [['parents', 'Health card view'], ['principal', 'Wellness summary']], does: ['Record measurements and screenings', 'Verify entries before sharing', 'Keep activity rosters and participation'], links: [['/health-physical-education-software', 'Health and PE software'], [role('health-staff'), 'Health staff workspace']] },
];

export const schoolDay = [
  { time: '7:00 AM', sun: 4, title: 'The buses leave', events: [['Driver', 'Starts the trip in the driver app. Its GPS shares the location while the trip runs.'], ['Parents', 'See their own child’s bus and get an alert before it reaches the stop.'], ['Conductor', 'Marks pickup attendance stop by stop.']], widget: { type: 'stops', title: 'Bus 7, morning pickup', rows: [['City Park', '7:12', 'done'], ['Model Town', '7:21', 'now'], ['Lake View', '7:34', 'next'], ['School', '7:55', 'next']] }, app: ['Parent app', 'Bus 7 is about 6 minutes from Lake View'], links: [['/modules/live-bus-tracking', 'Live bus tracking'], ['/modules/transport-attendance', 'Transport attendance']] },
  { time: '8:00 AM', sun: 16, title: 'Attendance, once', events: [['Teachers', 'Mark the class on a phone. The register and reports fill themselves.'], ['Principal', 'Sees attendance by class as it comes in.'], ['Coordinator', 'Sees which periods need a substitute today.']], widget: { type: 'progress', title: 'Classes marked', rows: [['Primary', 100], ['Middle', 92], ['Senior', 75]] }, app: ['Parent app', 'Ishaan is marked absent today'], links: [['/school-attendance-management-software', 'Attendance software'], ['/teacher-substitution-management-software', 'Teacher substitution']] },
  { time: '9:00 AM', sun: 30, title: 'Lessons begin', events: [['Teachers', 'Open today’s timetable with the lesson plan and syllabus topic.'], ['Substitute', 'Gets the class, period and the regular teacher’s lesson plan.'], ['Principal', 'Sees which period is running in each class.']], widget: { type: 'table', title: 'Period 2, running now', cols: ['Class', 'Subject', 'Teacher'], rows: [['8-A', 'Maths', 'Ms. Iyer'], ['8-B', 'Science', 'Mr. Das'], ['9-A', 'English', 'Ms. Rao (sub)']] }, app: ['Teacher app', 'Substitution: 9-A, period 2, Room 21'], links: [['/school-timetable-software', 'School timetable software'], ['/ai-lesson-plan-generator-school', 'AI lesson plans']] },
  { time: '11:00 AM', sun: 48, title: 'Work goes out', events: [['Students', 'Receive the assignment, worksheet and due date.'], ['Teachers', 'See who has submitted and who has not.'], ['Coordinator', 'Checks syllabus progress against the plan.']], widget: { type: 'progress', title: 'Submissions, 8-B Science', rows: [['Photosynthesis worksheet', 88], ['Lab record', 62], ['Unit 3 online test', 97]] }, app: ['Student app', 'New assignment: Photosynthesis, due Friday'], links: [['/lms', 'AI-powered LMS'], ['/modules/digital-diary', 'Digital diary']] },
  { time: '12:00 PM', sun: 58, title: 'The fee counter is busy', events: [['Accounts', 'Collects at the counter while online payments post to the same ledger.'], ['Parents', 'Get a receipt in the app.'], ['Management', 'Sees the day’s collection and who is overdue.']], widget: { type: 'kpis', items: [['Collected', '₹1,86,000', 'since 9 AM'], ['Online', '61%', 'of receipts'], ['Overdue', '38', 'students']] }, app: ['Parent app', 'Receipt ready: ₹12,500 for Term 2'], links: [['/school-fee-management-software', 'Fee management software']] },
  { time: '2:00 PM', sun: 76, title: 'Everyone gets home', events: [['Driver', 'Opens the drop list for the afternoon trip.'], ['Parents', 'See when the bus leaves and when the child is dropped.'], ['Transport head', 'Watches late buses and sends a delay alert.']], widget: { type: 'list', title: 'Afternoon fleet', rows: [['Bus 4', 'Left school, 31 on board'], ['Bus 7', 'Left school, 38 on board'], ['Bus 9', '8 min late, families alerted']] }, app: ['Parent app', 'Aarav was dropped at Lake View, 2:41 PM'], links: [['/school-college-transport-management-software', 'Transport management']] },
  { time: '4:00 PM', sun: 90, title: 'Marks and feedback', events: [['Teachers', 'Review AI-suggested marks on scanned answer sheets, then approve them.'], ['Students', 'See question-wise feedback after approval.'], ['HOD', 'Spots the topic most of the class got wrong.']], widget: { type: 'bars', title: 'Unit test, by topic (%)', data: [['Light', 81], ['Acids', 74], ['Cells', 69], ['Force', 52]] }, app: ['Teacher app', '32 answer sheets are ready for your review'], links: [['/ai-assessment-evaluation-school', 'Smart assessments'], ['/exam-result-analysis-software', 'Exam result analysis']] },
  { time: '5:00 PM', sun: 97, title: 'The principal closes the day', events: [['Principal', 'Clears approvals and reads the day’s summary.'], ['AI assistant', 'Answers “What needs my attention?” from live school data.'], ['Management', 'Gets academic, fee and operations reports without asking each office.']], widget: { type: 'list', title: 'Day summary', rows: [['Attendance', '94.2%, up from last week'], ['Fees', '₹3,42,500 collected'], ['Follow up', 'Class 9-B attendance, Bus 9 delay']] }, app: ['Principal app', '4 approvals are waiting for you'], links: [['/roles/principal', 'Principal dashboard'], ['/modules/ai-assistant', 'AI assistant']] },
];

export const flows = [
  { id: 'admission', name: 'Admission to graduation', saves: 'The family fills in one form. Class lists, fee ledger, report cards and the transfer certificate all read from it.', steps: [['Enquiry', 'Source, class and parent contact are saved.'], ['Admission', 'The applicant becomes a student with one click.'], ['Student profile', 'Guardians, documents, class and roll number.'], ['Academics', 'Timetable, attendance and assignments attach to the profile.'], ['Examinations', 'Marks and report cards join the history.'], ['Promotion', 'Bulk promotion moves the class to a new session.'], ['Certificates', 'TC and bonafide fill in from the record.']], href: '/student-information-system-school', label: 'Student information system' },
  { id: 'leave', name: 'Teacher leave to substitution', saves: 'Nobody phones around the staffroom. Leave, timetable and free teachers are in one system.', steps: [['Leave request', 'Applied from the staff app.'], ['Approval', 'The approver sees the balance and decides.'], ['Availability', 'Free teachers are checked for that period.'], ['Substitution', 'The coordinator confirms a suggested teacher.'], ['Notification', 'The substitute gets the class, period and lesson plan.']], href: '/teacher-substitution-management-software', label: 'Substitution management' },
  { id: 'exam', name: 'Examination to parent', saves: 'Marks are entered once by the subject teacher. Nobody types a report card.', steps: [['Exam planning', 'Scheme, date sheet, halls and duties.'], ['Marks', 'Teachers enter only their own subjects.'], ['Results', 'Totals, grades and remarks are calculated.'], ['Report card', 'Generated in the school’s own format.'], ['Publication', 'Authorised staff decide when it goes out.'], ['Parent app', 'The family opens the PDF.']], href: '/school-examination-management-software', label: 'Examination management' },
  { id: 'fee', name: 'Fee collection', saves: 'Counter and online payments land in the same ledger, so there is no second list to match at the end of the day.', steps: [['Fee structure', 'Heads, instalments and late fees by class.'], ['Student ledger', 'Concessions and transport fee added.'], ['Payment', 'Counter, UPI or gateway.'], ['Receipt', 'Issued and shown in the app.'], ['Reports', 'Day, class and fee-head reports update.'], ['Management', 'Collected and overdue on the dashboard.']], href: '/school-fee-management-software', label: 'Fee management' },
  { id: 'transport', name: 'Transport', saves: 'Families check the app instead of calling the office to ask where the bus is.', steps: [['Route', 'Students are assigned to a bus and stop.'], ['Driver trip', 'The driver starts the trip on a phone.'], ['GPS location', 'Shared only while the trip is running.'], ['Pickup and drop', 'Attendance is marked on the bus.'], ['Parent update', 'Arrival and delay alerts reach the family.']], href: '/school-college-transport-management-software', label: 'Transport management' },
];

export const aiGroups = [
  { id: 'teachers', name: 'Teachers', items: [
    ['Lesson plans', 'A first draft from the class, subject and syllabus topic.', '/ai-lesson-plan-generator-school'],
    ['Worksheets', 'Practice and remedial sheets for a topic.', '/ai-worksheet-generator-school'],
    ['Question papers', 'Questions that follow your blueprint, with an answer key.', '/ai-question-paper-generator-school'],
    ['Tests, online or on paper', 'Built from syllabus topics and your marking criteria.', '/ai-assessment-evaluation-school'],
    ['Answer-sheet evaluation', 'Scanned sheets come back with suggested marks and a reason for each.', '/ai-assessment-evaluation-school'],
    ['Teacher assistant', 'One place to plan, create and assess.', '/ai-teacher-assistant-school'],
  ] },
  { id: 'academic', name: 'Academic heads', items: [
    ['Syllabus breakup', 'Month-wise and topic-wise plans to review and assign.', '/ai-syllabus-breakup-school'],
    ['Lesson-plan feedback', 'Suggested remarks on submitted plans.', '/ai-lesson-plan-generator-school'],
    ['Improvement plans', 'Suggested next steps after a lesson plan is evaluated.', '/ai-lesson-plan-generator-school'],
    ['Learning gaps', 'Topic-wise results show what a class has not understood.', '/exam-result-analysis-software'],
  ] },
  { id: 'exam', name: 'Exam department', items: [
    ['QuestionForge AI', 'Prepare question papers from your own material.', '/questionforge'],
    ['Marks register scan', 'Photograph a handwritten register. Check the marks, then save.', '/school-exam-marks-entry-software'],
    ['Result summaries', 'A written summary beside the charts.', '/exam-result-analysis-software'],
    ['Calendar import', 'Exam and event dates read from your calendar document.', '/modules/academic-calendar'],
  ] },
  { id: 'principal', name: 'Principals', items: [
    ['Ask your school', 'Questions about attendance, staff, fees and exams, answered from live ERP data with the evidence shown.', '/modules/ai-assistant'],
    ['Teacher performance insight', 'A written reading of the scores. It cannot change a score.', '/teacher-performance-appraisal-software'],
    ['PTM feedback', 'Scanned feedback forms are read into the ERP.', '/parent-teacher-meeting-management-software'],
    ['Transport summary', 'A daily note on late and on-time buses.', '/school-college-transport-management-software'],
  ] },
  { id: 'admissions', name: 'Admissions', items: [
    ['Website chatbot', 'Answers parents day and night, takes enquiry details and calls in your staff.', '/ai-chatbot'],
    ['Entrance tests', 'Questions from your admission syllabus.', '/ai-entrance-exam-software'],
    ['SmartScan in FieldPro', 'Field staff photograph a register. Records are extracted for a manager to verify.', '/fieldpro'],
    ['Admission advisor', 'Suggestions inside the CRM on which enquiries to act on.', '/admission-crm'],
  ] },
];

// Real automation, but driven by written rules rather than a model.
export const smartRules = [
  ['Exam seating plans', 'Capacity, class mix and neighbour rules', '/exam-seating-plan-software'],
  ['Invigilator suggestions', 'Own-subject and duty-count rules, enabled at setup', '/exam-invigilation-management-software'],
  ['Substitute suggestions', 'Subject match, free periods and workload', '/teacher-substitution-management-software'],
  ['Fee dues and late fees', 'Your structure and due dates', '/school-fee-management-software'],
];

// Prewritten sample drafts for the lesson-plan demo. Nothing is sent to a model from this page.
export const lessonDrafts = [
  { cls: 'Class 6', subject: 'Science', topic: 'Separation of substances', aim: 'Students can choose a separation method for a mixture and say why it works.', open: 'Show a plate of mixed rice, dal and salt. Ask how each could be taken out.', work: 'Groups try handpicking, sieving and dissolving, and note which method suited which mixture.', check: 'Exit question: how would you get clean salt from muddy salt water?' },
  { cls: 'Class 6', subject: 'Maths', topic: 'Comparing fractions', aim: 'Students can compare two unlike fractions using a common denominator.', open: 'Fold two paper strips into 3 and 4 equal parts. Which part is bigger?', work: 'Solve six pairs, first with strips and then with common denominators.', check: 'Exit question: which is greater, 3/4 or 5/7? Show how you know.' },
  { cls: 'Class 9', subject: 'Science', topic: 'Newton’s first law', aim: 'Students can explain inertia using two examples from daily life.', open: 'Pull a card from under a coin on a glass. Ask why the coin drops straight down.', work: 'Pairs predict and test three situations, then write one line of reasoning for each.', check: 'Exit question: why do passengers lean forward when a bus stops?' },
  { cls: 'Class 9', subject: 'English', topic: 'Formal letter writing', aim: 'Students can write a complaint letter with a clear purpose and correct layout.', open: 'Read two short letters. Which one would get a reply, and why?', work: 'Label the parts of a letter, then draft one to the municipal office about a broken streetlight.', check: 'Swap letters and check them against a five-point list.' },
];

export const moduleGroups = [
  { id: 'leadership', name: 'Principal and management', blurb: 'One place to see the school, approve what is waiting and control who can do what.', slugs: ['institution-command-center', 'multi-campus-institute-management', 'multi-role-access-control', 'teacher-performance', 'action-inbox', 'report-builder', 'student-strength-projection', 'academic-year-session', 'user-account-provisioning', 'login-activity-tracking', 'staff-leadership'], pages: [['/roles/principal', 'Principal dashboard'], ['/teacher-360-view', 'Teacher 360° view'], ['/teacher-performance-appraisal-software', 'Teacher appraisal']] },
  { id: 'students', name: 'Student information', blurb: 'One profile per student, from admission form to transfer certificate.', slugs: ['student-information-system', 'student-360', 'student-promotion', 'student-activities-achievements', 'student-remarks', 'student-leadership', 'house-system', 'disciplinary-actions', 'anecdotal-records', 'daily-readiness', 'incharge-management'], pages: [['/student-360-view', 'Student 360° view'], ['/student-information-system-school', 'Student information system']] },
  { id: 'attendance', name: 'Attendance', blurb: 'Mark students, staff, bus and exam attendance once. Registers and percentages follow.', slugs: ['attendance-management', 'employee-attendance', 'holiday-teaching-days'], pages: [['/school-attendance-management-software', 'Attendance software'], ['/modules/transport-attendance', 'Bus attendance'], ['/exam-invigilation-management-software', 'Exam hall attendance']] },
  { id: 'timetable', name: 'Timetable', blurb: 'Class and teacher timetables with workload, clash suggestions and quick cover for absent teachers.', slugs: ['timetable', 'teacher-substitution', 'period-teaching-assignments', 'class-section-management', 'subject-management', 'academic-calendar'], pages: [['/school-timetable-software', 'School timetable software'], ['/teacher-substitution-management-software', 'Teacher substitution']] },
  { id: 'lms', name: 'LMS and academics', blurb: 'Plan, teach, set work and assess, using the same classes and subjects as the ERP.', slugs: ['lesson-plans', 'syllabus-monitoring', 'assignments', 'digital-diary', 'online-classes', 'smart-assessments', 'ai-assistant'], pages: [['/lms', 'AI-powered LMS'], ['/ai-syllabus-breakup-school', 'AI syllabus breakup'], ['/ai-worksheet-generator-school', 'AI worksheets']] },
  { id: 'exams', name: 'Examinations', blurb: 'Every step from exam scheme to report card, with a record of who did what.', slugs: ['exam-management', 'exam-date-sheet', 'exam-seating', 'invigilation', 'answer-scripts', 'marks-management', 'results-report-cards', 'co-scholastic', 'assessment-components', 'term-grade-schemes', 'roll-number-management', 'marks-access-tracking', 'report-card-designer', 'promotion-decisions'], pages: [['/school-examination-management-software', 'Examination management'], ['/custom-report-card-designer-school', 'Report card designer'], ['/exam-result-analysis-software', 'Result analysis']] },
  { id: 'admissions', name: 'Admissions', blurb: 'Enquiries, follow-ups, registration and entrance tests. FieldPro, the website chatbot and WhatsApp marketing are offered alongside the CRM.', slugs: ['admission-crm', 'registration-management', 'admission-types', 'admission-syllabus', 'entrance-assessment'], pages: [['/admission-crm', 'Admissions CRM'], ['/whatsapp-admission-marketing', 'WhatsApp admission marketing'], ['/ai-chatbot', 'AI website chatbot'], ['/fieldpro', 'EduBridge FieldPro']] },
  { id: 'fees', name: 'Fees and accounts', blurb: 'Structures, counter and online collection, concessions, dues and reports. It manages fees; it does not replace your accounting ledger.', slugs: ['fee-management', 'online-fee-payments', 'fee-reports', 'fee-master-setup', 'student-fee-structure', 'concession-management', 'opening-balances', 'cancelled-receipts', 'payment-gateway-settings', 'transaction-modes', 'fee-certificate', 'expense-management', 'school-bank-accounts', 'accounts-mobile'], pages: [['/school-fee-management-software', 'Fee management software']] },
  { id: 'hr', name: 'HR and payroll', blurb: 'Staff files, leave, salary structures and payslips on one employee record.', slugs: ['employee-management', 'leave-management', 'payroll'], pages: [['/school-hr-payroll-software', 'HR and payroll software']] },
  { id: 'transport', name: 'Transport', blurb: 'Routes, drivers, live trips, bus attendance, fees and running costs.', slugs: ['transport-management', 'live-bus-tracking', 'transport-attendance', 'transport-staff', 'employee-transport', 'transport-expenses'], pages: [['/school-college-transport-management-software', 'Transport management']] },
  { id: 'campus', name: 'Campus operations', blurb: 'The library, the store, the front desk, the gate and the paperwork.', slugs: ['inventory', 'library', 'visitor-management', 'gate-pass', 'document-vault', 'official-documents', 'certificates', 'transfer-certificate', 'bonafide-certificate', 'student-id-cards', 'student-health', 'health-physical-education', 'lost-found-discipline', 'lost-and-found'], pages: [['/library', 'Library management'], ['/visitor-management', 'Visitor management'], ['/school-certificate-generation-software', 'Certificates and TC'], ['/school-laboratory-inventory-management-software', 'Laboratory inventory']] },
  { id: 'communication', name: 'Communication', blurb: 'Circulars, diary, chat, consent and PTMs without sharing personal phone numbers.', slugs: ['circulars-notifications', 'secure-chat', 'ptm', 'parent-consent', 'whatsapp-integration', 'internal-messaging'], pages: [['/school-communication-software', 'School communication'], ['/secure-school-chat-app', 'Secure school chat'], ['/parent-app-for-schools', 'Parent app'], ['/parent-teacher-meeting-management-software', 'Parent-teacher meetings']] },
  { id: 'departments', name: 'Departments and HODs', blurb: 'Each department gets its own team, tasks, stock, events and annual report.', slugs: ['department-hod', 'department-inventory', 'department-public-content'], pages: [['/roles/hod', 'HOD management'], ['/school-task-management-software', 'Tasks and departments']] },
  { id: 'apps', name: 'Mobile apps and website', blurb: 'Android and iOS apps with your school’s name and logo, plus a website that shows approved school news.', slugs: ['branded-mobile-apps', 'student-parent-app', 'teacher-app', 'operations-mobile-apps', 'institution-website'], pages: [['/school-website', 'School website']] },
];

export const examSteps = [
  ['Exam planning', 'Terms, assessment components, grade schemes and combined schemes, set once and reused.', 'Exam cell', '/school-examination-management-software', 'Exam management'],
  ['Date sheet', 'Create in bulk, from the scheme or from Excel. Students see it when you publish.', 'Exam cell', '/school-exam-scheduling-software', 'Exam scheduling'],
  ['Seating plan', 'Fill rooms by capacity and class mix, adjust by hand, print hall lists.', 'Exam cell', '/exam-seating-plan-software', 'Seating plans'],
  ['Invigilators', 'Assign a teacher to each hall. Overlapping duties are refused.', 'Exam cell', '/exam-invigilation-management-software', 'Invigilation'],
  ['Hall attendance', 'The invigilator marks present, absent or late on a phone.', 'Invigilator', '/exam-invigilation-management-software', 'Hall attendance'],
  ['Script collection', 'Collected scripts are counted against attendance, hall by hall.', 'Exam cell', '/school-answer-script-management-software', 'Answer scripts'],
  ['Evaluator assignment', 'Scripts go out in bundles. The evaluator accepts or declines.', 'Exam cell', '/school-answer-script-management-software', 'Evaluator bundles'],
  ['Checking progress', 'See which bundles are checked, returned or late. Recheck requests are tracked too.', 'Evaluator', '/school-answer-script-management-software', 'Checking and rechecks'],
  ['Marks entry', 'By component and subject, on screen, from Excel or by scanning a register.', 'Teacher', '/school-exam-marks-entry-software', 'Marks entry'],
  ['Results', 'Totals, grades, co-scholastic areas and remarks come together. Then marks are locked.', 'Exam cell', '/custom-report-card-designer-school', 'Results'],
  ['Report cards', 'CBSE-ready or your own design, one by one or for the whole class as PDF.', 'Exam cell', '/custom-report-card-designer-school', 'Report card designer'],
  ['Performance analysis', 'Compare classes, subjects, teachers and exams.', 'Principal', '/exam-result-analysis-software', 'Result analysis'],
  ['Academic improvement', 'Pick weak topics, plan remedial work and check again in the next test.', 'HOD and teacher', '/ai-assessment-evaluation-school', 'Smart assessments'],
];

export const pipeline = [
  ['Website enquiry', 'Class 6, from the school website', 'Source saved', 'Website'],
  ['Counsellor follow-up', 'Assigned to a counsellor, call back at 4 PM', 'Owner and next date', 'Ms. Arora'],
  ['Campus visit', 'Saturday, 11 AM, with both parents', 'Visit outcome', 'Visited'],
  ['Registration', 'Form printed, registration number given', 'Registration no.', '2027/118'],
  ['Entrance assessment', 'English, Maths and Science', 'Test score', '78%'],
  ['Admission', 'Documents verified, fee confirmed', 'Admission no.', '2027/064'],
  ['Student profile', 'In class 6-B from day one', 'Class and roll no.', '6-B, Roll 31'],
];

export const feeStudents = [
  { id: 1, name: 'Ananya V.', cls: 'Class 8', due: 12500 },
  { id: 2, name: 'Kabir S.', cls: 'Class 6', due: 9800 },
  { id: 3, name: 'Meera J.', cls: 'Class 3', due: 7600 },
  { id: 4, name: 'Dev C.', cls: 'Class 8', due: 21500 },
  { id: 5, name: 'Tara B.', cls: 'Class 6', due: 4200 },
];

export const workspaces = [
  { slug: 'management', name: 'Director', headline: 'Three campuses, one screen', widgets: [{ type: 'table', wide: true, title: 'Campuses today', cols: ['Campus', 'Students', 'Present', 'Collected'], rows: [['North', '1,842', '94%', '₹3.4 L'], ['City', '1,120', '91%', '₹2.1 L'], ['Lakeside', '760', '96%', '₹1.2 L']] }, { type: 'line', title: 'Enrolment by session', labels: ['23–24', '24–25', '25–26', '26–27'], data: [3180, 3390, 3560, 3722] }, { type: 'progress', title: 'Fee collected', rows: [['North', 61], ['City', 54], ['Lakeside', 68]] }], app: ['Campus comparison', 'Collection report', 'Approvals'] },
  { slug: 'principal', name: 'Principal', headline: 'What needs a decision this morning', widgets: [{ type: 'queue', title: 'Waiting for you', action: 'Approve', rows: [['Leave, Science department', '2 days'], ['Syllabus breakup, Class 9', 'Maths'], ['Sports Day circular', 'All parents']] }, { type: 'bars', title: 'Attendance by class (%)', min: 70, data: [['VI', 96], ['VII', 94], ['VIII', 95], ['IX', 87], ['X', 93]] }, { type: 'insight', wide: true, title: 'You asked: who is absent today?', text: 'Five teachers are on approved leave and one has not punched in. All 11 affected periods are covered.' }], app: ['Ask School AI', 'Approvals', 'Live classes'] },
  { slug: 'admin', name: 'Administrator', headline: 'Set up once, control access', widgets: [{ type: 'table', wide: true, title: 'Roles and access', cols: ['User', 'Roles', 'Last login'], rows: [['R. Sharma', 'Teacher, HOD', 'Today, 7:52'], ['P. Bedi', 'Accounts', 'Today, 8:40'], ['S. Gill', 'Transport', 'Yesterday']] }, { type: 'progress', title: 'New session setup', rows: [['Classes and sections', 100], ['Subject mapping', 90], ['Fee structure', 65]] }, { type: 'kpis', items: [['Active users', '2,140', ''], ['Roles in use', '16', '']] }], app: ['User accounts', 'Session setup', 'Login activity'] },
  { slug: 'coordinator', name: 'Coordinator', headline: 'Every class has a teacher', widgets: [{ type: 'queue', title: 'Cover needed', action: 'Assign', rows: [['8-A, period 4, Maths', 'Ms. Iyer is free'], ['9-A, period 3, Computer', 'Mr. Singh is free'], ['7-B, period 6, English', 'Ms. Rao is free']] }, { type: 'progress', title: 'Teacher load this week', rows: [['Ms. Iyer', 82], ['Mr. Das', 74], ['Ms. Rao', 91]] }, { type: 'list', wide: true, title: 'Syllabus', rows: [['On plan', '34 of 41 class subjects'], ['Behind', 'Class 7 Hindi, by two weeks'], ['To approve', '3 breakups for Term 3']] }], app: ['Substitutions', 'Timetable', 'Syllabus approval'] },
  { slug: 'hod', name: 'HOD', headline: 'The Science department this week', widgets: [{ type: 'table', wide: true, title: 'My team', cols: ['Teacher', 'Plans', 'Syllabus', 'Open tasks'], rows: [['Mr. Das', '5 / 5', '86%', '1'], ['Ms. Kaur', '4 / 5', '78%', '0'], ['Mr. Khan', '3 / 5', '69%', '2']] }, { type: 'list', title: 'Events and duties', rows: [['Fri', 'Science exhibition, 6 teachers on duty'], ['Mon', 'Quiz team selection']] }, { type: 'list', title: 'Department stock', rows: [['Low', 'Litmus paper, 2 packs'], ['Return due', 'Projector, Physics lab']] }], app: ['Review lesson plans', 'Assign a task', 'Issue stock'] },
  { slug: 'teacher', name: 'Teacher', headline: 'Today’s periods and what is pending', widgets: [{ type: 'stops', title: 'My periods', rows: [['8-A Maths', '8:10', 'done'], ['9-A Maths', '8:50', 'now'], ['8-B Maths', '10:20', 'next'], ['7-C cover', '11:00', 'next']] }, { type: 'progress', title: 'Submissions', rows: [['8-A Fractions', 88], ['9-A Polynomials', 55]] }, { type: 'insight', wide: true, title: 'Draft ready', text: 'A 20-question worksheet on fractions is waiting for your review. Nothing goes to students until you approve it.' }], app: ['Mark attendance', 'Diary entry', 'Enter marks'] },
  { slug: 'examination', name: 'Exam department', headline: 'Halls, scripts and marks', widgets: [{ type: 'table', wide: true, title: 'Script bundles', cols: ['Bundle', 'Evaluator', 'Checked', 'Status'], rows: [['English X', 'Ms. Rao', '40 / 40', 'Returned'], ['Maths X', 'Ms. Iyer', '26 / 40', 'Checking'], ['Science IX', 'Mr. Das', '0 / 38', 'Accepted']] }, { type: 'progress', title: 'Marks entry', rows: [['Class 9', 92], ['Class 10', 81]] }, { type: 'kpis', items: [['Halls today', '18', ''], ['Unconfirmed duties', '1', '']] }], app: ['My duty', 'Hall attendance', 'Script count'] },
  { slug: 'accounts', name: 'Accounts', headline: 'Counter, online and dues', widgets: [{ type: 'kpis', wide: true, items: [['Today', '₹2,86,000', '142 receipts'], ['Online', '61%', 'of receipts'], ['Overdue', '₹4.6 L', '212 students']] }, { type: 'bars', title: 'Collection this week (₹ lakh)', data: [['Mon', 2.1], ['Tue', 3.4], ['Wed', 2.8], ['Thu', 4.2], ['Fri', 2.9]] }, { type: 'list', title: 'Latest receipts', rows: [['₹12,500', 'Class 8, tuition, online'], ['₹4,200', 'Route 4, transport, cash'], ['₹9,800', 'Class 6, tuition, UPI']] }], app: ['Collect fee', 'Fee due', 'Day summary'] },
  { slug: 'admission', name: 'Admissions', headline: 'Who to call first', widgets: [{ type: 'bars', title: 'Pipeline this season', data: [['Enquiry', 126], ['Follow-up', 88], ['Visit', 52], ['Test', 34], ['Admitted', 18]] }, { type: 'queue', title: 'Follow-ups today', action: 'Done', rows: [['Meera J., Class 3', 'Call at 4 PM'], ['Kabir S., Class 11', 'Confirm Saturday visit'], ['Vihaan R., Class 9', 'Send fee details']] }, { type: 'list', wide: true, title: 'Where enquiries came from', rows: [['Website', '48'], ['QR code at events', '31'], ['Walk-in and calls', '47']] }], app: ['Follow-ups', 'New enquiry', 'Campus visits'] },
  { slug: 'student-parent', name: 'Parent and student', headline: 'Everything about one child', widgets: [{ type: 'line', title: 'Test results (%)', labels: ['UT 1', 'UT 2', 'Mid', 'UT 3'], data: [68, 72, 79, 87] }, { type: 'list', title: 'Today', rows: [['8:02', 'Marked present'], ['Diary', 'Bring the Science lab file'], ['Homework', 'Fractions, due Friday']] }, { type: 'kpis', wide: true, items: [['Attendance', '96%', 'this session'], ['Bus 7', '6 min', 'to your stop'], ['Fees', 'Paid', 'Term 2']] }], app: ['Track the bus', 'Pay fees', 'Report card'] },
  { slug: 'hr', name: 'HR', headline: 'From punch-in to payslip', widgets: [{ type: 'stops', title: 'December payroll', rows: [['Attendance closed', '30 Dec', 'done'], ['Draft run', '31 Dec', 'now'], ['Publish', 'After review', 'next'], ['Payslips', 'By email and app', 'next']] }, { type: 'queue', title: 'Leave requests', action: 'Approve', rows: [['Casual leave, 1 day', '7 days left'], ['Medical leave, 2 days', '10 days left']] }, { type: 'kpis', wide: true, items: [['Staff', '91', 'on roll'], ['Punched in', '86', 'inside campus radius'], ['On leave', '5', 'approved']] }], app: ['Punch in', 'Apply for leave', 'My payslips'] },
  { slug: 'transport', name: 'Transport manager', headline: 'Fourteen buses at a glance', widgets: [{ type: 'table', wide: true, title: 'Live fleet', cols: ['Bus', 'Route', 'On board', 'Status'], rows: [['Bus 4', 'Route 2', '31', 'On time'], ['Bus 7', 'Route 3', '38', 'On time'], ['Bus 9', 'Route 5', '27', '8 min late']] }, { type: 'list', title: 'Papers expiring', rows: [['12 Jan', 'Bus 9 fitness certificate'], ['20 Jan', 'Driver licence, Route 2']] }, { type: 'bars', title: 'Fuel this week (litres)', data: [['Bus 4', 62], ['Bus 7', 71], ['Bus 9', 58]] }], app: ['Live map', 'Send delay alert', 'Fuel entry'] },
  { slug: 'driver', name: 'Driver', headline: 'One route, one list, big buttons', widgets: [{ type: 'stops', wide: true, title: 'Route 3, pickup', rows: [['City Park', '6 of 6 picked up', 'done'], ['Model Town', '9 of 10 picked up', 'done'], ['Lake View', '8 waiting', 'now'], ['Park Road', '14 waiting', 'next']] }, { type: 'kpis', wide: true, items: [['On board', '15', 'students'], ['Next stop', '6 min', 'Lake View'], ['Trip', 'Live', 'GPS on']] }], app: ['Start trip', 'Mark pickup', 'End trip'] },
  { slug: 'front-office', name: 'Front office', headline: 'Who is at the desk', widgets: [{ type: 'queue', title: 'Visitors waiting', action: 'Check in', rows: [['Parent, Class 5', 'To meet Ms. Kaur'], ['Book supplier', 'To meet the librarian']] }, { type: 'list', title: 'Gate passes', rows: [['11:40', 'Kavya N., 7-A, medical'], ['12:15', 'Rohan M., 9-B, family']] }, { type: 'list', wide: true, title: 'Certificates to print', rows: [['Bonafide', '3 requests'], ['Transfer', '1 request, dues clear'], ['ID cards', '24 for Class 1']] }], app: ['Visitor check-in', 'Gate pass', 'New enquiry'] },
  { slug: 'library', name: 'Librarian', headline: 'Issue, return, find', widgets: [{ type: 'table', wide: true, title: 'At the counter', cols: ['Book', 'Copy', 'Borrower', 'Due'], rows: [['The Blue Umbrella', '2 of 4', '6-A, Roll 12', '2 Jan'], ['Wings of Fire', '1 of 6', '9-B, Roll 4', '4 Jan'], ['Malgudi Days', '3 of 3', 'Staff', '15 Jan']] }, { type: 'bars', title: 'Issues this week', data: [['Mon', 38], ['Tue', 44], ['Wed', 31], ['Thu', 52], ['Fri', 46]] }, { type: 'kpis', items: [['Overdue', '12', ''], ['Marked lost', '1', '']] }], app: ['Search a book', 'Issue', 'Return'] },
  { slug: 'inventory', name: 'Inventory manager', headline: 'What is in stock and who has the rest', widgets: [{ type: 'progress', title: 'Stock level', rows: [['A4 notebooks', 78], ['Whiteboard markers', 22], ['Lab beakers', 54]] }, { type: 'list', title: 'Movements', rows: [['+200', 'A4 notebooks, received with bill'], ['−1', 'Projector, issued to Physics lab'], ['+4', 'Footballs, returned by Sports']] }, { type: 'queue', wide: true, title: 'Department requests', action: 'Issue', rows: [['Chemistry lab, 12 beakers', 'In stock'], ['Primary wing, 30 chart papers', 'In stock']] }], app: ['Stock balance', 'Issue item', 'Receive stock'] },
  { slug: 'security', name: 'Security', headline: 'Look up, check, let through', widgets: [{ type: 'queue', title: 'At the gate', action: 'Verify', rows: [['Kavya N., 7-A', 'Pass approved, going out'], ['Visitor 14', 'Meeting ended, leaving']] }, { type: 'list', title: 'Movement log', rows: [['11:42', 'Student out, collected by father'], ['11:58', 'Visitor out'], ['12:10', 'Staff member back in']] }], app: ['Find a pass', 'Mark out', 'Mark in'] },
  { slug: 'health-staff', name: 'Health staff', headline: 'Screenings and follow-ups', widgets: [{ type: 'progress', title: 'Annual screening', rows: [['Class 6', 100], ['Class 7', 72], ['Class 8', 35]] }, { type: 'line', title: 'Height, sample student (cm)', labels: ['Class 5', 'Class 6', 'Class 7', 'Class 8'], data: [134, 140, 147, 153] }, { type: 'queue', wide: true, title: 'Entries to verify', action: 'Verify', rows: [['Class 7-A measurements', '34 students'], ['Vision screening, 7-B', '31 students']] }], app: ['Add measurement', 'Verify entry', 'Health card'] },
];

export const comparison = [
  ['Records', 'Registers and Excel files kept by each office', 'One student and staff record used by every department'],
  ['Teaching and administration', 'Separate learning app and office software', 'ERP and LMS on the same classes, subjects and marks'],
  ['Fees', 'Receipt books and a list of defaulters made by hand', 'One ledger for counter and online payments, with dues always current'],
  ['Examinations', 'Seating charts, script registers and report cards typed out', 'Seating, scripts, marks and report cards in one process'],
  ['Reports', 'Each office is asked for figures, then someone combines them', 'Dashboards that use the entries staff have already made'],
  ['Academic analysis', 'Averages worked out after results', 'Topic, class and subject analysis, with AI-assisted summaries'],
  ['Parent communication', 'Calls, paper notes and personal messaging groups', 'Circulars, diary and alerts in the school’s own app'],
  ['Transport', 'Parents call the office or the driver', 'Live bus from the driver app, with arrival and delay alerts'],
  ['The app families see', 'A vendor’s generic app', 'Android and iOS apps with your school’s name and logo'],
];

export const guide = [
  { q: 'What are the major modules of a school management system?', a: ['A complete system has nine core areas: student information, admissions, attendance and timetable, learning, examinations, fees, HR and payroll, transport, and communication. Larger schools also need a library, inventory, visitor and certificate module.', 'EduBridge covers these in 108 modules. A school can begin with a few and add the rest later, because they share the same records.'], link: ['/modules', 'See the module directory'] },
  { q: 'How does AI enhance school management?', a: ['AI saves time on first drafts and on reading paper. It can draft a lesson plan, suggest marks for a scanned answer sheet, read a handwritten marks register, or answer a principal’s question from live data.', 'It should not make the final decision. In EduBridge, lesson plans, papers, marks and imports stay drafts until an authorised person approves them.'], link: ['/ai-school-management-software', 'AI school management software'] },
  { q: 'How does a school management system help principals?', a: ['It replaces the morning round of phone calls. Attendance, staff on leave, fee collection, syllabus progress and pending approvals are on one screen, and each figure opens the records behind it.', 'The principal can then spend the time on the class, teacher or bus that needs attention.'], link: ['/roles/principal', 'Principal dashboard'] },
  { q: 'How can schools digitally manage examinations?', a: ['Start with the exam scheme and date sheet. Halls, seats and invigilators are planned from those. After the paper, scripts are counted against attendance and tracked to each evaluator.', 'Teachers enter marks for their own subjects, the exam cell locks them, and report cards are generated from the same marks.'], link: ['/school-examination-management-software', 'Examination management software'] },
  { q: 'How does a school management system connect parents?', a: ['Parents see information as staff enter it: attendance, diary, homework, fee receipts, bus location, circulars and report cards. They can also pay fees and answer consent requests.', 'The school decides what each role can see. Results, for example, appear only after they are published.'], link: ['/parent-app-for-schools', 'Parent app for schools'] },
  { q: 'How can schools manage multiple branches?', a: ['Each campus keeps its own classes, staff, fee structure and timetable. Management sees all campuses and can compare attendance, collection and results.', 'Access follows the role. A campus principal sees one campus, and a group director sees the group.'], link: ['/institute-management', 'Multi-campus management'] },
];

// Rollout guidance carried over from the earlier version of this guide, with what to check per department.
export const rollout = [
  ['Prepare', 'List the registers and files you use today. Remove duplicate students and agree who owns each record.'],
  ['Configure', 'Set up classes, subjects, fee heads, exam schemes, roles and permissions.'],
  ['Import', 'Bring in students, staff and fee balances from Excel or your current software.'],
  ['Check', 'Compare a sample with your old records before anyone depends on it.'],
  ['Train and pilot', 'Train each role on its own screens. Run a few classes or one department first.'],
  ['Go live', 'Open the parent app when staff are comfortable, then add more modules.'],
];

export const checks = [
  ['Admissions', 'Which fields the office collects, and who may create, verify and change a record.', '/admission-crm', 'Admissions CRM'],
  ['Accounts', 'That a sample student’s charges, concessions and receipts match your books.', '/school-fee-management-software', 'Fee collection'],
  ['Teachers', 'Class and subject assignments, before the first attendance is marked.', '/school-attendance-management-software', 'Attendance'],
  ['Examinations', 'Subjects, components, grading and one sample report card, before publishing.', '/custom-report-card-designer-school', 'Report cards'],
  ['Families', 'What each role can see, so access matches your communication policy.', '/parent-app-for-schools', 'Parent app'],
];

// Title, date and length are from the public YouTube pages (checked 2026-12-23).
export const videos = [
  { id: '2RFH3EOK8Kc', topic: 'Full platform', title: 'EduBridge ERP: the complete school and college platform', text: 'A one-minute overview of dashboards, admissions, fees, exams, LMS, buses, HR and branded apps.', date: '2026-12-13T06:17:34-08:00', sec: 64 },
  { id: 'c3UYCTGikMM', topic: 'Principal', title: 'AI principal dashboard and command center', text: 'A principal asks who is absent, checks live classrooms and reviews teacher and student performance.', date: '2026-11-10T01:39:51-08:00', sec: 166 },
  { id: 'ObbbYkWbT5U', topic: 'Exams', title: 'Exam management, from seating plan to report card', text: 'Marks entry, seating, student and invigilator apps, and the exam department dashboard.', date: '2026-11-05T07:17:22-08:00', sec: 63 },
  { id: 'JGlX1PpvmOI', topic: 'Exams', title: 'Exam seating plans and invigilator allocation', text: 'Choose rooms, set seating rules, check that everyone fits and print the hall plan.', date: '2026-09-09T01:34:31-07:00', sec: 180 },
  { id: 'jX8am6fMDHk', topic: 'AI', title: 'AI question papers and answer-sheet evaluation', text: 'A teacher creates a test, scans handwritten sheets, reviews the suggested marks and publishes.', date: '2026-09-08T00:28:35-07:00', sec: 308 },
  { id: '7OnB0fdPtGc', topic: 'AI and LMS', title: 'AI lesson plans, tests, evaluation and analytics', text: 'The academic side in one walkthrough: plan, test, evaluate and suggest remedial work.', date: '2026-03-04T00:39:17-08:00', sec: 296 },
  { id: 'Mrq-GG5RZnQ', topic: 'Analytics', title: 'Marks entry, report cards and performance analytics', text: 'Enter marks, generate PDF report cards and compare results across exams.', date: '2026-11-03T22:45:42-08:00', sec: 124 },
  { id: 'CFQK358Nlr4', topic: 'Fees', title: 'Fee collection, bulk updates and reminders', text: 'Quick collection with dues filled in, bulk fee structures and WhatsApp reminders.', date: '2025-08-27T21:28:08-07:00', sec: 118 },
  { id: '8um_6WRSo7s', topic: 'Transport', title: 'School transport, GPS tracking and parent app', text: 'Routes, driver trips, live bus location and pickup and drop attendance.', date: '2026-11-13T00:10:13-08:00', sec: 227 },
  { id: 'nrpk6xyWbaE', topic: 'Admissions', title: 'Admissions CRM for schools and colleges', text: 'Enquiries, counsellor dashboards, field apps, campaigns and admission analytics.', date: '2026-12-19T05:08:55-08:00', sec: 71 },
  { id: 'jG-uM6xrF3s', topic: 'Timetable', title: 'Finding a substitute for an absent teacher', text: 'Smart Pick compares free teachers by subject and workload, and shows its reasons.', date: '2026-11-15T22:53:20-08:00', sec: 97 },
];

export const faqs = [
  { q: 'What features are included in EduBridge?', a: 'EduBridge has 108 modules covering admissions, student records, attendance, timetable, LMS, examinations, report cards, fees, HR and payroll, transport, library, inventory, visitors, certificates, communication and mobile apps. Each person sees only the modules their role allows.' },
  { q: 'Which AI features can teachers use today?', a: 'Teachers can draft lesson plans, worksheets, question papers and tests, scan handwritten answer sheets for suggested marks, and scan a marks register into marks entry. They review and approve every result before it is used.' },
  { q: 'Can the AI change marks or student records by itself?', a: 'No. AI output stays a draft until an authorised person confirms it. The principal’s AI assistant reads live school data through approved read-only tools and cannot edit records.' },
  { q: 'Is there a mobile app for parents, teachers and staff?', a: 'Yes. EduBridge runs on Android, iOS and the web. Parents, students, teachers, drivers, accounts staff, HR and school leaders sign in to a workspace made for their role.' },
  { q: 'Will the app carry our school’s name and logo?', a: 'Yes. The Android and iOS apps are published with your school’s name, logo and colours, and branded apps are included in the plan.' },
  { q: 'Does it work for CBSE and state board schools?', a: 'Yes. Exam terms, components, grading and co-scholastic areas are configurable. Report cards can follow a CBSE-ready format or your own design, which also suits state board and ICSE schools.' },
  { q: 'How does online fee payment work?', a: 'Parents pay in the app through HDFC SmartGateway or PayU. The payment posts to the student’s ledger and a receipt is issued. Counter payments go into the same ledger.' },
  { q: 'Does EduBridge replace accounting software such as Tally?', a: 'No. It manages fee structures, collection, concessions, dues, expenses and reports, with Excel and PDF export. Your accountant can continue to use separate accounting software for the books.' },
  { q: 'Can it manage the whole examination process?', a: 'Yes, from exam scheme and date sheet to seating, invigilation, answer-script tracking, marks entry, report cards and result analysis. Recheck requests are recorded as well.' },
  { q: 'Do school buses need a GPS device?', a: 'Not necessarily. Live location comes from the driver’s phone while a trip is running. If your school prefers dedicated vehicle GPS devices, discuss compatibility with us during the demo.' },
  { q: 'Can one system run several branches?', a: 'Yes. Each campus works with its own classes, staff and fee structure, and group management gets a combined view. Permissions decide who can see which campus.' },
  { q: 'Can it be customised for our school?', a: 'Yes. Classes, fee heads, exam schemes, grade scales, report cards, certificates, roles and approval steps are configured for your school. Tell us about anything unusual during the demo so we can confirm how it would work.' },
  { q: 'Can you move data from our present software or Excel?', a: 'Yes. Student, staff and fee data can be imported from Excel or your current system. We recommend checking a sample against your old records before going live.' },
  { q: 'What training do school staff receive?', a: 'Training is given role by role, so accounts staff learn fee collection and teachers learn attendance, diary and marks. Principals and management are shown their dashboards and approvals.' },
  { q: 'How is student data protected?', a: 'Access is controlled by role and permission, so users open only what their work needs. Login activity is tracked, and sensitive steps such as marks changes, cancelled receipts and document verification keep a history.' },
  { q: 'Can one person have more than one role?', a: 'Yes. A teacher who is also an HOD and an exam in-charge keeps one login and switches between roles. Each role shows its own dashboard and permissions.' },
  { q: 'Can parents message teachers?', a: 'Families receive circulars, including the ones about PTMs, diary notes and consent requests in the app. Secure chat connects students with their assigned teachers and school authorities, without sharing phone numbers.' },
  { q: 'Do we need a separate LMS?', a: 'No. The LMS is part of EduBridge. Assignments, study material, online tests, lesson plans and Zoom classes use the same class lists, subjects and timetable as the ERP.' },
  { q: 'How much does it cost, and how do we see a demo?', a: 'Plans start at ₹10,000 per month for up to 1,000 students, with all modules, the LMS and branded apps included. Larger schools and groups get a custom quote. Use the Request a Live Demo button to see your own workflows.' },
];

// Relevant pages that are not already linked from a section above.
export const alsoUseful = [
  ['/school-management-software', 'School management software and pricing'],
  ['/cbse-school-erp-lms', 'ERP and LMS for CBSE schools'],
  ['/state-board-school-erp-lms', 'ERP and LMS for state board schools'],
  ['/how-to-choose-school-erp', 'How to choose a school ERP'],
  ['/ai-result-analyzer-for-schools', 'AI Result Analyzer for Excel results'],
  ['/cbse-analyzer', 'Free CBSE result analyzer'],
  ['/case-studies', 'Case studies'],
  ['/pricing', 'Pricing'],
  ['/college-erp', 'College ERP'],
];
