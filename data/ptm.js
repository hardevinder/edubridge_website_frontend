/* /parent-teacher-meeting-management-software. Checked against the ERP code on 25 Dec 2026
   (ptmController, ptmFeedbackAiService, ptmScanUpload, PTMManagement.jsx, teacher_ptm_screen.dart, student360TimelineRoutes, anecdotalRecordController).
   REAL: superadmin, admin, principal and coordinator schedule a PTM: title, session, date, start, end, venue, agenda, instructions, many class-sections at once. The class in-charge is taken from the class record.
     Saving makes one form and one attendance row for every student, each with its own form code. Printable A4 forms for a class in one PDF: school name, meeting, student, form code, three ratings from 1 to 5,
     parent remarks, teacher remarks, action points, name, relation and signature boxes. No logo, photo, marks or attendance on that form.
     Scan or photo upload (JPG, PNG, WebP, PDF, 20 MB). With the AI service set up, AI reads the handwriting: name, relation, ratings, remarks, action points, and whether a signature is there (never whose).
     Under 70% confidence or a different form code means review. A signature gives "present, suggested". The teacher edits and saves. PTM attendance: pending, present, absent, excused, with a note.
     Dashboard for one meeting: strength, scanned, present, AI suggested, absent, pending, and a progress bar for each class with its in-charge. Deleting a PTM deletes its forms and scans.
     Class teachers see only their own class. Teacher app has PTM Feedback: progress, scan by camera, review and save. The college edition has the same module, set by class and section.
   NOT BUILT: message to families when a PTM is saved, any parent screen for PTM, slot booking, teacher availability, online PTM link, editing a saved date, PTM figures for the session or by month, PTM report as PDF or Excel,
     progress report made for a PTM, action points as dated tasks, PTM entries inside Student 360, AI talking points. The server can store a time slot for a class, but the screen has no box for it.
   AROUND IT: circulars and the calendar (it has a PTM type) reach the parent app. Student 360 opens for principal, admin and coordinators, not for class teachers. Behaviour (anecdotal) records have a follow-up note with a date. Tasks have an owner and a due date.
     AI feedback with remedial suggestions exists for class tests, approved by the teacher. */
export const path = '/parent-teacher-meeting-management-software';
export const TODAY = '2026-11-28';
export const school = 'Meadowbrook Public School';

