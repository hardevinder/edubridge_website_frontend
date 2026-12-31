// Copy and facts for /ai-result-analyzer-for-schools and its home page section.
// Every claim was checked on 2026-12-31 in the product's code (~/edubridge-result-analyzer) and its public demo.
// Figures come from the product's own fictional demo school (data/resultAnalyzerDemo.json). Never present them as a real school's results.

const APP = 'https://result.edubridgeerp.in';
export const PATH = '/ai-result-analyzer-for-schools';
export const links = { app: `${APP}/`, demo: `${APP}/demo`, contact: '/contact' };
export const sampleFile = (name) => `${APP}/samples/files/${name}`;

// The live platform says "Registration opens soon" (REGISTRATION_OPEN=false there on 2026-12-31).
// Change this to true on the day registration opens; the notes on the page then disappear.
export const registrationOpen = false;
export const registrationNote = 'School registration opens soon. The live demo is open today, and nothing in it needs a sign-in.';

// Name, date and length are from the public YouTube page (checked 2026-12-31).
export const video = {
  id: 'OnkAetSF9xU',
  name: 'AI Result Analyzer for Schools | Excel Result Analysis & CBSE Pre-Board Reports | EduBridge ERP',
  title: 'EduBridge AI Result Analyzer: product demonstration',
  description: 'See one Excel upload become dashboards, a Pre-Board comparison, report cards, a management presentation and academic recommendations. The demonstration uses a fictional school.',
  poster: '/images/result-analyzer/video.webp',
  thumbnail: 'https://i.ytimg.com/vi/OnkAetSF9xU/maxresdefault.jpg',
  embed: 'https://www.youtube-nocookie.com/embed/OnkAetSF9xU',
  date: '2026-12-31T00:49:13-08:00',
  sec: 223,
};

const img = (name, width, height, alt) => ({ src: `/images/result-analyzer/${name}.webp`, width, height, alt });

export const steps = [
  { title: 'Find your school and register', short: 'Register', text: 'Look up your school by its 11-digit UDISE code, confirm the details and create an account as an authorised member of staff.', points: ['Works with your UDISE code', 'If the lookup does not have your school, enter the details yourself'], image: img('step-register', 560, 325, 'Registration form asking for name, designation, email, phone and password') },
  { title: 'Get your school verified', short: 'Verify', text: 'A UDISE code is public, so it cannot prove who is registering. EduBridge confirms your school through its official phone, email or documents. If we have already confirmed the official email, a 6-digit code sent there verifies the school at once.', points: ['Add your logo and design report cards while you wait', 'Result upload stays locked until the school is verified'], image: img('step-verify', 964, 234, 'Verification status: registered, school check in progress, first free examination next') },
  { title: 'Upload results from Excel', short: 'Upload', text: 'Add the .xlsx or .csv files your teachers already keep. One sheet, many sheets, merged headings, theory and practical columns are all read. You confirm what each column means before anything is saved.', points: ['No fixed template to fill', 'AB, EX and blank cells are never read as zero marks'], image: img('step-upload', 964, 430, 'Column mapping screen where each Excel heading is matched to a subject and its maximum marks') },
  { title: 'Validate, then analyze', short: 'Validate', text: 'Marks above the maximum, repeated students, wrong entries and missing marks are listed with their row. Correct them on screen or fix the file and upload it again.', points: ['Every problem names its sheet, row and column', 'Totals and grades follow the rules your school sets'], image: img('step-validate', 964, 550, 'Validation screen listing five problems with row, column and a box for the correct value') },
  { title: 'Explore academic dashboards', short: 'Explore', text: 'Open the principal’s dashboard and filter by class, section, stream or subject. Select a subject, a grade or a support group to see the students behind the figure.', points: ['School, class, section, stream and subject views', 'Teachers see only what is assigned to them'], image: img('principal', 1611, 1158, 'Principal’s dashboard of the fictional demo school with key figures, subject averages and priorities') },
  { title: 'Generate reports and improvement plans', short: 'Report', text: 'Create report cards, the principal’s report, an editable PowerPoint and Excel registers with your school name, logo and colours. Approve recommendations, form remedial groups and set actions with dates.', points: ['PDF, PowerPoint and Excel', 'Plans carry an owner and a due date'], image: { ...img('docs/presentation-5', 1201, 675, 'Slide from the management presentation showing marks and grade distribution') } },
];

