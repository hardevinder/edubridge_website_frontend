// Content for /college-erp. Capabilities were checked against pits-backend and pits-frontend on 2026-12-23
// (college* controllers, department management, alumni, placement, grievance, scholarship, clubs). Demo figures are fictional.
import { videos as allVideos } from './schoolSystem.js';

export const sections = [
  ['what-is', 'The basics'], ['quality', 'IQAC and NAAC'], ['academics', 'Academics'], ['examinations', 'Examinations'], ['departments', 'Departments'],
  ['placement', 'Placement'], ['hostel', 'Hostel'], ['ai', 'AI and LMS'], ['journey', 'Student journey'], ['campus', 'Campus'], ['roles', 'Roles'], ['modules', 'Modules'], ['faq', 'FAQ'],
];

export const heroFacts = [
  ['ERP + LMS', 'for the whole institution, on one set of records'],
  ['IQAC and NAAC', 'record keeping through the year'],
  ['Semesters, credits', 'SGPA, CGPA and backlogs'],
  ['Placement and alumni', 'after the classroom'],
  ['Android and iOS', 'apps in your college’s name'],
];

export const commandViews = [
  { id: 'overview', label: 'Overview', heading: 'The college today', widgets: [
    { type: 'kpis', wide: true, items: [['Students', '2,846', '14 programs'], ['Faculty', '162', '7 departments'], ['Lectures attended', '86%', 'this week'], ['Fees collected', '₹18.4 L', 'this week']] },
    { type: 'bars', title: 'Students by program', data: [['B.Com', 655], ['B.Sc', 520], ['BCA', 412], ['BBA', 380], ['MCA', 146]] },
    { type: 'progress', title: 'Syllabus covered by department', rows: [['Commerce', 82], ['Computer Science', 74], ['Physics', 69], ['Botany', 77]] },
    { type: 'insight', wide: true, title: 'Worth a look', text: 'Physics is two weeks behind its syllabus plan. The HOD has three lesson plans to review.' },
  ] },
  { id: 'academics', label: 'Academics', heading: 'Lectures and workload', widgets: [
    { type: 'bars', title: 'Lecture attendance (%)', min: 60, data: [['Mon', 88], ['Tue', 86], ['Wed', 84], ['Thu', 89], ['Fri', 81]] },
    { type: 'table', title: 'Faculty workload', cols: ['Faculty', 'Hours', 'Load'], rows: [['Dr. Mehta', '16', 'Balanced'], ['Ms. Arora', '23', 'Overloaded'], ['Mr. Gill', '10', 'Underloaded']] },
    { type: 'list', wide: true, title: 'Today', rows: [['10:20', 'DBMS lab, BCA semester 3, attendance marked'], ['11:15', 'Income Tax, B.Com semester 5, substitute assigned']] },
  ] },
  { id: 'exams', label: 'Exams', heading: 'Semester examination', widgets: [
    { type: 'progress', title: 'Marks entered', rows: [['BCA, semester 3', 92], ['B.Com, semester 5', 71], ['MCA, semester 1', 100]] },
    { type: 'table', title: 'Answer scripts', cols: ['Paper', 'Evaluator', 'Checked'], rows: [['BCA-301', 'Dr. Mehta', '58 / 64'], ['BC-502', 'Ms. Sethi', '31 / 60']] },
    { type: 'kpis', wide: true, items: [['Pending backlogs', '63', ''], ['Reappear registered', '41', ''], ['Results published', '6', 'of 14 programs']] },
  ] },
  { id: 'placements', label: 'Placements', heading: 'Placement season', widgets: [
    { type: 'bars', title: 'Applications by stage', data: [['Applied', 214], ['Shortlist', 126], ['Rounds', 88], ['Selected', 47], ['Joined', 31]] },
    { type: 'list', title: 'Coming up', rows: [['18 Jan', 'Northwind Tech, technical round'], ['24 Jan', 'Meridian Bank, campus drive']] },
    { type: 'kpis', wide: true, items: [['Open drives', '5', ''], ['Offers', '47', '9 awaiting reply'], ['Internships running', '86', '']] },
  ] },
  { id: 'hostel', label: 'Hostel', heading: 'Residents tonight', widgets: [
    { type: 'progress', title: 'Beds occupied', rows: [['Girls’ hostel', 91], ['Boys’ hostel A', 84], ['Boys’ hostel B', 78]] },
    { type: 'list', title: 'Roll call', rows: [['Present', '412'], ['Leave', '23'], ['Outing', '9'], ['Late', '2']] },
    { type: 'kpis', wide: true, items: [['Vacant beds', '64', ''], ['Open complaints', '7', ''], ['Charges due', '₹3.1 L', '']] },
  ] },
  { id: 'quality', label: 'IQAC', heading: 'Quality records', widgets: [
    { type: 'progress', title: 'Metrics verified by criterion', rows: [['Teaching-Learning', 58], ['Research', 41], ['Student Support', 63], ['Governance', 50]] },
    { type: 'list', title: 'IQAC follow-ups', rows: [['10 Jan', 'Academic audit, Science'], ['15 Jan', 'Feedback action review']] },
    { type: 'kpis', wide: true, items: [['Files verified', '184', ''], ['Waiting for review', '27', ''], ['Overdue metrics', '5', '']] },
  ] },
];
export const approvals = [['Faculty leave', 'Physics, 2 days'], ['Seminar proposal', 'Commerce department'], ['Elective choices', 'BCA semester 5']];
export const liveFeed = [['9:12', 'Lecture attendance marked, BCA semester 3'], ['9:26', 'Evidence uploaded by Commerce'], ['9:41', 'Fee paid online, B.Sc semester 1'], ['9:55', 'Backlog cleared, DBMS'], ['10:08', 'Bed allocated, Girls’ hostel'], ['10:15', 'Offer accepted, Northwind Tech']];