const c = (level, section, teacher, stage) => ({ id: `${level}-${section}`, level, section, teacher, stage });
const list = (stage, level, sections, teachers) => sections.map((x, i) => c(level, x, teachers[i], stage));
export const classes = [
  ...list('pre', 'Nursery', ['A', 'B'], ['Ritu Verma', 'Asha Nambiar']), ...list('pre', 'LKG', ['A', 'B'], ['Mary Kurian', 'Sonal Desai']), ...list('pre', 'UKG', ['A', 'B'], ['Parul Saxena', 'Harleen Kaur']),
  ...list('primary', 'I', ['A', 'B'], ['Nazia Parveen', 'Gita Pillai']), ...list('primary', 'II', ['A', 'B'], ['Rekha Solanki', 'Anil Kumar']), ...list('primary', 'III', ['A', 'B'], ['Joel Dsouza', 'Kiran Rana']), ...list('primary', 'IV', ['A', 'B'], ['Smita Kulkarni', 'Farida Shaikh']), ...list('primary', 'V', ['A', 'B'], ['Manish Tiwari', 'Leena Thomas']),
  ...list('middle', 'VI', ['A', 'B', 'C'], ['Rohini Iyer', 'Deepak Negi', 'Sunita Barua']), ...list('middle', 'VII', ['A', 'B', 'C'], ['Nadeem Rizvi', 'Pooja Arora', 'Neelam Sood']), ...list('middle', 'VIII', ['A', 'B', 'C'], ['George Mathew', 'Bhavna Shah', 'Tarun Goel']),
  ...list('senior', 'IX', ['A', 'B', 'C'], ['Meera Krishnan', 'Yusuf Khan', 'Vivek Rana']), ...list('senior', 'X', ['A', 'B', 'C'], ['Shalini Gupta', 'Ajay Bisht', 'Lata Murthy']),
  ...list('senior', 'XI', ['Science', 'Commerce', 'Humanities'], ['Arvind Kamath', 'Preeti Chawla', 'Rahul Dey']), ...list('senior', 'XII', ['Science', 'Commerce', 'Humanities'], ['Kavita Joshi', 'Anjali Mathur', 'Suman Ghosh']),
];
export const levels = [...new Set(classes.map((x) => x.level))];
const ids = (...ls) => classes.filter((x) => !ls.length || ls.includes(x.level)).map((x) => x.id);
const junior = ['Nursery', 'LKG', 'UKG', 'I', 'II', 'III', 'IV', 'V']; const mid = ['VI', 'VII', 'VIII', 'IX', 'X'];
export const meetings = [
  { id: 'm1', session: '2025-26', title: 'First review PTM', date: '2025-07-12', venue: 'Own classrooms', classes: ids() },
  { id: 'm2', session: '2025-26', title: 'Half-yearly PTM', date: '2025-11-22', venue: 'Own classrooms', classes: ids(...mid, 'XI', 'XII') },
  { id: 'm3', session: '2025-26', title: 'Before the finals PTM', date: '2026-02-14', venue: 'Senior block', classes: ids(...mid, 'XII') },
  { id: 'm4', session: '2026-27', title: 'New session PTM', date: '2026-04-18', venue: 'Own classrooms', classes: ids() },
  { id: 'm5', session: '2026-27', title: 'First review PTM', date: '2026-07-11', venue: 'Own classrooms', classes: ids(...junior, ...mid) },
  { id: 'm6', session: '2026-27', title: 'Half-yearly PTM', date: '2026-09-26', venue: 'Own classrooms', classes: ids(...mid, 'XI', 'XII') },
  { id: 'm7', session: '2026-27', title: 'Junior school PTM', date: '2026-11-21', venue: 'Junior block', classes: ids(...junior) },
  { id: 'm8', session: '2026-27', title: 'Second term PTM', date: '2026-11-28', venue: 'Own classrooms', classes: ids(...mid) },
  { id: 'm9', session: '2026-27', title: 'Board classes PTM', date: '2026-12-19', venue: 'Senior block', classes: ids('X', 'XII') },
];