export const tour = [
  { tab: 'Principal’s dashboard', title: 'Principal’s academic dashboard', text: 'The whole examination on one screen: students assessed, pass rate, average, highest marks, students who need support and the change since the last examination.', points: ['What to act on first, with the evidence beside it', 'Filters for class, section, stream, subject and level'], image: img('principal', 1611, 1158, 'Principal’s academic dashboard with pass rate 94.6% and average 68.22% for a fictional school') },
  { tab: 'School performance', title: 'School performance analysis', text: 'A heatmap places every section against every subject, so a weak spot shows up without reading twelve mark sheets.', points: ['Performance levels across the school', 'Theory compared with practical, project or internal marks'], image: img('heatmap', 1611, 983, 'Heatmap of average marks for each section and subject') },
  { tab: 'Class and section', title: 'Class-wise and section-wise result analysis', text: 'See students, average, median, highest, lowest, pass rate and support numbers for each class and section. Tick two rows to compare them.', points: ['Sections of one class can be compared directly', 'Streams in Classes XI and XII have their own view'], image: img('sections', 1611, 924, 'Table of twelve sections with average, median, pass rate and students needing support') },
  { tab: 'Subject', title: 'Subject-wise result analysis', text: 'Averages use percentages, so a 70-mark theory paper and a 50-mark practical can be read together. Open a subject for its sections, spread of marks and grades.', points: ['Results for every section that takes the subject', 'Subject report as PDF or Excel'], image: img('subjects', 1611, 907, 'Table of 22 subjects with average, median, pass rate and students needing support') },
  { tab: 'Grades and marks', title: 'Grade and marks distribution', text: 'Two schools can share an average and have very different classes. The spread shows how many students sit in each grade and each band of marks.', points: ['Grade scales can be set for your school', 'Select a grade to list its students'], image: img('grades', 1611, 555, 'Grade distribution ring and a column chart of students in each band of marks') },
];

export const student360 = { image: img('student', 1611, 1320, 'Student 360 page for a fictional Class XII student with marks, class averages and trend') };
export const support = { image: img('support', 810, 712, 'Bar chart of students needing support in each subject, led by Mathematics with 29') };
export const groupsImage = img('groups', 964, 500, 'Remedial groups screen with a planned Class X Mathematics group and suggested groups');

// Word for word from the fictional demo.
export const recommendations = [
  ['Mathematics', 'Plan extra practice for 29 students', 'Average 61.34%, pass rate 95.9% (283 of 295 assessed).', 'Re-teach the two or three question types most often lost, then set short daily practice of 5 to 6 mixed problems with worked steps checked.'],
  ['Accountancy', 'Plan extra practice for 13 students', 'Average 57.46%, pass rate 95.4% (83 of 87 assessed).', 'Practise complete formats: journal, ledger and final accounts, with working notes. Use one full problem per session and correct it together.'],
  ['Whole school', 'Focus first on 50 students close to a passing mark', 'These students are within 5 percentage points of the passing mark in at least one subject.', 'Go through each answer script with the student, pick three question types to secure, and give one timed attempt each week.'],
];

// Agreed actions from the demo's academic improvement plan.
export const actions = [
  ['Return and discuss answer scripts in every section', 'Class teachers', '8 January 2027', 'In progress'],
  ['Hold a subject heads review of theory paper gaps', 'Ms. Farah Siddiqui', '11 January 2027', 'Planned'],
  ['Run a short progress test for support groups', 'Mr. Sameer Kohli', '22 January 2027', 'Planned'],
];

export const fixedRules = ['Totals, percentages and averages', 'Grades and pass results, by the rules your school sets', 'Comparisons between examinations', 'Students near or below the support level', 'The standard recommendations, each quoting its figures'];
export const aiHelps = ['Extra ideas and wording for recommendations', 'Suggestions for matching unusual column headings', 'Works from grouped figures and headings, not student names', 'A person approves each suggestion before it appears in a report', 'Off unless it is switched on, and nothing depends on it'];

