// All copy for /lms. Statuses were checked against the ERP code on 2026-12-23:
// live = in the product today, setup = needs switching on, planned = not released.
// Known limits: work given to chosen students (web Assignments page) has no student upload; class assignments from the staff app do.
// Document scanning is Android only (other devices upload files). Study material is web only,
// diary acknowledgement is on the web student login, QuestionForge is a separate web workspace.

export const topic = { cls: 'Class 8 A', subject: 'Science', name: 'Photosynthesis' };

export const definition = [
  'A learning management system (LMS) is software where teachers plan lessons, share study material, set work and tests, and see how students are doing. Students use the same system to learn, practise and check their results.',
  'EduBridge is an AI-powered LMS built into a school and college ERP. AI drafts the lesson plan, worksheet or test, and suggests marks for a scanned answer sheet. A teacher checks each one before students see it.',
];
export const quickFacts = [
  ['Who it is for', 'Schools and colleges in India, including CBSE and state board schools'],
  ['What it covers', 'Syllabus, lesson plans, study material, assignments, worksheets, tests, online classes and diary'],
  ['Where it runs', 'Web for every role, with staff and student apps on Android and iOS'],
  ['What AI does', 'Drafts and suggests. A teacher reviews and decides'],
];

// Hero workspace
export const heroRoles = {
  teacher: {
    label: 'Teacher', hello: 'Good morning, Ms. Rao', sub: 'Tuesday, 5 classes today',
    list: ['Today’s classes', [['8 A', 'Science', '9:00', 'Photosynthesis'], ['9 B', 'Science', '10:20', 'Cell structure'], ['8 B', 'Science', '12:00', 'Photosynthesis']]],
    bar: ['Class 8 Science syllabus', 3, 6, 'units completed'],
    stats: [['Assignments to mark', '14'], ['Answer sheets to review', '6']],
    notices: ['Syllabus breakup for Class 9 approved', 'Unit test for 8 B closes at 4 pm'],
  },
  student: {
    label: 'Student', hello: 'Hello, Aarav', sub: 'Class 8 A, roll number 12',
    list: ['Due this week', [['Wed', 'Science', 'Worksheet', 'Photosynthesis'], ['Thu', 'Maths', 'Assignment', 'Linear equations'], ['Fri', 'English', 'Test', 'Reading']]],
    bar: ['Science unit test', 16, 20, 'marks'],
    stats: [['New study material', '3'], ['Next online class', '5 pm']],
    notices: ['Science worksheet is ready to attempt', 'Class diary: bring a green leaf tomorrow'],
  },
  principal: {
    label: 'Principal', hello: 'Academic overview', sub: 'Session 2026-27, all classes',
    list: ['Topics to act on', [['8 A', 'Maths', '52%', 'Linear equations'], ['9 B', 'Science', '56%', 'Motion'], ['7 A', 'English', '58%', 'Tenses']]],
    bar: ['Syllabus units, Classes 6 to 10', 212, 340, 'units completed'],
    stats: [['Tests awaiting review', '9'], ['Students to support', '23']],
    notices: ['4 syllabus breakups wait for approval', '2 online classes are live now'],
  },
};

// The connected cycle. `carry` is what the next step already knows.
export const journey = [
  { t: 'Academic calendar', x: 'Sessions, terms, holidays and exams are set once for the school.', show: ['Term 1', '96 teaching days', '4 holidays in July'], carry: 'Term dates' },
  { t: 'Syllabus breakup', x: 'AI reads the syllabus file and prepares units, topics and periods. The coordinator approves.', show: ['Unit 4: Photosynthesis', '6 periods', 'July'], carry: 'Unit, topic, periods' },
  { t: 'AI lesson plan', x: 'The teacher picks the topic. AI drafts objectives, activities and homework for editing.', show: ['3 objectives', '1 class activity', 'Homework'], carry: 'Lesson for the week' },
  { t: 'Study material', x: 'Notes, slides and video links go to the class under the same subject and chapter.', show: ['Leaf diagram.pdf', 'Class slides.pptx', 'Video link'], carry: 'Material for revision' },
  { t: 'Teaching', x: 'In class or on Zoom. The teacher marks the lesson planned, partial or completed.', show: ['Period 2, Tuesday', '34 of 36 present', 'Lesson completed'], carry: 'Taught topics' },
  { t: 'Worksheets and assignments', x: 'Practice is set on the topic just taught. AI can draft the worksheet.', show: ['10 questions', 'Due Wednesday', '31 submitted'], carry: 'Practice done' },
  { t: 'Online or paper test', x: 'The same test can run on a phone, a computer or on paper.', show: ['20 marks', '30 minutes', 'Online or printed'], carry: 'Answers' },
  { t: 'AI-assisted evaluation', x: 'Objective answers are marked at once. AI suggests marks for written answers and the teacher decides.', show: ['AI suggests 2 of 3', 'Teacher gives 2.5', 'Reason shown'], carry: 'Reviewed marks' },
  { t: 'Performance analysis', x: 'Results return to the syllabus topic, so weak topics are easy to see.', show: ['Class average 57%', 'Target 60%', '9 students to support'], carry: 'Weak topics' },
  { t: 'Improvement', x: 'The teacher re-teaches, sets targeted practice and tests again.', show: ['Re-teach the equation', 'Short worksheet', 'Retest Friday'], carry: 'A better result' },
];