// The students are the fictional ones from data/reportCards.js; this is what a teacher would want beside their marks.
export const people = {
  anaya: { cls: 'Nursery-A', work: [9, 10], join: ['Rhyme time', 'Colour day'], sport: 'Sand play and balancing', win: 'Told a story from pictures to the whole class', saw: 'Tidies up without being asked and helps friends do the same.', last: ['11 July 2026', 'Was shy in the circle.', 'Rhymes at home in the evening'], next: 'Waiting for her turn to speak', home: 'Ask her to tell you one thing a friend said today.' },
  fateh: { cls: 'UKG-B', work: [11, 12], join: ['Building blocks', 'Puppet show'], sport: 'Sports morning, relay team', win: 'Reads three-letter words alone', saw: 'Builds with care and explains how it stands up.', last: ['11 July 2026', 'Needed help with buttons and laces.', 'Dress on his own before school'], next: 'New words in stories', home: 'Read one page together at night and let him turn it.' },
  zoya: { cls: 'III-A', focus: 'Mathematics', work: [17, 18], join: ['Class play', 'Art corner'], sport: 'Skipping', win: 'Best kept reading diary, July', saw: 'Reads with expression and explains her ideas clearly.', last: ['11 July 2026', 'Number facts were slow.', 'Ten minutes of tables, five days a week'], next: 'Word problems in two steps', home: 'Let her work out the change when you shop together.' },
  vihaan: { cls: 'V-B', focus: 'English', work: [15, 18], join: ['Maths club', 'Robotics hour'], sport: 'Under-11 football', win: 'First in the class puzzle week', saw: 'Finds his own way to solve a problem and enjoys explaining it.', last: ['11 July 2026', 'Skipped long passages.', 'Read a short chapter aloud every evening'], next: 'Longer answers in English', home: 'Ask for three full sentences about his match.' },
  aarav: { cls: 'VII-B', focus: 'Hindi', work: [21, 24], join: ['Science fair', 'School choir'], sport: 'Table tennis', win: 'Science fair, second place', saw: 'Asks good questions and shares his notes.', last: ['26 September 2026', 'Writing was rushed at the end of the paper.', 'Plan each long answer in three points'], next: 'Checking work before handing it in', home: 'Give ten quiet minutes for checking after homework.' },
  tara: { cls: 'VIII-A', focus: 'Mathematics', work: [22, 24], join: ['Debate team', 'Library helpers'], sport: 'Badminton, house team', win: 'Won the inter-house debate', saw: 'Leads a group with patience and listens to the quiet ones.', last: ['26 September 2026', 'Skipped steps in algebra.', 'Write every step, one on each line'], next: 'Setting out steps in algebra', home: 'Ask her to explain one sum to you, line by line.' },
  armaan: { cls: 'IX-C', focus: 'Mathematics', work: [19, 26], join: ['Punjabi poetry evening'], sport: 'Hockey, school team', win: 'Zonal hockey, winning team', saw: 'Understands quickly once he asks, and asks more often now.', last: ['26 September 2026', 'Homework in Mathematics was late three times.', 'Doubt class on Tuesdays, homework diary signed'], next: 'Algebra and geometry basics', home: 'Look at the homework diary together on Sunday.' },
  ishita: { cls: 'X-A', focus: 'Mathematics', work: [25, 26], join: ['Student council', 'Classical dance'], sport: 'Yoga', win: 'Student council secretary', saw: 'Stays calm under pressure and organises others well.', last: ['26 September 2026', 'Could not finish the Mathematics paper.', 'One timed paper every Saturday'], next: 'Speed in Mathematics', home: 'Keep Saturday morning free for the timed paper.' },
  rhea: { cls: 'XII-Science', focus: 'Physics', work: [27, 28], join: ['Coding club mentor'], sport: 'Basketball', win: 'State science camp', saw: 'Careful in the laboratory and strong in reasoning.', last: ['18 April 2026', 'Physics numericals took too long.', 'Five numericals a day, checked on Friday'], next: 'Physics numericals', home: 'Protect her sleep in the practical examination weeks.' },
  kunal: { cls: 'XII-Commerce', focus: 'Economics', work: [24, 28], join: ['Commerce fest team'], sport: 'Cricket', win: 'Best stall at the commerce fest', saw: 'Has a clear head for accounts and presents neatly.', last: ['18 April 2026', 'Economics answers had no diagrams.', 'One diagram in each long answer'], next: 'Long answers in Economics', home: 'Let him explain one news story about prices each week.' },
};

// Sample words for the form: who came, three ratings, what they said, what was agreed.
export const words = {
  anaya: [['Nisha Kapoor', 'Mother'], [5, 5, 5], 'She sings the rhymes to her grandfather now.', 'Rhymes at bedtime. Show and tell every Friday.'], fateh: [['Harpreet Gill', 'Father'], [4, 5, 4], 'He dresses himself and is proud of it.', 'One page of a story every night.'],
  zoya: [['Farah Khan', 'Mother'], [4, 5, 4], 'She reads to her brother every night.', 'Tables, ten minutes a day.'], vihaan: [['Suresh Rao', 'Father'], [4, 4, 4], 'He would rather do sums than write.', 'Three full sentences about his match, twice a week.'],
  aarav: [['Manoj Nair', 'Father'], [4, 4, 5], 'Happy with the science work. Please tell us about the choir practice days.', 'Ten quiet minutes for checking after homework.'], tara: [['Maria Fernandes', 'Mother'], [4, 5, 5], 'She practises her debates on us at dinner.', 'Every algebra step on its own line.'],
  armaan: [['Simran Dhillon', 'Mother'], [3, 5, 4], 'He talks about hockey all day. At home he now sits for maths without being told.', 'Doubt class every Tuesday. Diary to be signed on Sunday.'], ishita: [['Anirban Bose', 'Father'], [5, 5, 4], 'She worries about finishing on time.', 'One timed Mathematics paper every Saturday.'],
  rhea: [['Deepa Menon', 'Mother'], [5, 5, 5], 'She sleeps late when practicals are near.', 'Five Physics numericals a day. Lights out by eleven.'], kunal: [['Sanjay Jain', 'Father'], [4, 4, 4], 'He explains the news to us now.', 'A diagram in every long Economics answer.'],
};

