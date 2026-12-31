// Copy for /cbse-school-erp-lms. Claims follow the checked fact files of the linked pages (data/syllabus.js, lms.js,
// lessonPlan.js, invigilation.js, reportCards.js, accountsPage.js). Check those before adding a feature here.
// Never claim CBSE approval or affiliation, or describe any mark structure below as the official CBSE scheme.
// The previews are line drawings without names, marks or figures, so nobody takes them for product screens.
import { videos as allVideos } from './schoolSystem.js';

export const sections = [
  ['platform', 'Platform'], ['academics', 'Academics & LMS'], ['assessment', 'Assessment & AI'], ['exams', 'Exams'],
  ['report-cards', 'Report cards'], ['operations', 'School operations'], ['videos', 'Videos'], ['brochure', 'Brochure'], ['faq', 'FAQs'],
];

export const tour = [
  { id: 'syllabus', label: 'Syllabus', title: 'The syllabus becomes a plan', text: 'AI reads your syllabus file into units, periods and months. The coordinator approves it.', href: '/ai-syllabus-breakup-school', link: 'Syllabus breakup' },
  { id: 'lesson', label: 'Lesson', title: 'The plan becomes a lesson', text: 'The teacher picks a topic, edits the AI draft and sets homework.', href: '/ai-lesson-plan-generator-school', link: 'Lesson plans' },
  { id: 'test', label: 'Assessment', title: 'The lesson becomes a test', text: 'Run it online or on paper. AI suggests marks for written answers and the teacher decides.', href: '/ai-assessment-evaluation-school', link: 'AI assessment' },
  { id: 'exam', label: 'Exam', title: 'Exam day is already arranged', text: 'Date sheet, mixed-class seating and invigilation duties are planned in one place.', href: '/school-examination-management-software', link: 'Exam management' },
  { id: 'report', label: 'Report card', title: 'Marks arrive on the report card', text: 'The marks teachers enter fill the report card format your school designed.', href: '/custom-report-card-designer-school', link: 'Report card designer' },
];

export const erpLms = [
  { t: 'The ERP runs the school', x: 'Admissions, attendance, fees, exams, staff, transport and communication use one set of student and employee records.', href: '/school-management-system', link: 'See the full school management system' },
  { t: 'The LMS runs learning', x: 'Lesson plans, study material, assignments, tests and online classes use the same classes, sections and subjects.', href: '/lms', link: 'Explore the AI-powered LMS' },
  { t: 'People make the decisions', x: 'AI prepares drafts and suggests marks. Teachers and authorised staff review them before they count.', href: '/ai-school-management-software', link: 'See the AI workflows' },
];

export const academics = [
  { t: 'Break up the syllabus', x: 'Upload a PDF, scan or photo. AI reads the units, topics, periods and months that are in it, and the teacher corrects the draft.', href: '/ai-syllabus-breakup-school', link: 'AI syllabus breakup' },
  { t: 'Get it approved and follow it', x: 'The coordinator approves the plan or returns it with a reason. The school then sees which units are complete by class and subject.', href: '/roles/coordinator', link: 'Coordinator workspace' },
  { t: 'Plan the lesson', x: 'AI drafts objectives, activities and homework for a topic in the syllabus. The teacher edits the plan before using it.', href: '/ai-lesson-plan-generator-school', link: 'AI lesson plans' },
  { t: 'Teach, share and set work', x: 'Give the class study material, worksheets, assignments and diary notes, or hold a live class on Zoom.', href: '/lms', link: 'LMS for schools' },
];

export const aiSplit = [
  ['Question papers', 'Drafts questions from your syllabus topics and blueprint', 'Edits the questions and approves the paper'],
  ['Handwritten answers', 'Reads the scanned sheet and suggests marks with a reason', 'Accepts or changes the marks for each question'],
  ['Objective answers', 'Marks them automatically in online tests', 'Chooses when results are released'],
  ['Topic analysis', 'Shows the topics where the class lost marks', 'Decides what to teach again'],
];

export const examSteps = [
  ['Date sheet', 'Set papers, dates and sessions for each class.', '/school-exam-scheduling-software'],
  ['Seating plan', 'Check room capacity, mix classes and print hall charts.', '/exam-seating-plan-software'],
  ['Invigilation', 'Assign duties. Teachers accept or decline in the app.', '/exam-invigilation-management-software'],
  ['Answer scripts', 'Track collection, handover, checking and returns.', '/school-answer-script-management-software'],
  ['Marks entry', 'Enter marks on web or mobile, then lock them.', '/school-exam-marks-entry-software'],
  ['Result analysis', 'Compare classes, subjects, students and exams.', '/exam-result-analysis-software'],
];