export const syllabus = {
  'Class 8, Science': [['Crop production', 'April', 8, 'done'], ['Microorganisms', 'May', 7, 'done'], ['Materials', 'May', 6, 'done'], ['Photosynthesis', 'July', 6, 'doing'], ['Combustion and flame', 'August', 7, 'todo'], ['Force and pressure', 'September', 9, 'todo']],
  'Class 10, Mathematics': [['Real numbers', 'April', 9, 'done'], ['Polynomials', 'April', 8, 'done'], ['Quadratic equations', 'July', 12, 'doing'], ['Arithmetic progressions', 'July', 9, 'doing'], ['Triangles', 'August', 14, 'todo'], ['Trigonometry', 'September', 13, 'todo']],
};
export const syllabusFeatures = [
  ['AI syllabus breakup from a PDF, scan or photo', 'live', 'Units, topics, periods and months, checked by the teacher. On the web.'],
  ['Teachers allotted by class and subject', 'live'],
  ['Approve, or return with a reason', 'live', 'For coordinators and principals, on the web and in the staff app.'],
  ['Progress by class, subject and teacher', 'live'],
  ['Department view for HODs', 'live'],
  ['Actual periods taken against planned', 'planned', 'Planned periods are recorded today.'],
];

export const materials = [
  ['Leaf structure and labels', 'Science', 'PDF', 'Photosynthesis'],
  ['How leaves make food', 'Science', 'Video', 'Photosynthesis'],
  ['Photosynthesis class slides', 'Science', 'Slides', 'Photosynthesis'],
  ['Linear equations: worked examples', 'Maths', 'PDF', 'Linear equations'],
  ['Balance method diagram', 'Maths', 'Image', 'Linear equations'],
  ['Practice reading passages', 'English', 'Document', 'Reading'],
];
export const materialFeatures = [
  ['Files up to 100 MB each', 'live', 'PDF, Word, PowerPoint, Excel, images, text and more, up to 50 at a time.'],
  ['YouTube and web links', 'live'],
  ['Shared with a class or one section', 'live', 'Saved by subject, chapter and material type.'],
  ['Draft first, publish when ready', 'live', 'Students can be notified when it is published.'],
  ['Study material inside the student app', 'planned', 'Students open it from the web login today.'],
];

export const assignmentFeatures = [
  ['Class assignments from the staff app or web', 'live', 'With instructions, files and a closing date.'],
  ['Students submit photos or a PDF', 'live', 'From the student app or the web. Android phones can scan pages too.'],
  ['Marks and feedback for each student', 'live'],
  ['Work for chosen students', 'live', 'Set on the web with a due date. Teachers track it as pending, submitted or graded.'],
  ['Alert when work is assigned', 'live'],
  ['Upload against work for chosen students', 'planned', 'Students show this work to the teacher today.'],
];

export const worksheetFeatures = ['Multiple choice', 'True or false', 'Fill in the blank', 'Short answer', 'Long answer'];

export const forgeFeatures = [
  ['Papers from chapters, topics and a reusable pattern', 'live', 'Sections, question types, marks and difficulty.'],
  ['Questions drafted from a reference PDF', 'live', 'Extracted text should be checked before use.'],
  ['Replace or edit any question', 'live'],
  ['Up to three equivalent sets', 'live'],
  ['School name and logo, PDF and Word download', 'live'],
  ['Fully tested for every subject', 'planned', 'Mathematics is the most complete. Ask us about your subject.'],
];