export const stages = [
  { id: 'pre', name: 'Pre-primary', range: 'Nursery, LKG and UKG', line: 'No marks. A child is on a path, and you talk about the next step.', kids: ['anaya', 'fateh'], talk: ['What does the child enjoy telling you about at home?', 'What can they now do on their own?', 'Which friend’s name do you hear most?'], areas: 'Language, classroom participation, creative work, friendships and milestones' },
  { id: 'primary', name: 'Primary', range: 'Classes I to V', line: 'Reading, writing and numbers grow at different speeds. Talk about each one.', kids: ['zoya', 'vihaan'], talk: ['Which subject does the child open first?', 'How long does homework take?', 'What do you read together?'], areas: 'Subject understanding, reading, writing, number skills and learning habits' },
  { id: 'middle', name: 'Middle school', range: 'Classes VI to VIII', line: 'More subjects, more teachers. The line between terms tells more than one mark.', kids: ['aarav', 'tara'], talk: ['Which subject changed most since last time, and why?', 'Who does the child ask when stuck?', 'Is there time left for play?'], areas: 'Subject progress, assignments, attendance, strengths and support' },
  { id: 'senior', name: 'Secondary and senior', range: 'Classes IX to XII', line: 'The student should be in the room. Agree a plan that is theirs.', kids: ['armaan', 'ishita', 'rhea', 'kunal'], talk: ['What is your own goal for the next paper?', 'Which hour of the day do you study best?', 'What should your teachers do differently?'], areas: 'Marks by subject, examinations, study planning, recommendations and goals' },
];

export const topics = ['Progress in class', 'Reading habit', 'Homework', 'Attendance', 'Friends and behaviour', 'Sports and activities', 'Examination plan', 'Health and rest'];

// What the paper says, and what the reader makes of it. `sure` is the overall confidence the ERP would compare with 70%.
export const scans = [
  { id: 'clear', name: 'A neat form', sid: 'armaan', code: 'PTM-8-24-512-7C1E4A', read: 'PTM-8-24-512-7C1E4A', sure: 92, sign: 88, who: ['Simran Dhillon', 'Mother'], rate: [3, 5, 4], parent: 'He talks about hockey all day. At home he now sits for maths without being told.', teacher: 'Better in every subject. Must ask doubts earlier in Mathematics.', act: 'Doubt class every Tuesday. Diary to be signed on Sunday.' },
  { id: 'faint', name: 'Faint pencil', sid: 'zoya', code: 'PTM-7-11-203-91B0D2', read: 'PTM-7-11-203-91B0D2', sure: 58, sign: 71, who: ['Farah Khan', 'Mother'], rate: [4, 5, null], parent: 'She reads to her brother every night.', teacher: '', act: 'Tables, ten minutes a day.', faint: true, gap: ['communication rating', 'teacher remarks'] },
  { id: 'wrong', name: 'The wrong student', sid: 'aarav', code: 'PTM-8-20-377-52AF09', read: 'PTM-8-20-381-C40E17', sure: 90, sign: 84, who: ['Manoj Nair', 'Father'], rate: [4, 4, 5], parent: 'Happy with the science work. Please tell us about the choir practice days.', teacher: 'Good questions in class. Should check his work before handing it in.', act: 'Ten quiet minutes for checking after homework.' },
];