export const basics = [
  { q: 'What is a college management system?', a: ['A college management system is software that runs a college’s admissions, academics, examinations, fees, faculty and campus services on shared records. Each person sees the part their role allows.', 'It differs from a school system in its structure. A college works in programs, semesters, papers and credits, and it has to account for placements, research and institutional quality.'] },
  { q: 'Is it the same as a college ERP?', a: ['In practice, yes. “College ERP” usually means the full set of connected departments. EduBridge adds an LMS to it, so lesson plans, assignments and assessments use the same students, papers and faculty.'] },
];

export const structure = [
  ['Electives with rules', 'Offer core, elective and optional papers. Set how many a student must choose, the credit range, seat limits and the registration window. Staff can approve choices.'],
  ['University identity', 'Store the university registration number, roll number, enrolment number, admission batch, and ABC and APAAR IDs.'],
  ['Lecture attendance', 'Faculty mark attendance for each lecture or practical on the timetable. Approved on-duty leave for sports, placement or university work protects a student’s attendance.'],
  ['Timetable and workload', 'Build program and semester timetables with clash checks. Weekly lecture, practical and tutorial hours show who is overloaded or underloaded.'],
  ['Projects and dissertations', 'Assign guides, set milestones, collect reports and record the viva and final evaluation.'],
  ['Mentoring', 'Give each student a faculty mentor. Track attendance, CGPA, backlogs, meetings, action plans and follow-ups.'],
];