export const testQuestions = [
  { q: 'Which gas does a green leaf take in to make food?', o: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], a: 1 },
  { q: 'Chlorophyll captures the energy of sunlight.', o: ['True', 'False'], a: 0 },
  { q: 'What does a leaf release during photosynthesis?', o: ['Oxygen', 'Starch', 'Carbon dioxide', 'Salt'], a: 0 },
  { q: 'Where are the openings that let gases into a leaf?', o: ['Veins', 'Stomata', 'Roots', 'Petals'], a: 1 },
];
export const offlineSteps = [
  ['Print', 'Build the test with AI or by hand, then print the question paper as a PDF.'],
  ['Write', 'Students write on paper in the classroom, as they always have.'],
  ['Scan', 'The teacher scans with an Android phone or uploads a PDF or photos on the web.'],
  ['Review', 'AI suggests marks for each question. The teacher corrects and publishes.'],
];
export const testFeatures = [
  ['Timer, open and close dates, attempt limit', 'live'],
  ['Shuffled questions and options', 'live'],
  ['Answers saved during the test', 'live'],
  ['Objective questions marked automatically', 'live'],
  ['Results published by the teacher', 'live', 'Students and parents see them only after that.'],
  ['Questions read from a printed paper', 'live', 'Upload a PDF or photo and check what was read.'],
];

// Fictional answer sheet. `ai` = suggested marks.
export const sheet = [
  { n: 1, q: 'What does a green leaf need to make food?', max: 3, ans: ['Sunlight, water and', 'carbon dioxide.'], ai: 2, conf: 94, why: 'Three correct. Chlorophyll is missing.' },
  { n: 2, q: 'Name the gas released.', max: 1, ans: ['Oxygen'], ai: 1, conf: 98, why: 'Correct.' },
  { n: 3, q: 'Why do most leaves look green?', max: 2, ans: ['They have chlorophyl and', 'it dont absorb green light'], ai: 1.5, conf: 63, why: 'The idea is right. One line is hard to read, so please check it.' },
  { n: 4, q: 'Write the word equation.', max: 3, ans: ['carbon dioxide + water', '→ glucose'], ai: 2, conf: 91, why: 'Oxygen is missing from the products.' },
];

export const topicResults = [
  { t: 'What a leaf needs', avg: 78, low: ['Kabir'] },
  { t: 'Gases in and out', avg: 71, low: ['Kabir', 'Meher'] },
  { t: 'The word equation', avg: 54, low: ['Kabir', 'Meher', 'Dev', 'Ira'] },
  { t: 'Testing a leaf for starch', avg: 62, low: ['Dev', 'Meher', 'Zoya'] },
];
export const cycle = [
  ['Test', 'Linked to a syllabus topic'], ['Analysis', 'By topic, question and student'], ['Gaps', 'Topics below your target'],
  ['Plan', 'AI suggests a remedy. The teacher decides'], ['Practice', 'A short worksheet on that topic'], ['Retest', 'Compare with the first result'],
];
export const insightFeatures = [
  ['Topics to act on, by class and subject', 'live', 'Principals and coordinators set the target.'],
  ['Students who need support, with their weak topics', 'live'],
  ['Question-wise marks with feedback', 'live', 'For the teacher, student and parent.'],
  ['Short remedial suggestions from AI', 'live', 'After a scanned answer sheet is evaluated.'],
  ['AI worksheet on a weak topic', 'live', 'The teacher chooses the topic and creates it.'],
  ['Automatic personal improvement plans', 'planned'],
  ['Competency-wise reports', 'planned'],
];

export const joiners = [
  { id: 'a', name: 'Aarav Mehta', min: 39, ok: true }, { id: 'b', name: 'Meher Gill', min: 36, ok: true },
  { id: 'c', name: 'Dev Arora', min: 17, ok: true }, { id: 'd', name: 'iPhone (2)', real: 'Zoya Khan', min: 38, ok: false },
];
export const onlineFeatures = [
  ['Teachers connect their own Zoom account', 'live'],
  ['Schedule by class, section and subject', 'live', 'Only for classes the teacher is assigned.'],
  ['Join from the web or the student app', 'live', 'Students and linked parents get an alert.'],
  ['Attendance from time spent in the class', 'live', 'Matched automatically. Staff can correct it.'],
];