export const steps = [
  ['Schedule the meeting', 'The coordinator picks the date, the venue and the classes.', 'Every student gets a form', '/roles/coordinator', 'Academic Coordinator'],
  ['Prepare the student’s picture', 'Attendance, marks and remarks are already in the ERP.', 'No new register', '/student-360-view', 'Student 360° View'],
  ['Tell the families', 'The office sends a circular and adds the date to the calendar.', 'It reaches the parent app', '/school-communication-software', 'Circulars and notifications'],
  ['Sit down and talk', 'The printed form is on the table with the student’s name on it.', 'Eyes on the parent, not on a screen', '/custom-report-card-designer-school', 'Report Card Software'],
  ['Record what was said', 'The teacher types it, or photographs the form.', 'AI reads, the teacher checks', '/modules/teacher-app', 'Teacher Mobile App'],
  ['Keep the paper too', 'The scan stays with the student’s form.', 'Opened again in one click', '/modules/document-vault', 'Document Vault'],
  ['Follow up', 'Action points are saved with the meeting. Work with a date goes to a task.', 'Somebody owns it', '/school-task-management-software', 'Task Management'],
  ['Look again next time', 'Open the earlier meeting before the parent arrives.', 'You start where you stopped', '/exam-result-analysis-software', 'Result Analysis'],
];

export const roles = [
  { id: 'principal', name: 'Principal', line: 'Sees every class and every meeting.', can: ['Schedule or delete a PTM', 'Open any class, form and scan', 'Correct feedback and attendance', 'Open Student 360°'], not: [] },
  { id: 'coordinator', name: 'Academic Coordinator', line: 'Plans the day and chases what is pending.', can: ['Schedule or delete a PTM', 'Follow progress class by class', 'Print forms for any class', 'Open Student 360°'], not: [] },
  { id: 'teacher', name: 'Class teacher', line: 'Sees only the class they are in charge of.', can: ['Print the forms of own class', 'Scan forms by phone or computer', 'Write feedback and mark who came', 'Read and save the record'], not: ['Schedule or delete a PTM', 'Open another class'] },
  { id: 'parent', name: 'Parent', line: 'Hears about it in the school’s own app.', can: ['Read the PTM circular', 'See the date in the calendar', 'See the child’s attendance and shared remarks', 'Open documents the school has added'], not: ['Open the PTM form or other families’ records', 'Book a time slot in the app'] },
];

export const changes = [
  ['Before the day', 'A register is ruled by hand for each section', 'One form is ready for every student'],
  ['Knowing the student', 'Marks file, attendance register, diary, somebody’s memory', 'Attendance, marks and remarks from the same ERP'],
  ['At the table', 'The teacher looks for the page', 'The student’s name is already on the paper'],
  ['After the day', 'Forms go into a cupboard', 'Feedback and the scan stay with the student’s form'],
  ['Who came', 'Counted the next week', 'Counted as each form is saved'],
  ['Next time', '“What did we say in July?”', 'Open the earlier meeting and read it'],
];

export const truth = {
  live: ['Schedule many classes and sections in one step', 'Date, start and end time, venue, agenda and instructions', 'A form with its own code for every student', 'All the forms of a class in one A4 PDF', 'Ratings, parent remarks, teacher remarks and action points', 'PTM attendance: present, absent, excused or pending', 'Scan by phone or computer: JPG, PNG, WebP or PDF', 'AI reads the handwriting, and a teacher checks it', 'Progress of each class with its in-charge', 'Earlier meetings, forms and scans', 'PTM Feedback in the teacher app'],
  demo: ['Totals across meetings, months and sessions', 'The progress report with charts, logo and colours', 'Talking points and support plans on this page', 'Downloads of the participation figures', 'Discussion topics to tick', 'The logo and the photograph on the form'],
  ask: ['Booking a time slot in the parent app', 'Teacher availability and meeting queues', 'An alert to families as soon as a PTM is saved', 'Changing the date of a saved PTM', 'Online PTMs with a meeting link', 'Families confirming or reading the PTM form in the app', 'PTM records inside Student 360°'],
};