const page = (key, w = 909, h = 1287) => ({ key, w, h });
export const documents = [
  { id: 'principal', title: 'Principal’s examination report', type: 'PDF', pages: 13, start: 2, file: 'Pre-Board-II-principal-analysis.pdf', text: 'Executive summary, overall results, class and subject analysis, and priorities to act on.', ...page('principal') },
  { id: 'presentation', title: 'Management presentation', type: 'PowerPoint', pages: 17, file: 'Pre-Board-II-management-presentation.pptx', text: 'Slides for the staff or management meeting. Text, tables and charts stay editable in PowerPoint.', ...page('presentation', 1201, 675) },
  { id: 'card', title: 'Student report cards', type: 'PDF', pages: 1, text: 'Four templates with a live designer. Print one student, a section, or send one PDF each.', ...page('card') },
  { id: 'student', title: 'Individual student performance report', type: 'PDF', pages: 1, file: 'Pre-Board-II-student-analysis-12201.pdf', text: 'One page for a parent meeting: marks beside class averages, change, strengths and next steps.', ...page('student') },
  { id: 'register', title: 'Excel result register', type: 'Excel', pages: 0, text: 'Every student and component, a sheet for each section, plus subject, support and comparison sheets.', ...page('register') },
  { id: 'comparison', title: 'Examination comparison report', type: 'PDF', pages: 2, file: 'Pre-Board-II-examination-comparison.pdf', text: 'What changed since the last examination, for the same students.', ...page('comparison') },
  { id: 'improvement', title: 'Academic improvement report', type: 'PDF', pages: 2, file: 'Pre-Board-II-academic-improvement-plan.pdf', text: 'Approved recommendations, support groups and actions with owners and dates.', ...page('improvement') },
];

// First rows of the "Class XII-B" sheet in the demo's result register.
export const register = {
  head: ['Roll no.', 'Student', 'English Core', 'Accountancy', 'Business Studies', 'Economics', 'Total', 'Percentage', 'Grade', 'Result'],
  rows: [
    ['12201', 'Mehak Reddy', 88, 57, 85, 75, '371/500', '74.2%', 'B1', 'Pass'], ['12202', 'Ishaan Arora', 68, 49, 53, 55, '290/500', '58%', 'C1', 'Pass'],
    ['12203', 'Simran Dhillon', 81, 65, 67, 69, '363/500', '72.6%', 'B1', 'Pass'], ['12204', 'Kabir Sandhu', 71, 59, 75, 75, '366/500', '73.2%', 'B1', 'Pass'],
    ['12205', 'Isha Arora', 52, 51, 59, 49, '254/500', '50.8%', 'C2', 'Pass'], ['12206', 'Armaan Gill', 72, 57, 64, 64, '310/500', '62%', 'B2', 'Pass'],
    ['12207', 'Farhan Khan', 73, 66, 75, 71, '353/500', '70.6%', 'B2', 'Pass'], ['12208', 'Harman Mehta', 84, 71, 69, 83, '376/500', '75.2%', 'B1', 'Pass'],
  ],
};

const crop = (name, w, h, pos = 'left top') => ({ src: `/images/result-analyzer/${name}.webp`, w, h, pos });
export const audiences = [
  ['School principals', 'Walk into the staff meeting knowing the pass rate, the weakest subject and the students who need help first.', 'Principal’s dashboard and 13-page report', crop('principal', 1611, 1158)],
  ['Directors and management', 'See the examination in one presentation. Edit a slide or a chart in PowerPoint before the meeting.', '17-slide management presentation', crop('docs/presentation-3', 1201, 675)],
  ['Examination coordinators', 'Find a mark above the maximum or a repeated student before the result goes out, not after.', 'Row-by-row validation and Excel register', crop('step-validate', 964, 550, 'left bottom')],
  ['Academic heads', 'Compare sections and streams on one heatmap and follow agreed actions to their due dates.', 'School analysis and action plans', crop('heatmap', 1611, 983)],
  ['Heads of department', 'Read one subject across every section, including the gap between theory and practical marks.', 'Subject analysis as PDF or Excel', crop('subjects', 1611, 907)],
  ['Teachers', 'Open results for your own classes and start remedial work from a ready list of students.', 'Assigned classes and remedial groups', crop('groups', 964, 500)],
];