export const diary = [
  { id: 'HOMEWORK', label: 'Homework', title: 'Science', text: 'Collect one leaf from a sunny place and one from the shade. Note two differences.', file: 'Leaf table.pdf', to: 'Class 8 A' },
  { id: 'REMARK', label: 'Remark', title: 'For Aarav', text: 'Good questions in class today. Please revise the word equation before Friday.', to: 'One student' },
  { id: 'ANNOUNCEMENT', label: 'Announcement', title: 'Science week', text: 'Models can be brought on Monday. The class teacher will share the time.', to: 'Class 8 A' },
];
export const diaryFeatures = [
  ['Homework, remarks and announcements', 'live', 'To a class or to chosen students, with attachments.'],
  ['Read in the student app or on the web', 'live'],
  ['Acknowledged from the web student login', 'live', 'Families who share the login can tap it. The teacher sees who has not.'],
  ['Coordinator check on which classes got a diary', 'live'],
];

export const roles = [
  { id: 'teacher', label: 'Teacher', head: 'One topic, set up once', where: 'Web and staff app', does: ['Draft lesson plans, worksheets and tests with AI', 'Share study material and give assignments', 'Review scanned answers and publish results', 'Schedule Zoom classes and write the diary'], view: ['This week', [['Lessons planned', '9'], ['Work to mark', '14'], ['Sheets to review', '6']]], href: '/teacher-360-view', link: 'Teacher 360° view' },
  { id: 'student', label: 'Student', head: 'Know what is due and what to revise', where: 'Web and student app', does: ['Submit assignments as photos or a PDF', 'Attempt worksheets and tests on screen', 'Join online classes and read the diary', 'Read question-wise feedback after results are out'], view: ['My work', [['Due this week', '3'], ['New material', '3'], ['Last test', '80%']]], href: '/student-360-view', link: 'Student 360° view' },
  { id: 'parent', label: 'Parent', head: 'Follow learning without asking for updates', where: 'Student app login, or a parent web login', does: ['See homework, diary and assignments', 'Open published test results and feedback', 'Get alerts for online classes and results', 'View fees and profile for each linked child'], view: ['Aarav, Class 8 A', [['Homework today', '2'], ['Science test', '16 / 20'], ['Diary', 'New']]], href: '/parent-app-for-schools', link: 'Parent app' },
  { id: 'coordinator', label: 'Coordinator', head: 'See which class is behind, early', where: 'Web, with approvals in the staff app', does: ['Approve or return syllabus breakups', 'Follow syllabus progress by class and subject', 'Open all tests, results and answer sheets', 'Check which classes received a diary'], view: ['Needs attention', [['Breakups to approve', '4'], ['Topics below target', '7'], ['Classes without diary', '2']]], href: '/roles/coordinator', link: 'Coordinator workspace' },
  { id: 'hod', label: 'HOD', head: 'Keep the department on the same page', where: 'Web and staff app', does: ['See plans and completions for each teacher', 'Check syllabus breakups in the department', 'Share study material with classes', 'Verify notebook checking in schools'], view: ['Science department', [['Teachers', '6'], ['Plans completed', '38 of 52'], ['Breakups ready', '11']]], href: '/roles/hod', link: 'HOD management' },
  { id: 'principal', label: 'Principal', head: 'From syllabus to student support', where: 'Web', does: ['See syllabus completion across classes', 'Find topics and students that need support', 'Open test results and evaluation progress', 'Ask the AI assistant about lesson plans'], view: ['Whole school', [['Units completed', '212 of 340'], ['Topics to act on', '11'], ['Students to support', '23']]], href: '/roles/principal', link: 'Principal dashboard' },
];