export const examSteps = [
  ['Exam scheme', 'Set internal, external, practical, viva and assignment components, their weightage and pass rules.', 'Exam cell', '/college-examination-management-software', 'College examinations'],
  ['Date sheet', 'Schedule papers by program and semester, then publish to students and faculty.', 'Exam cell', '/college-examination-management-software', 'College examinations'],
  ['Seating plan', 'Fill rooms by capacity and class mix using set rules, then adjust by hand and print.', 'Exam cell', '/exam-seating-plan-software', 'Seating plans'],
  ['Invigilation', 'Assign faculty to halls. Overlapping duties are refused.', 'Exam cell', '/exam-invigilation-management-software', 'Invigilation'],
  ['Exam attendance', 'The invigilator marks present and absent students in the hall.', 'Invigilator', '/exam-invigilation-management-software', 'Hall attendance'],
  ['Script collection', 'Scripts are counted against attendance before they leave the hall.', 'Invigilator', '/school-answer-script-management-software', 'Answer scripts'],
  ['Evaluator handover', 'Bundles are assigned to an evaluator, who accepts the count.', 'Exam cell', '/school-answer-script-management-software', 'Answer scripts'],
  ['Checking progress', 'See how many scripts are checked, and handle recheck requests.', 'Evaluator', '/school-answer-script-management-software', 'Answer scripts'],
  ['Semester marks', 'Enter component marks in bulk. Absent papers and failed components are handled by the rules you set.', 'Exam cell or HOD', '/college-examination-management-software', 'Semester marks'],
  ['Semester result', 'Publish grades to SGPA and CGPA. Failed papers open a backlog.', 'Exam cell', '/college-examination-management-software', 'Semester results'],
  ['Grade card and transcript', 'Generate semester grade cards and a consolidated transcript with credits and university details.', 'Exam cell', '/college-examination-management-software', 'Grade cards'],
  ['Analysis', 'Compare papers, programs and semesters, and follow up on weak areas.', 'HOD', '/exam-result-analysis-software', 'Result analysis'],
];

export const department = [
  ['People and papers', 'HOD, coordinators and members, with the papers each department teaches.'],
  ['Events with approval', 'Workshops, seminars, visits and competitions with dates, venue, faculty duties and participants.'],
  ['Verified achievements', 'Student and team achievements with level, position, certificate and photograph.'],
  ['Tasks and stock', 'Assign work with a due date. Issue and take back laboratory or department items.'],
  ['Annual report', 'Pick a session. The report prints from approved events, verified achievements and completed tasks.'],
  ['Department website', 'Approved events and achievements can be marked for your public website.'],
];

export const research = [
  ['Publications', 'Journal articles, conference papers, books and chapters with DOI, ISSN or ISBN, citations, and Scopus, Web of Science or UGC CARE flags.'],
  ['Funded projects', 'Grants, consultancy and collaborative projects with agency, sanctioned and received amounts, and outcomes.'],
  ['Patents and IPR', 'Patents, copyrights, designs and trademarks from filing to grant.'],
  ['Conferences and FDPs', 'Faculty development programmes, workshops, seminars, invited talks and awards, each with its certificate number.'],
];

export const aiGroups = [
  { id: 'faculty', name: 'Faculty', items: [['Lesson plans', 'A first draft from the paper and topic.', '/ai-lesson-plan-generator-school'], ['Question papers', 'Questions that follow your blueprint, with an answer key.', '/ai-question-paper-generator-school'], ['Worksheets and material', 'Practice sets for a unit.', '/ai-worksheet-generator-school'], ['Assessments', 'Online or on paper, built from the syllabus.', '/ai-assessment-evaluation-school'], ['Scanned answer evaluation', 'Suggested marks with a reason for each.', '/ai-assessment-evaluation-school']] },
  { id: 'hod', name: 'HODs', items: [['Syllabus planning', 'Import a syllabus and break it into a teaching plan.', '/ai-syllabus-breakup-school'], ['Faculty performance insight', 'A summary of approved indicators, with areas to improve.', '/teacher-performance-appraisal-software'], ['Lesson plan review', 'Suggested remarks and an improvement plan for the reviewer.', '/ai-lesson-plan-generator-school']] },
  { id: 'management', name: 'Management', items: [['Ask EduBridge AI', 'Plain-language questions on attendance, approvals, lesson plans, documents and performance, within your access.', '/modules/ai-assistant'], ['Daily brief', 'What needs attention today, with links to the records.', '/roles/principal']] },
  { id: 'admissions', name: 'Admissions', items: [['Website chatbot', 'Answers course and eligibility questions day and night.', '/ai-chatbot'], ['Document scanning', 'Reads admission registers and forms in FieldPro.', '/fieldpro'], ['Entrance tests', 'Builds a question set for an entrance assessment.', '/ai-entrance-exam-software']] },
];
export const lms = [
  ['Syllabus tracking', 'Planned against completed, by paper.'], ['Assignments', 'Set, collect and evaluate.'], ['Online classes', 'Zoom classes linked to the timetable.'],
  ['Learning resources', 'Files and links for a program or batch.'], ['Academic diary and calendar', 'Notices, deadlines and events.'], ['Online assessments', 'Attempts, marking and results.'],
];

