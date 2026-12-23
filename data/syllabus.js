// Copy for /ai-syllabus-breakup-school. Feature status was checked on 2026-12-23 against the ERP code
// (syllabus breakdown, AI import, tracker, academic calendar, department and performance modules, web and staff app).
// 'live' = works today. Things the ERP does not do are listed in `notYet` and in the FAQs. People and numbers are samples.

export const definition = [
  'Syllabus breakup software turns a year’s syllabus into units with topics, teaching periods and a planned month. The school then uses that plan to follow what has been taught.',
  'EduBridge does this inside the school ERP. AI reads your syllabus document and fills in the units. The teacher checks them, and the coordinator approves the plan.',
];
export const quickFacts = [
  ['What AI does', 'Reads a PDF, scan or photo and prepares the units. It does not make up topics or periods that are missing.'],
  ['What teachers do', 'Correct the draft, add periods and months, and submit it.'],
  ['What leaders see', 'Which units are completed, by class, subject and teacher.'],
  ['Where it runs', 'Planning and tracking on the web. Approvals and lesson plans also in the staff app.'],
];

export const documentFeatures = [
  ['PDF, scanned PDF, photo or screenshot', 'live', 'One file, up to 25 MB. Handwriting can be read too.'],
  ['Units, topics, subtopics, periods and month', 'live', 'Taken from the document when they are there.'],
  ['Weak readings marked for review', 'live', 'Anything read with less than 75% confidence is flagged.'],
  ['Every field can be edited', 'live', 'Rows can be added or removed before saving.'],
  ['Typed entry without AI', 'live', 'Also with book reference and overall objectives.'],
];
export const calendarFeatures = [
  ['Session dates and weekly offs', 'live'],
  ['Holidays, vacations, exams and events', 'live', 'Also parent meetings, training and results.'],
  ['Syllabus deadlines on the calendar', 'live'],
  ['Calendar events read from a document by AI', 'live', 'Checked by the school before they are added.'],
  ['Calendar shared with staff and students', 'live', 'On the web, in the apps and as a PDF.'],
];
export const trackFeatures = [
  ['Completion by class, subject and teacher', 'live', 'Each class has one combined figure.'],
  ['Status of every unit', 'live', 'From not started to completed.'],
  ['Linked worksheets, tests and class average', 'live', 'Shown beside each unit.'],
  ['Units that need reinforcement', 'live', 'The default target is a 60% class average.'],
  ['Filters for term and approval status', 'live'],
  ['Progress on units due by month', 'live', 'Part of the teacher performance record.'],
];
export const approvalFeatures = [
  ['A teacher assigned to each class and subject', 'live', 'Set by the admin or coordinator.'],
  ['Submit, approve, or return with a reason', 'live', 'One approval step.'],
  ['Plan locked once submitted', 'live', 'A coordinator or admin can still change it.'],
  ['Pending approvals in the action inbox', 'live', 'On the web and in the staff app.'],
];
export const reports = [
  ['Syllabus breakup PDF', 'With the school name and logo, topics, periods, month and approval status.'],
  ['Completion tracker', 'Class, subject and teacher on screen, down to each unit.'],
  ['Pending approvals', 'Class, subject, teacher, session, term and submission time.'],
  ['Department overview', 'Breakups, approved breakups and lesson plans for each teacher.'],
  ['Teacher syllabus record', 'Units due by the month and how many have a completed lesson plan.'],
  ['Academic calendar PDF', 'Holidays, exams, events and deadlines for the session.'],
];
export const notYet = [
  'Counting available periods from the calendar or timetable', 'Week-by-week and period-by-period plans', 'Moving the plan automatically after a holiday',
  'Separate completion figures for each section', 'Periods taken compared with periods planned', 'Excel export and a full approval history',
];