export const schools = { points: ['Classes, sections and subjects from the ERP', 'Lesson plans that follow the syllabus breakup', 'Homework and remarks in a digital diary', 'Notebook checking with HOD verification', 'Class worksheets and tests, online or on paper', 'Results and diary in the family’s app'], links: [['/cbse-school-erp-lms', 'CBSE school ERP and LMS'], ['/school-management-system', 'School management system'], ['/modules/digital-diary', 'Digital diary']] };
export const colleges = { points: ['Programs, semesters and sections from the ERP', 'Elective registration with staff approval', 'Material for an elective reaches approved students only', 'Lecture-wise attendance', 'Internal marks, results and grade cards', 'Published study material counted for NAAC records'], links: [['/college-erp', 'College ERP'], ['/college-examination-management-software', 'College examinations'], ['/college-lecture-attendance-software', 'Lecture attendance'], ['/naac-record-keeping-software', 'NAAC record keeping'], ['/iqac-management-software', 'IQAC management']] };

export const devices = [
  ['Lesson plans and AI drafts', 'Yes', 'Yes', 'Published plans'], ['Create and evaluate tests', 'Yes', 'Yes', 'No'], ['Take a test or upload answers', 'Yes', 'Not needed', 'Yes'],
  ['Assignments', 'Yes', 'Yes', 'View and submit'], ['Online classes', 'Yes', 'Yes', 'Yes'], ['Digital diary', 'Yes', 'Yes', 'Yes'], ['Study material', 'Yes', 'No', 'No'], ['Learning gap analysis', 'Yes', 'No', 'No'],
];

export const comparison = [
  ['Study material', 'Files and links by course', 'Files and links by class, subject and chapter'],
  ['Assignments', 'Set, collect and mark', 'Set, collect and mark in the same place as tests'],
  ['Syllabus', 'Often kept outside the LMS', 'Breakup, approval and progress inside it'],
  ['AI lesson plans', 'Varies by product', 'Drafted from the approved syllabus topic'],
  ['AI worksheets', 'Varies by product', 'Drafted for a topic, in five question types'],
  ['AI question papers', 'Often a separate tool', 'Tests in the LMS, full papers in QuestionForge'],
  ['Online tests', 'Common', 'Timer, attempt limit and automatic marking'],
  ['Paper tests', 'Marks typed in later', 'Printed, scanned and reviewed question by question'],
  ['Handwritten answers', 'Usually marked by hand', 'AI suggests marks and the teacher decides'],
  ['Learning gaps', 'Scores by test', 'Scores by syllabus topic and student'],
  ['Coordinators and principals', 'Course reports', 'Syllabus, tests and support in one view'],
  ['Parents', 'Varies by product', 'Diary, results and alerts'],
  ['School ERP', 'Needs an integration', 'Same students, classes and timetable'],
];

export const governance = [
  ['People see what their role allows', 'Teachers work with their assigned classes. Students see their own work. Leaders see wider reports.'],
  ['AI output is a draft', 'Lesson plans, questions and suggested marks can be edited. Low-confidence readings are flagged for review.'],
  ['Results wait for the teacher', 'Students and parents see a test result after it is published.'],
  ['Records stay with the institution', 'Tests, submissions and results are looked up within the institution they belong to.'],
];

export const videoIds = ['jX8am6fMDHk', '7OnB0fdPtGc', 'Mrq-GG5RZnQ'];

export const hub = [
  ['Plan and teach', [['/ai-lesson-plan-generator-school', 'AI lesson plan generator'], ['/ai-syllabus-breakup-school', 'AI syllabus breakup'], ['/modules/syllabus-monitoring', 'Syllabus monitoring'], ['/online-class-management-software', 'Online classes with Zoom'], ['/modules/digital-diary', 'Digital diary'], ['/ai-teacher-assistant-school', 'AI teacher assistant']]],
  ['Practise and assess', [['/ai-worksheet-generator-school', 'AI worksheet generator'], ['/questionforge', 'QuestionForge AI'], ['/ai-assessment-evaluation-school', 'AI assessment and evaluation'], ['/cbt', 'Computer-based tests'], ['/school-examination-management-software', 'Examination management'], ['/exam-result-analysis-software', 'Exam result analysis']]],
  ['Run the institution', [['/school-management-system', 'School management system'], ['/college-erp', 'College ERP'], ['/school-timetable-software', 'School timetable'], ['/college-timetable-software', 'College timetable'], ['/student-360-view', 'Student 360° view'], ['/teacher-360-view', 'Teacher 360° view'], ['/branded-mobile-apps-for-schools-colleges', 'Mobile apps'], ['/case-studies/ai-academic-workflow', 'AI academic workflow case study']]],
];