export const related = [
  ['/student-360-view', 'Student 360° View', 'Marks, attendance and remarks of one student'], ['/teacher-360-view', 'Teacher 360° View', 'The teacher’s classes and work'], ['/school-examination-management-software', 'Examination Management', 'Schedules, marks and results'], ['/exam-result-analysis-software', 'Student Result Analytics', 'What changed between two exams'],
  ['/custom-report-card-designer-school', 'Custom Report Card Designer', 'The card you hand over at the table'], ['/school-attendance-management-software', 'Attendance Management', 'Daily attendance and leave'], ['/ai-assessment-evaluation-school', 'AI Assessments', 'Class test feedback a teacher has approved'], ['/lms', 'Learning Management System', 'Homework, study material and tests'],
  ['/parent-app-for-schools', 'Parent Mobile App', 'Circulars, calendar and chat for families'], ['/modules/teacher-app', 'Teacher Mobile App', 'Scan and save forms from the phone'], ['/secure-school-chat-app', 'Secure School Chat', 'Questions between two meetings'], ['/school-communication-software', 'Circulars and Notifications', 'Tell families about the date'],
  ['/school-task-management-software', 'Task Management', 'Give a follow-up to one person'], ['/modules/document-vault', 'Document Vault', 'Papers the school wants to keep'], ['/school-management-software', 'School Management Software', 'The whole ERP'],
];

export const faqs = [
  ['What is parent-teacher meeting management software?', 'It is the part of a school ERP that plans a PTM, prepares a form for every student, records who came and what was said, and keeps the record for the next meeting. In EduBridge it uses the same classes, students and class teachers as the rest of the ERP.'],
  ['Can schools schedule class-wise PTMs?', 'Yes. A principal, coordinator or administrator enters the date, time, venue, agenda and instructions, and selects any number of classes and sections. The class in-charge is filled in from the class record. Time slots that parents book are not available today.'],
  ['Can teachers access student progress before meetings?', 'Yes. Attendance, marks, homework and remarks are in the ERP, and teachers open them from their own class screens. The full Student 360° view opens for the principal, coordinators and administrators. The PTM form itself does not show marks.'],
  ['Can schools generate personalized PTM forms?', 'Yes. The ERP makes one A4 form for each student with the name, admission number, class, roll number and a unique form code, and prints a whole class in one PDF. The logo, photograph and progress charts shown on this page are a demonstration.'],
  ['Can parent attendance be recorded?', 'Yes. Each student is marked present, absent, excused or pending for the PTM, with a note if needed. When a scanned form has a signature, the ERP suggests present and the teacher confirms it.'],
  ['Can teachers add feedback and observations?', 'Yes. The class teacher records three ratings from 1 to 5, parent remarks, teacher remarks and action points. They can type them, or scan the paper form and correct what the AI has read.'],
  ['Can schools retain scanned PTM forms?', 'Yes. Forms are uploaded as JPG, PNG, WebP or PDF, up to 20 MB each, from the computer or from the teacher app. The scan stays with the student’s form, and only authorised staff can open it.'],
  ['Can previous PTM records be accessed?', 'Yes. Choose an earlier meeting and class to read its forms, attendance and scans. If a manager deletes a PTM, its forms and scans are deleted too, so give that right with care.'],
  ['Can parents receive meeting notifications?', 'Yes, through a circular, which reaches the parent app. The school can also put the PTM in the academic calendar that families see. Saving a PTM does not send a message by itself.'],
  ['Can schools generate PTM reports as PDFs?', 'The feedback forms of a class download as a PDF. Participation is shown on screen, class by class, for each meeting. A designed progress report and a PDF of the participation figures are demonstrations on this page.'],
  ['Does EduBridge support Nursery and Senior Secondary PTMs?', 'Yes. Any class and section in the ERP can have a PTM. The feedback form is the same for all classes today. The separate views for each stage on this page show how a school can prepare the conversation.'],
  ['Can academic follow-up actions be tracked?', 'Action points are saved with each student’s form. To follow one up by a date, give it to a teacher as a task with a due date. The two are not joined automatically.'],
  ['Does it integrate with the School ERP?', 'It is part of the ERP. It uses the same sessions, classes, sections, students, class teachers and logins, so there is no list to import before a meeting.'],
  ['Can colleges use the relevant meeting and feedback workflows?', 'Yes. The college edition has the same PTM module: schedule, forms, scans, feedback and attendance. It works by class and section, so ask us to check it against your courses and semesters in the demo.'],
];