export const roles = [
  { id: 'teacher', label: 'Teacher', head: 'Plan once, then teach from it', where: 'Web, with lesson plans in the staff app', href: '',
    does: ['See the classes and subjects assigned for syllabus work', 'Import the syllabus with AI, or type it', 'Set periods and a month for each unit', 'Read the reason when a plan is returned', 'Create lesson plans from a unit and mark them completed'],
    view: ['My syllabus plans', ['Class', 'Subject', 'Status'], [['Class 8', 'Science', 'Approved'], ['Class 9', 'Science', 'Returned'], ['Class 10', 'Science', 'Draft']]] },
  { id: 'coordinator', label: 'Academic Coordinator', head: 'Approve plans and see who is stuck', where: 'Web, with approvals in the staff app',
    does: ['Assign a teacher to each class and subject', 'Review topics and periods before approving', 'Return a plan with a written reason', 'Follow completion by class, subject and teacher', 'Keep holidays, exams and deadlines on the calendar'],
    view: ['Waiting for approval', ['Plan', 'Teacher', 'Submitted'], [['8, Science', 'Ms. Rao', 'Today'], ['10, Mathematics', 'Mr. Arora', 'Yesterday'], ['12, Economics', 'Ms. Thomas', '2 days ago']]] },
  { id: 'hod', label: 'Head of Department', head: 'See the department’s planning in one table', where: 'Web and staff app',
    does: ['See teachers with their classes and subjects', 'Count breakups and approved breakups', 'See lesson plans made and completed by each teacher', 'Give a department task to a teacher'],
    view: ['Science department', ['Teacher', 'Breakups', 'Lessons done'], [['Ms. Rao', '3', '14 of 18'], ['Ms. Bedi', '2', '9 of 15'], ['Mr. Paul', '2', '11 of 12']]] },
  { id: 'principal', label: 'Principal', head: 'Know the position before the meeting', where: 'Web',
    does: ['See completion for the school and each class', 'Open a subject to see the unit that is holding it back', 'Approve or return a plan when needed', 'Ask the AI assistant about a class’s syllabus'],
    view: ['Completion by class', ['Class', 'Units', 'Completed'], [['Class 8', '9 of 24', '38%'], ['Class 10', '9 of 24', '38%'], ['Class 12', '5 of 16', '31%']]] },
];

export const carries = [
  { t: 'AI lesson plan', x: 'The teacher picks the unit, and AI drafts the lesson from its topics.', eg: 'Objectives, a role play about a confused canteen, resources, homework and a short check.', href: '/ai-lesson-plan-generator-school', link: 'Explore AI Lesson Plan Generator' },
  { t: 'AI worksheet', x: 'A worksheet linked to the unit counts as practice in the tracker.', eg: 'Five short cases. Students name the principle and quote the line that shows it.', href: '/ai-worksheet-generator-school', link: 'See AI worksheets' },
  { t: 'Online or paper test', x: 'The test is linked to the same unit, so its average shows beside it.', eg: 'Ten marks on Fayol’s principles, online or on paper.', href: '/ai-assessment-evaluation-school', link: 'See AI assessment and evaluation' },
  { t: 'Unit status', x: 'The unit is completed when the lesson, worksheet, test and results are in and the class reaches the target.', eg: 'Class average 68%, target 60%. Status: completed.', href: '/lms', link: 'Experience EduBridge LMS' },
  { t: 'Question papers', x: 'Full papers are built in QuestionForge, a separate workspace where the teacher chooses the chapters again.', eg: 'Pick the chapters you have finished, then set marks and difficulty.', href: '/questionforge', link: 'See QuestionForge AI' },
];

export const stages = [
  ['Primary', 'Class 3, English', 'Short units with reading, writing and speaking. Often two or three weeks each.'],
  ['Middle', 'Class 8, Science', 'Units with practical work, such as the starch test, need an extra period.'],
  ['Secondary', 'Class 10, Mathematics', 'Leave time before the boards. Put longer units in the first term.'],
  ['Senior secondary', 'Class 12, Accountancy', 'Later units build on earlier ones, so order matters more than speed.'],
];

export const devices = [
  ['Create or import a syllabus breakup', 'Yes', 'No'], ['Approve or return a plan', 'Yes', 'Yes'], ['Create a lesson plan from a unit', 'Yes', 'Yes'], ['Mark a lesson plan completed', 'Yes', 'Yes'],
  ['Academic calendar', 'Yes', 'Yes'], ['Syllabus completion tracker', 'Yes', 'No'], ['Department overview', 'Yes', 'Yes'],
];

export const comparison = [
  ['Annual plan', 'Typed again for each class', 'Read from your document, then corrected'],
  ['Chapters and topics', 'Different layout for each teacher', 'Same fields for every subject'],
  ['Teaching periods', 'Written in a register', 'Entered for each unit'],
  ['Records', 'Files on several computers', 'One plan per class, subject, session and term'],
  ['Completion', 'Teacher reports a percentage', 'Follows lessons, worksheets, tests and results'],
  ['Academic review', 'Signed on paper', 'Approved or returned with a reason'],
  ['Teacher coordination', 'Meetings and messages', 'Assigned teacher and status on every plan'],
  ['Class view', 'Collected before a meeting', 'Open the tracker'],
  ['Subject view', 'Separate sheets', 'Each subject, down to the unit'],
  ['Lesson plans', 'Written separately', 'Started from the unit'],
  ['Tests', 'No link to the plan', 'Linked to the unit'],
  ['Reports to leaders', 'Compiled by hand', 'Tracker, department overview and PDF'],
];