export const flows = [
  { id: 'admission', name: 'Enquiry to enrolment', saves: 'Campaign, counsellor and admission share one trail, so you can see what each program’s admissions cost.', href: '/admission-crm', label: 'Admissions CRM', steps: [['Campaign', 'WhatsApp, events and field visits.'], ['Enquiry', 'From the website, a QR code or a counsellor.'], ['Follow-up', 'An owner and a next date.'], ['Campus visit', 'The outcome is recorded.'], ['Registration', 'Application and documents.'], ['Admission', 'Program, batch and fee.'], ['Student profile', 'Ready for the first lecture.']] },
  { id: 'elective', name: 'Paper choice to result', saves: 'Credits are set once, when the paper is offered. SGPA, CGPA and backlogs all follow from them.', href: '/college-examination-management-software', label: 'College examinations', steps: [['Papers offered', 'Core, elective and optional.'], ['Student chooses', 'Within credit and seat limits.'], ['Lectures', 'Attendance by paper.'], ['Marks', 'Internal, external and practical.'], ['Grade', 'On your university’s scale.'], ['SGPA and CGPA', 'Weighted by credits.']] },
  { id: 'career', name: 'Internship to job', saves: 'The placement cell and the department see the same student, from logbook to joining date.', href: '/college-placement-management-software', label: 'Placement management', steps: [['Internship', 'Mentor, logbook and evaluation.'], ['Drive opens', 'To eligible programs.'], ['Student applies', 'With a CV link.'], ['Rounds', 'Aptitude, technical, HR.'], ['Offer', 'Package and joining date.'], ['Joined', 'Counted in outcomes.']] },
  { id: 'degree', name: 'Final semester to alumni', saves: 'Nobody carries a no-dues form around campus, and the graduate stays in touch.', href: '/college-alumni-management-software', label: 'Alumni and convocation', steps: [['Credits checked', 'With backlogs and projects.'], ['No-dues', 'Five clearances.'], ['Convocation', 'Student registers.'], ['Degree', 'Number and collection recorded.'], ['Alumni profile', 'Made from the student record.'], ['Mentor', 'If the graduate opts in.']] },
];

export const finance = [
  ['Program and semester fees', 'Fee heads and structures for tuition, admission, examination, laboratory and transport, with student-level changes.'],
  ['Online payment and receipts', 'HDFC SmartGateway or PayU, with automatic receipts, dues and reminders.'],
  ['Scholarships', 'Government, institutional and private schemes, from application to sanction, payment and fee benefit.'],
  ['Hostel and mess charges', 'Kept in the hostel workspace, with due dates and payment references.'],
  ['Expenses and reports', 'Record expenses, close the day and export reports to Excel or PDF.'],
  ['Opening balances and certificates', 'Carry forward earlier dues and issue fee certificates.'],
];
export const welfare = [
  ['Grievance and anti-ragging cases', 'Students report a concern. Cases have a priority, handler, committee name, follow-up date and resolution. A student can ask to stay anonymous to handlers.'],
  ['Clubs, NSS and NCC', 'Unit members, activities, attendance, points and service hours, with a printable activity report.'],
  ['Student leadership', 'Council positions, appointments and duties.'],
  ['Certificates on request', 'Students apply for bonafide, NOC, provisional or migration certificates. Issued copies carry a verification code.'],
];
export const campus = [
  ['/college-lecture-attendance-software', 'Lecture attendance'], ['/college-timetable-software', 'Timetable'], ['/school-fee-management-software', 'Fees'], ['/school-hr-payroll-software', 'HR and payroll'],
  ['/teacher-performance-appraisal-software', 'Faculty appraisal'], ['/library', 'Library'], ['/school-laboratory-inventory-management-software', 'Laboratory and department stock'], ['/school-college-transport-management-software', 'Transport and GPS'],
  ['/visitor-management', 'Visitors'], ['/school-certificate-generation-software', 'Certificates'], ['/secure-school-chat-app', 'Secure chat'], ['/school-task-management-software', 'Tasks'], ['/group-of-colleges-management-software', 'Group of colleges'], ['/branded-mobile-apps-for-schools-colleges', 'Branded apps'],
];