// Example structures from the report card designer page. The school defines its own.
export const structures = [
  { id: 'pre', label: 'Pre-primary', cols: ['Emerging', 'Growing', 'Confident'], rows: ['Language', 'Numbers', 'Social skills', 'Creative work'], text: 'Skills shown as stages of progress, with the teacher’s remarks and attendance.' },
  { id: 'primary', label: 'Classes I–V', cols: ['Written', 'Activity', 'Oral'], rows: ['English', 'Hindi', 'Mathematics', 'EVS'], text: 'Marks beside activity and oral work, with co-scholastic grades.' },
  { id: 'middle', label: 'Classes VI–VIII', cols: ['Periodic', 'Internal', 'Term exam'], rows: ['English', 'Mathematics', 'Science', 'Social Science'], text: 'Periodic, internal and term components, so parents can compare one term with another.' },
  { id: 'secondary', label: 'Classes IX–X', cols: ['Theory', 'Internal'], rows: ['English', 'Mathematics', 'Science', 'Social Science'], text: 'Theory and internal marks with maximum marks, grades and percentage.' },
  { id: 'senior', label: 'Classes XI–XII', cols: ['Theory', 'Practical', 'Internal'], rows: ['English', 'Physics', 'Chemistry', 'Mathematics'], text: 'Theory, practical and internal columns that follow each subject and stream.' },
];
export const reportPoints = ['Your own terms, components and grade bands', 'Scholastic marks and co-scholastic grades', 'Attendance, health and teacher remarks', 'One PDF for a class, up to 250 cards'];

export const operations = [
  ['Fees and accounts', 'Fee structures, online payments, reminders, dues and PDF or Excel reports.', '/school-fee-management-software'],
  ['Attendance', 'Daily attendance linked to student records and reports.', '/school-attendance-management-software'],
  ['School timetable', 'Class and teacher timetables, with teacher clashes flagged before saving.', '/school-timetable-software'],
  ['Transport', 'Routes, buses, live tracking and month-wise transport fees.', '/school-college-transport-management-software'],
  ['HR and payroll', 'Staff records, leave, attendance and salary processing.', '/school-hr-payroll-software'],
  ['Communication', 'Notices and messages for staff, students and families.', '/school-communication-software'],
  ['Parent app', 'Homework, diary, results and fees on the family’s phone.', '/parent-app-for-schools'],
  ['Admissions', 'Enquiries, forms and tests that lead to a student record.', '/school-admission-management-software'],
];

export const videos = ['jX8am6fMDHk', 'JGlX1PpvmOI', 'ObbbYkWbT5U', 'Mrq-GG5RZnQ', '7OnB0fdPtGc'].map((id) => allVideos.find((v) => v.id === id));

export const related = [
  ['/state-board-school-erp-lms', 'ERP and LMS for state board schools'],
  ['/best-school-erp-punjab', 'Choosing a school ERP in Punjab'],
  ['/ai-entrance-exam-software', 'AI entrance exam software'],
  ['/ai-question-paper-generator-school', 'AI question paper generator'],
  ['/ai-result-analyzer-for-schools', 'AI Result Analyzer for Excel results'],
  ['/cbse-analyzer', 'Free CBSE Result Analyzer'],
  ['/how-to-choose-school-erp', 'How to choose a school ERP'],
  ['/pricing', 'EduBridge pricing'],
  ['/modules', 'All ERP modules'],
];

export const faqs = [
  { q: 'What is a CBSE school ERP with LMS?', a: 'It is one system for running a CBSE school and supporting its teaching. The ERP handles records, fees, attendance, exams and staff. The LMS handles lesson plans, study material, assignments and tests. In EduBridge both use the same classes, subjects and students.' },
  { q: 'Can EduBridge support different CBSE assessment structures?', a: 'Yes. Schools can configure terms, components, marks, grades and report-card structures to match their approved academic scheme. If the scheme changes, authorised staff can update the setup.' },
  { q: 'Does EduBridge support CBSE examination operations beyond marks entry?', a: 'Yes. Supported workflows include exam setup, date sheets, seating plans, invigilation, answer-script processes, marks, results and report cards.' },
  { q: 'Is EduBridge approved by or affiliated with CBSE?', a: 'We do not claim CBSE approval or affiliation. EduBridge is independent software that a school configures for its own processes. The school remains responsible for following the current CBSE rules and circulars.' },
  { q: 'Can EduBridge analyse CBSE board results?', a: 'Yes. The free CBSE Result Analyzer reads the official Class 10 or Class 12 result TXT file and prepares summaries, toppers and subject-wise performance. School exam results are analysed separately from the marks entered in the ERP.' },
  { q: 'Can EduBridge be configured around an institution’s existing process?', a: 'Yes. Academic, administrative and operational workflows can be configured to suit the school’s structure, roles and policies.' },
  { q: 'Does EduBridge replace teacher judgement with AI?', a: 'No. AI prepares drafts and suggests marks. Teachers or authorised staff review the output and keep the final decision.' },
  { q: 'Does EduBridge include both ERP and LMS capabilities?', a: 'Yes. School operations, learning, assessments and academic planning are part of the same platform, with a workspace for each role.' },
];