export const faqs = [
  ['What is an AI Result Analyzer for schools?', 'It is software that turns a school’s examination marks into analysis: pass rates, averages, grades, comparisons, reports and recommendations. In EduBridge AI Result Analyzer the calculations and standard recommendations follow fixed rules. AI is an optional helper for ideas and wording.'],
  ['How can a school analyze examination results from Excel?', 'Upload the .xlsx or .csv files your teachers already keep. The importer finds the subjects, parts and maximum marks, you confirm them, and any problem is listed with its row. After that the dashboards and reports are ready. An older .xls file can be saved as .xlsx from Excel first.'],
  ['Does it work with our existing school ERP software?', 'Yes, if your ERP can export marks to Excel or CSV. You upload that file. There is no direct connection between the two systems, and you do not have to replace anything.'],
  ['Is the first examination analysis free?', 'Yes. Each verified school gets one complete examination analysis free. It covers all classes and sections in that examination, every report, and corrections or re-uploads for it.'],
  ['How does school verification work?', 'You register with your UDISE code. EduBridge then confirms the request through the school’s official phone or email, an authority letter with ID, a visit, or an existing EduBridge ERP relationship. A UDISE code alone never verifies a school. Results can be uploaded once verification is complete.'],
  ['Can schools compare Pre-Board examinations?', 'Yes. Pre-Board I and Pre-Board II can be compared for the same students in the same subjects. Students who sat only one of them are counted and left out, and the report says when a comparison is only indicative. The second examination needs a subscription.'],
  ['Can principals analyze subject-wise performance?', 'Yes. Each subject shows its average, median, highest and lowest marks, pass rate, grades and results by section. Subject reports can be downloaded as PDF or Excel.'],
  ['Can teachers identify students who need academic support?', 'Yes. Students below the support level or close to the passing mark are listed for each subject, and the product suggests remedial groups from them. A teacher sees only the classes and subjects assigned by the school.'],
  ['Can we generate examination reports and report cards?', 'Yes. You can create report cards from four templates, a principal’s report, an editable PowerPoint presentation, student, subject, comparison and improvement reports, and an Excel result register.'],
  ['Does AI calculate student marks?', 'No. Totals, percentages, grades and pass results always follow the fixed rules your school sets. AI never calculates or changes a mark.'],
  ['How is student examination data protected?', 'Each school can open only its own results, and teachers see only their assigned classes. Reports need a signed-in user and have no public links. Student names and admission numbers are not sent to AI services. Your school can export its data or delete an examination. We do not claim any security certification.'],
  ['What happens after the free examination?', 'Your results and reports stay available. To analyze another examination, request a subscription and the EduBridge team activates it for your school. There is no automatic charge and no online payment step.'],
];

export const related = [
  ['/exam-result-analysis-software', 'Result analysis inside EduBridge ERP', 'When marks are entered in the ERP'],
  ['/cbse-analyzer', 'Free CBSE Result Analyzer', 'For the official Class 10 and 12 board result file'],
  ['/custom-report-card-designer-school', 'School report card software', 'Design your own report card in the ERP'],
  ['/school-examination-management-software', 'School examination management', 'Date sheets, seating, duties and marks'],
  ['/cbse-school-erp-lms', 'ERP and LMS for CBSE schools', 'Academics and administration together'],
  ['/teacher-performance-appraisal-software', 'Teacher performance and appraisal', 'Evidence beyond examination results'],
  ['/school-management-software', 'School management software', 'The complete EduBridge ERP for schools'],
  ['/blog/how-to-analyse-exam-results', 'How to analyse exam results', 'A practical guide for schools'],
];