const w = (slug, name, headline, widgets, app, href, label) => ({ slug, name, headline, widgets, app, href, label });
export const workspaces = [
  w('director', 'Chairman or director', 'Three colleges, one view', [{ type: 'table', wide: true, title: 'Colleges today', cols: ['College', 'Students', 'Lectures attended', 'Collected'], rows: [['Arts and Science', '2,846', '86%', '₹18.4 L'], ['Commerce', '1,310', '88%', '₹9.2 L'], ['Pharmacy', '420', '91%', '₹7.8 L']] }, { type: 'line', title: 'Admissions by session', labels: ['23–24', '24–25', '25–26', '26–27'], data: [1190, 1264, 1342, 1455] }, { type: 'progress', title: 'Fee collected', rows: [['Arts and Science', 64], ['Commerce', 71], ['Pharmacy', 58]] }], ['Compare colleges', 'Collection', 'Approvals'], '/group-of-colleges-management-software', 'Group of colleges'),
  w('principal', 'Principal', 'What needs a decision', [{ type: 'queue', title: 'Waiting for you', action: 'Approve', rows: [['Faculty leave, Physics', '2 days'], ['Seminar proposal', 'Commerce'], ['Circular', 'All semesters']] }, { type: 'progress', title: 'Syllabus by department', rows: [['Commerce', 82], ['Computer Science', 74], ['Physics', 69]] }, { type: 'insight', wide: true, title: 'You asked: whose lesson plans are pending?', text: 'Four faculty members have plans waiting for review. Two are in Physics.' }], ['Ask EduBridge AI', 'Approvals', 'Departments'], '/roles/principal'),
  w('admin', 'Administrator', 'Set up the semester', [{ type: 'progress', title: 'New semester', rows: [['Programs and batches', 100], ['Papers and credits', 88], ['Faculty mapping', 72]] }, { type: 'table', title: 'Roles', cols: ['User', 'Roles'], rows: [['Dr. Mehta', 'Faculty, HOD'], ['P. Bedi', 'Accounts']] }, { type: 'list', wide: true, title: 'To finish', rows: [['Elective', 'Open the BCA registration window'], ['Batch', 'Promote semester 2 to semester 3']] }], ['User accounts', 'Programs', 'Login activity'], '/roles/admin'),
  w('iqac', 'IQAC coordinator', 'Follow-ups before the next meeting', [{ type: 'queue', title: 'Evidence to verify', action: 'Verify', rows: [['Blood donation camp report', 'Commerce'], ['Hackathon certificates', 'Computer Science'], ['Plantation photographs', 'Botany']] }, { type: 'list', title: 'Reviews due', rows: [['10 Jan', 'Academic audit, Science'], ['15 Jan', 'Feedback action review']] }, { type: 'kpis', wide: true, items: [['Meetings held', '2', 'this session'], ['Initiatives running', '6', ''], ['Best practices', '3', '']] }], ['IQAC activities', 'Verify evidence', 'Readiness'], '/iqac-management-software', 'IQAC management'),
  w('naac', 'NAAC coordinator', 'Where the cycle stands', [{ type: 'progress', title: 'Metrics verified', rows: [['Teaching-Learning', 58], ['Research', 41], ['Student Support', 63]] }, { type: 'table', title: 'Overdue', cols: ['Metric', 'Owner'], rows: [['Library usage', 'Librarian'], ['Alumni events', 'Dr. Kaur']] }, { type: 'kpis', wide: true, items: [['Metrics', '64', ''], ['Files verified', '184', ''], ['To verify', '27', '']] }], ['Criteria', 'Evidence', 'Overdue items'], '/naac-record-keeping-software', 'NAAC record keeping'),
  w('hod', 'HOD', 'Computer Science this week', [{ type: 'table', wide: true, title: 'Faculty', cols: ['Name', 'Hours', 'Plans', 'Syllabus'], rows: [['Dr. Mehta', '16', '4 / 4', '78%'], ['Ms. Arora', '23', '3 / 4', '71%'], ['Mr. Bansal', '18', '4 / 4', '74%']] }, { type: 'list', title: 'Department', rows: [['Fri', 'Web security workshop, 3 on duty'], ['Mon', 'Lab stock return due']] }, { type: 'kpis', title: 'This session', items: [['Events', '11', 'approved'], ['Awards', '19', 'verified']] }], ['Review plans', 'Add an event', 'Annual report'], '/roles/hod'),
  w('faculty', 'Faculty', 'Today’s lectures', [{ type: 'stops', title: 'Lectures', rows: [['Data Structures, BCA 3', '9:30', 'done'], ['DBMS lab, BCA 3', '10:20', 'now'], ['Advanced Java, MCA 1', '1:30', 'next']] }, { type: 'progress', title: 'Submissions', rows: [['BCA 3, trees and graphs', 81], ['MCA 1, servlets', 64]] }, { type: 'insight', wide: true, title: 'Draft ready', text: 'A 30-mark internal test on trees is ready for your review. Students see it only after you publish.' }], ['Mark attendance', 'Enter marks', 'My research'], '/roles/teacher'),
  w('exam', 'Examination cell', 'From marks to grade cards', [{ type: 'progress', title: 'Marks entered', rows: [['BCA 3', 92], ['B.Com 5', 71]] }, { type: 'table', title: 'Scripts', cols: ['Paper', 'Checked', 'Status'], rows: [['BCA-301', '58 / 64', 'Checking'], ['MCA-101', '40 / 40', 'Returned']] }, { type: 'kpis', wide: true, items: [['Backlogs', '63', ''], ['Reappear', '41', 'registered'], ['Grade cards', '1,204', 'generated']] }], ['Hall attendance', 'Script count', 'Results'], '/college-examination-management-software', 'College examinations'),
  w('placement', 'Placement officer', 'This season’s drives', [{ type: 'table', wide: true, title: 'Drives', cols: ['Company', 'Date', 'Applied', 'Selected'], rows: [['Northwind Tech', '18 Jan', '86', '12'], ['Meridian Bank', '24 Jan', '54', '–'], ['Cobalt Systems', '6 Dec', '74', '19']] }, { type: 'queue', title: 'Offers to follow up', action: 'Done', rows: [['Simran K., MCA', 'Reply due Friday'], ['Karan M., MCA', 'Joining letter']] }, { type: 'bars', title: 'Selected by program', data: [['BCA', 18], ['MCA', 14], ['B.Com', 9], ['BBA', 6]] }], ['Drives', 'Applications', 'Offers'], '/college-placement-management-software', 'Placement management'),
  w('warden', 'Hostel warden', 'Girls’ hostel tonight', [{ type: 'list', title: 'Roll call', rows: [['Present', '142'], ['Leave', '8'], ['Outing', '3 out, due by 8 PM']] }, { type: 'queue', title: 'Outing requests', action: 'Approve', rows: [['Nisha T., room F-11', 'Saturday, home leave'], ['Sana A., room F-12', 'Today, 5 to 7 PM']] }, { type: 'kpis', wide: true, items: [['Vacant beds', '14', ''], ['Visitors inside', '2', ''], ['Complaints open', '3', '']] }], ['Roll call', 'Outings', 'Visitors'], '/college-hostel-management-software', 'Hostel management'),
  w('accounts', 'Accounts', 'Fees, dues and scholarships', [{ type: 'kpis', wide: true, items: [['Today', '₹3,42,000', '96 receipts'], ['Online', '68%', 'of receipts'], ['Overdue', '₹11.2 L', '184 students']] }, { type: 'bars', title: 'Collection this week (₹ lakh)', data: [['Mon', 3.1], ['Tue', 4.4], ['Wed', 3.8], ['Thu', 4.2], ['Fri', 2.9]] }, { type: 'list', title: 'Scholarships', rows: [['12', 'to verify'], ['7', 'sanctioned, payment pending']] }], ['Collect fee', 'Dues', 'Day summary'], '/roles/accounts'),
  w('admissions', 'Admissions', 'Who to call first', [{ type: 'bars', title: 'Enquiries by program', data: [['B.Com', 148], ['BCA', 132], ['BBA', 97], ['MCA', 41]] }, { type: 'queue', title: 'Follow-ups', action: 'Done', rows: [['Ishaan V., BCA', 'Call at 4 PM'], ['Tara N., B.Com', 'Confirm campus visit']] }, { type: 'list', wide: true, title: 'Sources', rows: [['Website', '168'], ['School visits', '121'], ['QR code', '74']] }], ['Follow-ups', 'New enquiry', 'Visits'], '/admission-crm', 'Admissions CRM'),
  w('hr', 'HR', 'Faculty records and payroll', [{ type: 'table', wide: true, title: 'Faculty', cols: ['Name', 'Qualification', 'Experience'], rows: [['Dr. Mehta', 'PhD, Computer Science', '14 years'], ['Ms. Arora', 'MCA, NET', '6 years']] }, { type: 'stops', title: 'December payroll', rows: [['Attendance closed', '30 Dec', 'done'], ['Draft run', '31 Dec', 'now'], ['Payslips', 'After review', 'next']] }, { type: 'queue', title: 'Leave', action: 'Approve', rows: [['Duty leave, conference', '2 days']] }], ['Punch in', 'Leave', 'Payslips'], '/roles/hr'),
  w('library', 'Librarian', 'Issues and returns', [{ type: 'kpis', wide: true, items: [['Issued', '612', ''], ['Overdue', '38', ''], ['Titles', '14,280', '']] }, { type: 'list', title: 'Due today', rows: [['BCA 3', 'Database Systems'], ['B.Com 5', 'Income Tax Law']] }, { type: 'bars', title: 'Issues by department', data: [['CS', 184], ['Com', 211], ['Phy', 96], ['Bot', 72]] }], ['Issue a book', 'Return', 'Search'], '/roles/library'),
  w('transport', 'Transport manager', 'Buses and drivers', [{ type: 'table', wide: true, title: 'Live fleet', cols: ['Bus', 'Route', 'On board', 'Status'], rows: [['Bus 2', 'City', '34', 'On time'], ['Bus 5', 'Highway', '41', '6 min late']] }, { type: 'list', title: 'Papers expiring', rows: [['12 Jan', 'Bus 5 fitness certificate']] }, { type: 'kpis', title: 'Today', items: [['Trips', '8', ''], ['Late', '1', '']] }], ['Live map', 'Trips', 'Fuel entry'], '/roles/transport'),
  w('student', 'Student', 'My semester', [{ type: 'line', title: 'SGPA', labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'], data: [7.4, 7.8, 8.1, 8.4] }, { type: 'list', title: 'Today', rows: [['9:30', 'Data Structures, marked present'], ['Due', 'DBMS assignment, Friday'], ['Drive', 'Northwind Tech, apply by 10 Jan']] }, { type: 'kpis', wide: true, items: [['Attendance', '88%', 'this semester'], ['Credits', '84', 'earned'], ['Backlogs', '0', '']] }], ['My timetable', 'Grade card', 'Placement drives'], '/roles/student-parent', 'Student app'),
];

// College-only workspaces, listed after the 96 modules of the printed brochure directory.
export const collegeWorkspaces = [
  ['NAAC Record Keeping', 'Accreditation cycles, criteria, metrics, owners and verified evidence.', '/naac-record-keeping-software'],
  ['IQAC Activities and Follow-ups', 'Meetings, audits, feedback reviews, best practices and actions taken.', '/iqac-management-software'],
  ['Hostel Management', 'Rooms, beds, roll call, outings, visitors, complaints and charges.', '/college-hostel-management-software'],
  ['Training and Placement Cell', 'Recruiters, drives, rounds, offers and joining.', '/college-placement-management-software'],
  ['Internship Management', 'Companies, mentors, logbooks, reports and evaluation.', '/college-placement-management-software'],
  ['Alumni Network', 'Directory, events, mentoring and career opportunities.', '/college-alumni-management-software'],
  ['Convocation and Degree Records', 'Eligibility, no-dues, registration and degree collection.', '/college-alumni-management-software'],
  ['Research and Publications', 'Papers, funded projects, patents, conferences and FDPs.', '#departments'],
  ['Subject Registration', 'Core, elective and optional papers with credit and seat limits.', '#academics'],
  ['University Enrolment Records', 'Registration numbers, ABC and APAAR IDs, migration details.', '#academics'],
  ['Projects and Dissertations', 'Guides, milestones, reports, viva and evaluation.', '#academics'],
  ['Student Mentoring', 'Mentors, meetings, concerns and action plans.', '#academics'],
  ['Student Leave and On-Duty', 'Leave and official duty with lecture-level attendance protection.', '#academics'],
  ['Faculty Workload', 'Weekly lecture, practical and tutorial hours against targets.', '/college-timetable-software'],
  ['Grade Cards and Transcripts', 'Semester grade cards and consolidated transcripts.', '/college-examination-management-software'],
  ['Scholarships and Financial Aid', 'Schemes, applications, sanction and payment.', '#campus'],
  ['Grievance and Anti-Ragging', 'Confidential cases with handlers, follow-ups and resolution.', '#campus'],
  ['Clubs, NSS and NCC', 'Members, activities, attendance, points and service hours.', '#campus'],
];

export const guide = [
  { q: 'How does a college ERP improve placement tracking?', a: 'It keeps recruiters, drives, applications, interview rounds and offers on one record. The placement cell can see who is shortlisted, who has an offer and who has joined, without rebuilding a spreadsheet after each drive.', link: ['/college-placement-management-software', 'Placement management'] },
  { q: 'How can colleges manage hostel and academic fees?', a: 'Tuition, examination, laboratory and transport fees run through the main fee module with online payment and receipts. Hostel, mess, deposit and damage charges are recorded in the hostel workspace, where the warden and accounts team can see what is due.', link: ['/college-hostel-management-software', 'Hostel management'] },
  { q: 'How does AI improve higher education management?', a: 'It shortens first drafts and routine reading. AI can draft a lesson plan or question paper, suggest marks for a scanned answer sheet, or answer a principal’s question from live records. A faculty member or administrator approves the academic result.', link: ['/ai-assessment-evaluation-school', 'AI assessment and evaluation'] },
  { q: 'How does an ERP support multi-campus management?', a: 'Each college keeps its own programs, faculty, fees and timetable. The management team can compare admissions, attendance and collection across colleges. Access follows each person’s role and campus.', link: ['/group-of-colleges-management-software', 'Group of colleges'] },
];

export const newFaqs = [
  { q: 'Does EduBridge include IQAC and NAAC record keeping?', a: 'Yes. The college edition has a workspace for accreditation cycles, criteria, metrics, evidence and IQAC activities. IQAC is the Internal Quality Assurance Cell. NAAC is the National Assessment and Accreditation Council. The workspace helps you prepare. It does not submit to NAAC or guarantee any outcome.' },
  { q: 'Can students choose elective papers, as under CBCS or the NEP?', a: 'Yes. You can offer core, elective and optional papers with credits, choice limits and seat limits, and approve each student’s choice. EduBridge also stores ABC and APAAR IDs. It keeps these numbers on record and does not transfer credits to the Academic Bank of Credits.' },
  { q: 'Is there hostel management for colleges?', a: 'Yes. It covers hostels, rooms, beds, allocation, roll call, outings, visitors, complaints and charges.' },
  { q: 'Can we track research papers, grants and faculty development programmes?', a: 'Yes. Faculty submit publications, funded projects, patents, conferences and FDPs with supporting files. A coordinator verifies them.' },
];

const pick = ['2RFH3EOK8Kc', 'nrpk6xyWbaE', 'JGlX1PpvmOI', 'jX8am6fMDHk', 'jG-uM6xrF3s', '8um_6WRSo7s'];
const retitle = { 'JGlX1PpvmOI': 'Exam seating and invigilator allocation', 'jX8am6fMDHk': 'Question papers and answer-sheet evaluation' };
export const videos = pick.map((id) => { const v = allVideos.find((x) => x.id === id); return retitle[id] ? { ...v, title: retitle[id] } : v; });