export const faqs = [
  { q: 'What is a learning management system for schools?', a: 'It is software where teachers plan lessons, share study material, set work and tests, and record results. Students and parents see the work and results that concern them.' },
  { q: 'What is an AI-powered LMS?', a: 'It is an LMS where AI helps with preparation and checking. In EduBridge, AI drafts syllabus breakups, lesson plans, worksheets and tests, and suggests marks for scanned answers. Teachers review everything.' },
  { q: 'How does EduBridge LMS differ from a traditional LMS?', a: 'It starts from the syllabus and is part of the ERP. The same class, subject and topic carry through the lesson plan, worksheet, test and result, so teachers do not set them up again in each tool.' },
  { q: 'Is EduBridge LMS suitable for schools and colleges?', a: 'Yes. Schools use it with classes, sections, a digital diary and notebook checking. Colleges use it with programs, semesters, elective registration, lecture attendance and internal marks.' },
  { q: 'Can EduBridge generate lesson plans using AI?', a: 'Yes. A teacher picks a class, subject, week and syllabus topic, and AI prepares a draft in English. The teacher edits it before saving. This works on the web and in the staff app.' },
  { q: 'Can teachers create worksheets and question papers using AI?', a: 'Yes. Worksheets and tests can have multiple choice, true or false, fill in the blank, short and long answer questions. QuestionForge, a separate EduBridge workspace, builds full question papers from a pattern.' },
  { q: 'Does EduBridge support offline assessments?', a: 'Yes. Print the test, hold it in class, then scan or upload the answer sheets. AI suggests question-wise marks and the teacher reviews them.' },
  { q: 'Can AI assist with handwritten answer-sheet evaluation?', a: 'Yes. AI reads the scan, suggests marks with a reason, and shows how confident it is. Handwriting can be misread, so unclear answers are flagged and a teacher must check the result.' },
  { q: 'Can teachers review and modify AI-generated marks?', a: 'Yes. The teacher can change the marks and feedback for every question. Results reach students only after the teacher publishes them.' },
  { q: 'Can students submit assignments through mobile apps?', a: 'Yes. In the student app, students open an assignment, add photos or a PDF of their work and submit it. Android phones can also scan the pages. Work that a teacher sets for a few chosen students is tracked by the teacher and does not have an upload yet.' },
  { q: 'Does EduBridge support online classes?', a: 'Yes, through Zoom. Teachers connect their own Zoom account and schedule a class. Students join from the web or app, and attendance is worked out from the time they spent in the class.' },
  { q: 'Can parents monitor their child’s academic progress?', a: 'Yes. Families can see homework, diary entries, published test results and question-wise feedback using the student app login. A parent web login also shows each linked child’s profile and fees.' },
  { q: 'Can principals monitor syllabus completion?', a: 'Yes. They can see progress by class, subject and topic on the web. A topic is complete when the lesson is taught, a worksheet and a test are given, and the class reaches the target average.' },
  { q: 'Can schools identify student learning gaps?', a: 'Yes. Test results are linked to syllabus topics. Principals and coordinators can see topics below the target and the students who need support in them.' },
  { q: 'Does EduBridge integrate its LMS with school ERP?', a: 'They are one system. Students, classes, subjects, teachers and timetables come from the ERP, so there is no separate list to import or keep in step.' },
  { q: 'Is EduBridge suitable for CBSE schools?', a: 'Yes. A school enters or imports its own CBSE syllabus, and plans, worksheets and tests follow it. EduBridge is independent software and is not endorsed by CBSE.' },
  { q: 'Can colleges manage semester-based learning?', a: 'Yes. Colleges can set up programs and semesters, let students register for electives with staff approval, take lecture attendance and record internal marks.' },
  { q: 'Does EduBridge support institution-branded mobile apps?', a: 'Yes. Android and iOS apps can carry the institution’s name and logo. Not every web feature is in the apps, and the table on this page shows the difference.' },
  { q: 'How does EduBridge protect academic information?', a: 'Access depends on a person’s role. Teachers work with their assigned classes, students see their own work, and results stay hidden until published. Ask us about hosting, backups and your own policy during the demo.' },
  { q: 'How can an institution request an LMS demonstration?', a: 'Use the demo button on this page and share your name, phone number and institution. We will arrange a live session and can use one of your own chapters.' },
];