export const faqs = [
  { q: 'What is syllabus breakup software?', a: 'It is software that divides a year’s syllabus into units with topics, teaching periods and a planned month, and then shows how much has been completed.' },
  { q: 'How does AI generate syllabus breakup?', a: 'You upload a syllabus as a PDF, scan or photo. AI reads the units, topics, periods, months and remarks into an editable table. It does not invent details that are missing from the document.' },
  { q: 'Can teachers create month-wise syllabus plans?', a: 'Yes. Each unit has a planned month, such as July or Apr-May 2026. A plan can cover the full year, Term 1 or Term 2.' },
  { q: 'Can schools allocate teaching periods to individual chapters?', a: 'Yes. The teacher enters the number of periods for each unit. The planning tool on this page can help you work out a figure.' },
  { q: 'Can AI create syllabus plans from curriculum documents?', a: 'Yes, from a PDF, JPG, PNG or WEBP file up to 25 MB. Rows that were hard to read are flagged, and nothing is saved until the teacher saves it.' },
  { q: 'Can schools monitor syllabus completion?', a: 'Yes. The tracker shows completion for each class, subject and teacher. A unit counts as completed when its lesson, worksheet, test and results are recorded and the class average reaches the target.' },
  { q: 'Can principals monitor teacher-wise syllabus progress?', a: 'Yes. The tracker names the teacher for each plan. The teacher performance record also shows units due by the month and how many have a completed lesson plan.' },
  { q: 'Can academic coordinators approve syllabus plans?', a: 'Yes. They can approve a plan or return it with a reason, on the web or in the staff app. Principals and admins can also approve. There is one approval step.' },
  { q: 'Can teachers edit AI-generated syllabus plans?', a: 'Yes. Every field can be edited before saving and while the plan is a draft or has been returned. It is locked for the teacher once submitted.' },
  { q: 'Can syllabus planning account for school holidays?', a: 'The ERP has an academic calendar with holidays, exams and syllabus deadlines, which teachers can check while planning. It does not subtract holidays from the plan automatically. The planning tool on this page does that sum for you.' },
  { q: 'Can syllabus breakup connect with the school timetable?', a: 'Both use the same classes, subjects and teachers. The timetable does not calculate syllabus periods automatically, so the teacher enters them.' },
  { q: 'What happens when syllabus completion is delayed?', a: 'The unit stays open in the tracker with its status, and it lowers the teacher’s figure for units due by the month. The coordinator then decides what to change. The plan is not rescheduled automatically.' },
  { q: 'Can syllabus plans connect with AI lesson plans?', a: 'Yes. A teacher chooses a unit from the breakup and AI drafts a lesson plan from it. The lesson plan stays linked to the unit.' },
  { q: 'Can syllabus planning support examination preparation?', a: 'Yes. You can see which units are still open before an exam and give a worksheet or test on them. Exam dates are kept in the academic calendar.' },
  { q: 'Is EduBridge suitable for CBSE and state board schools?', a: 'Yes. Schools enter their own syllabus, so it also works for CISCE schools. EduBridge is not affiliated with any board, and the school checks its plan against the official syllabus.' },
  { q: 'Can teachers update syllabus progress using mobile devices?', a: 'Yes, through lesson plans. A teacher can mark a lesson plan completed in the staff app on Android or iOS. Creating a breakup and opening the tracker are done on the web.' },
  { q: 'Does EduBridge include academic reporting?', a: 'Yes. There is a printable breakup PDF, a completion tracker, a department overview and a teacher syllabus record. Excel export of the tracker is not available today.' },
  { q: 'What is the difference between syllabus breakup and lesson planning?', a: 'A syllabus breakup covers the whole session: which units, how many periods and in which month. A lesson plan covers one topic: what the class will do and how the teacher will check learning.' },
  { q: 'How does syllabus management connect with the LMS?', a: 'Lesson plans, worksheets and tests in the LMS can be linked to a syllabus unit. Those links are what move the unit towards completed.' },
  { q: 'How can schools request a live demonstration?', a: 'Use Book a Free Live Demo on this page, call or WhatsApp +91 94178 73297, or write to info@edubridgeerp.in. Bring one syllabus file and we will import it with you.' },
];

export const hub = [
  ['Teach and assess', [['/lms', 'AI-powered LMS'], ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'], ['/ai-worksheet-generator-school', 'AI worksheet generator'], ['/ai-assessment-evaluation-school', 'AI assessment and evaluation'], ['/questionforge', 'QuestionForge AI']]],
  ['Plan the session', [['/school-timetable-software', 'School timetable software'], ['/modules/academic-calendar', 'Academic calendar'], ['/school-examination-management-software', 'Examination management'], ['/roles/hod', 'HOD and department'], ['/teacher-performance-appraisal-software', 'Teacher performance']]],
  ['See the whole school', [['/school-management-system', 'School management system'], ['/ai-school-management-software', 'AI school management software'], ['/teacher-360-view', 'Teacher 360° view'], ['/roles/principal', 'Principal dashboard'], ['/case-studies/ai-academic-workflow', 'AI academic workflow case study']]],
];
