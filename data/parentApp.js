// Copy and demo data for /parent-app-for-schools. Feature status was checked against the app and ERP code on 2026-12-25.
// 'live'   = in the student and parent app today.
// 'setup'  = in the app, once the school has switched on or connected something (GPS trips, payment gateway).
// 'shared' = the school prepares it in the ERP and shares it with the family as a PDF.
// 'scoped' = canteen account and QR card: delivered as a scoped implementation. Keep out of structured data.
//
// Not in the app, so do not claim: arrival-time prediction, driver phone number, boarded / dropped-off alerts,
// app lock and offline storage rules (app build 1.1.0, not published on 2026-12-24), marks trend charts for families, booking a PTM slot, parent-to-parent chat.
// All names, schools, marks and amounts below are fictional.

export const statusText = {
  live: ['In the app', 'Works in the student and parent app today.'],
  setup: ['Needs setup', 'In the app once your school has connected it.'],
  shared: ['Shared by the school', 'Prepared in the ERP and shared with the family as a PDF.'],
  scoped: ['Scoped implementation', 'Delivered as a scoped implementation, confirmed with your institution.'],
};

export const brands = [
  { id: 'cedar', name: 'Cedar Valley School', motto: 'Rooted and rising', b1: '#0b4a3e', b2: '#14785f', tint: '#e8f3ef' },
  { id: 'bluebell', name: 'Bluebell Public School', motto: 'Learn with purpose', b1: '#1c2f7a', b2: '#3a56c5', tint: '#ebeffb' },
  { id: 'maple', name: 'Maple Crest Academy', motto: 'Courage and character', b1: '#6b1530', b2: '#a62648', tint: '#fbecf0' },
  { id: 'saffron', name: 'Saffron Hill School', motto: 'Light the way', b1: '#7a2e05', b2: '#b04c0d', tint: '#fdf1e6' },
];

// ---- Calendar: the demo's "today" is Wednesday 18 November 2026 ----
export const TODAY = { m: 11, d: 18, label: 'Wednesday, 18 November' };
export const months = {
  10: { name: 'October 2026', days: 31, start: 4, off: { 2: 'Gandhi Jayanti', 20: 'Dussehra' }, until: 31 },
  11: { name: 'November 2026', days: 30, start: 0, off: { 8: 'Diwali', 9: 'Diwali break', 10: 'Diwali break', 24: 'Guru Nanak Jayanti' }, until: 18 },
};
// P present, A absent, L leave, H holiday, S Sunday, '' not marked yet
export function dayStatus(child, m, d) {
  const mo = months[m];
  if (mo.off[d]) return 'H';
  if ((mo.start + d - 1) % 7 === 0) return 'S';
  if (d > mo.until) return '';
  if (child.absent[m]?.includes(d)) return 'A';
  if (child.leave[m]?.includes(d)) return 'L';
  return 'P';
}
export function attendance(child, m) {
  const c = { P: 0, A: 0, L: 0 };
  for (let d = 1; d <= months[m].days; d += 1) { const s = dayStatus(child, m, d); if (s in c) c[s] += 1; }
  const marked = c.P + c.A + c.L;
  return { ...c, marked, pct: Math.round((c.P / marked) * 100) };
}
export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
export const total = (child) => child.fees.reduce((s, f) => s + f[1], 0);

export const children = [
  {
    id: 'anaya', name: 'Anaya Bansal', first: 'Anaya', cls: 'Class 8 - B', adm: 'CV-2041', roll: 7, dob: '14 May 2013', blood: 'B+', house: 'Ganga House', teacher: 'Ms Kavita Rao',
    absent: { 10: [14], 11: [5] }, leave: { 10: [27], 11: [13] },
    timetable: [['8:20', 'Mathematics', 'Mr Arjun Nair'], ['9:00', 'Science', 'Ms Kavita Rao'], ['9:40', 'English', 'Ms Leena Dsouza'], ['10:40', 'Hindi', 'Mr Suresh Joshi'], ['11:20', 'Social Science', 'Ms Farah Khan'], ['12:00', 'Art', 'Ms Pooja Sethi']],
    homework: [['Mathematics', 'Exercise 7.2, questions 4 to 9. Show the working for each percentage.', 'Tomorrow'], ['Science', 'Label the parts of a plant cell and an animal cell.', 'Friday']],
    notes: [['Announcement', 'Bring your art file on Friday for the winter exhibition.'], ['Remark', 'Anaya explained photosynthesis very clearly in class today.']],
    assignments: [['Water cycle model', 'Science', '23 Nov', 'Pending'], ['Book review: The Blue Umbrella', 'English', '16 Nov', 'Submitted'], ['Data handling worksheet', 'Mathematics', '9 Nov', 'Graded']],
    plan: ['Comparing Quantities', 'Find percentage increase and decrease, and use them in shop discounts.'],
    resources: [['Percentages: worked examples', 'PDF'], ['Cell structure: class notes', 'PDF'], ['Maps of the Mughal Empire', 'Link']],
    tests: [
      { title: 'Class Test: Percentages', subject: 'Mathematics', date: '12 Nov', got: 21, max: 25, q: [['Find a percentage', 5, 5], ['Percentage increase', 6, 8], ['Discount problem', 7, 7], ['Word problem', 3, 5]], good: 'Accurate with discounts and direct percentages.', improve: 'Read word problems twice before choosing the base value.', practice: 'Five short problems on percentage increase.' },
      { title: 'Class Test: The Cell', subject: 'Science', date: '6 Nov', got: 23, max: 25, q: [['Label the diagram', 10, 10], ['Functions', 7, 8], ['Compare cells', 6, 7]], good: 'Neat, complete diagrams.', improve: 'Give one example with every function.', practice: 'Write functions of five organelles.' },
    ],
    trend: { Mathematics: [68, 72, 76, 84], Science: [80, 79, 86, 92], English: [74, 78, 77, 81] },
    report: [['English', 81, 'A2'], ['Hindi', 85, 'A2'], ['Mathematics', 76, 'B1'], ['Science', 86, 'A2'], ['Social Science', 79, 'B1']],
    fees: [['Tuition, Quarter 3', 13500, '30 Nov'], ['Transport, Quarter 3', 3600, '30 Nov'], ['Activity fee', 900, '30 Nov']],
    paid: [['Quarter 2', 18000, '10 Aug 2026', 'CV/26/1184'], ['Quarter 1', 18000, '12 Apr 2026', 'CV/26/0317']],
    remarks: [['Positive', 'Teamwork', 'Led her group calmly during the lab activity and gave everyone a turn.', 'Ms Kavita Rao', '11 Nov'], ['Developmental', 'Academic progress', 'Strong with formulas. Needs regular practice with word problems.', 'Mr Arjun Nair', '4 Nov']],
    awards: [['Second place, inter-house quiz', '30 Oct'], ['Library monitor, Class 8', 'Since July']],
    books: [['The Blue Umbrella', 'Due 24 Nov', 'Issued'], ['A Brief History of India', 'Returned 2 Nov', 'Returned']],
    health: { height: 154, weight: 44, note: 'Dental check-up completed', allergy: 'Peanuts' }, canteen: [420, [['Idli plate', 35], ['Fresh juice', 30]]],
  },
  {
    id: 'kabir', name: 'Kabir Bansal', first: 'Kabir', cls: 'Class 3 - A', adm: 'CV-2873', roll: 15, dob: '2 February 2018', blood: 'O+', house: 'Kaveri House', teacher: 'Ms Meera Pillai',
    absent: { 10: [6, 7], 11: [] }, leave: { 10: [], 11: [6] },
    timetable: [['8:20', 'English', 'Ms Meera Pillai'], ['9:00', 'Mathematics', 'Ms Meera Pillai'], ['9:40', 'EVS', 'Mr Rohan Das'], ['10:40', 'Hindi', 'Ms Anita Verma'], ['11:20', 'Games', 'Mr Vikram Gill'], ['12:00', 'Story time', 'Ms Meera Pillai']],
    homework: [['English', 'Read page 42 aloud and learn five new words.', 'Tomorrow'], ['EVS', 'Draw three animals and write where they live.', 'Friday']],
    notes: [['Announcement', 'Sports shoes needed on Thursday.'], ['Remark', 'Kabir helped a classmate find his seat. Very kind.']],
    assignments: [['My family tree', 'EVS', '25 Nov', 'Pending'], ['Table of 6 practice', 'Mathematics', '12 Nov', 'Graded']],
    plan: ['Tables of 6 and 7', 'Learn the tables by making equal groups with buttons and beads.'],
    resources: [['Table of 6 practice sheet', 'PDF'], ['Animals and their homes', 'PDF']],
    tests: [
      { title: 'Class Test: Tables', subject: 'Mathematics', date: '11 Nov', got: 17, max: 20, q: [['Table of 5', 5, 5], ['Table of 6', 6, 8], ['Equal groups', 6, 7]], good: 'Quick and confident with the table of 5.', improve: 'Say the table of 6 aloud every day.', practice: 'Ten questions on the table of 6.' },
      { title: 'Spelling Test 4', subject: 'English', date: '4 Nov', got: 18, max: 20, q: [['Dictation', 14, 15], ['Fill the letters', 4, 5]], good: 'Clear handwriting.', improve: 'Watch words with double letters.', practice: 'Write six words with double letters.' },
    ],
    trend: { Mathematics: [74, 78, 80, 85], English: [82, 80, 88, 90], EVS: [85, 88, 86, 91] },
    report: [['English', 88, 'A2'], ['Hindi', 82, 'A2'], ['Mathematics', 80, 'B1'], ['EVS', 86, 'A2'], ['Art', 92, 'A1']],
    fees: [['Tuition, Quarter 3', 10800, '30 Nov'], ['Transport, Quarter 3', 3600, '30 Nov'], ['Activity fee', 600, '30 Nov']],
    paid: [['Quarter 2', 15000, '10 Aug 2026', 'CV/26/1185'], ['Quarter 1', 15000, '12 Apr 2026', 'CV/26/0318']],
    remarks: [['Positive', 'Kindness', 'Shared his crayons with a new classmate without being asked.', 'Ms Meera Pillai', '12 Nov']],
    awards: [['Reading star of the month', 'October'], ['Sack race finalist', '17 Oct']],
    books: [['The Hungry Caterpillar', 'Due 20 Nov', 'Issued']],
    health: { height: 127, weight: 25, note: 'Vision screening completed', allergy: 'None reported' }, canteen: [260, [['Fruit bowl', 45]]],
  },
  {
    id: 'ishaan', name: 'Ishaan Bansal', first: 'Ishaan', cls: 'Class 11 - Science', adm: 'CV-1190', roll: 21, dob: '29 August 2010', blood: 'B+', house: 'Narmada House', teacher: 'Dr Neha Kapoor',
    absent: { 10: [22], 11: [3, 16] }, leave: { 10: [], 11: [] },
    timetable: [['8:20', 'Physics', 'Dr Neha Kapoor'], ['9:00', 'Physics Lab', 'Dr Neha Kapoor'], ['9:40', 'Chemistry', 'Mr Imran Sheikh'], ['10:40', 'Mathematics', 'Ms Divya Menon'], ['11:20', 'English', 'Ms Leena Dsouza'], ['12:00', 'Computer Science', 'Mr Karan Malik']],
    homework: [['Physics', 'Numericals 11 to 18 on work and energy.', 'Tomorrow'], ['Mathematics', 'Prove identities 3, 5 and 8 from the worksheet.', 'Friday']],
    notes: [['Announcement', 'Career guidance session on Saturday at 10 am in the auditorium.'], ['Remark', 'Lab record is up to date.']],
    assignments: [['Projectile motion report', 'Physics', '26 Nov', 'Pending'], ['Periodic trends poster', 'Chemistry', '13 Nov', 'Submitted']],
    plan: ['Work, Energy and Power', 'Use the work-energy theorem to solve problems with friction.'],
    resources: [['Work and energy: solved numericals', 'PDF'], ['Lab manual: experiment 6', 'PDF'], ['Trigonometric identities sheet', 'PDF']],
    tests: [
      { title: 'Unit Test: Laws of Motion', subject: 'Physics', date: '10 Nov', got: 26, max: 35, q: [['Free body diagrams', 9, 10], ['Friction', 7, 10], ['Pulley problem', 6, 10], ['Reasoning', 4, 5]], good: 'Free body diagrams are complete and labelled.', improve: 'Write the sign convention before solving pulley problems.', practice: 'Three pulley problems with two masses.' },
      { title: 'Class Test: Trigonometry', subject: 'Mathematics', date: '3 Nov', got: 22, max: 25, q: [['Identities', 13, 15], ['General solutions', 9, 10]], good: 'Well-ordered proofs.', improve: 'State the domain in general solutions.', practice: 'Four general-solution questions.' },
    ],
    trend: { Physics: [62, 66, 71, 74], Chemistry: [70, 69, 75, 78], Mathematics: [78, 82, 84, 88] },
    report: [['English', 82, 'A2'], ['Physics', 71, 'B1'], ['Chemistry', 75, 'B1'], ['Mathematics', 84, 'A2'], ['Computer Science', 90, 'A2']],
    fees: [['Tuition, Quarter 3', 16500, '30 Nov'], ['Transport, Quarter 3', 3600, '30 Nov'], ['Laboratory fee', 1500, '30 Nov']],
    paid: [['Quarter 2', 21600, '10 Aug 2026', 'CV/26/1186'], ['Quarter 1', 21600, '12 Apr 2026', 'CV/26/0319']],
    remarks: [['Positive', 'Leadership', 'Organised the science club demonstration and shared the credit.', 'Dr Neha Kapoor', '9 Nov']],
    awards: [['Science club secretary', 'Since July'], ['District coding contest, participant', '24 Oct']],
    books: [['Concepts of Physics, Part 1', 'Due 27 Nov', 'Issued']],
    health: { height: 172, weight: 61, note: 'Annual screening completed', allergy: 'None reported' }, canteen: [180, [['Sandwich', 40], ['Lassi', 35]]],
  },
];

export const dateSheet = [['Mon 7 Dec', 'English'], ['Wed 9 Dec', 'Mathematics'], ['Fri 11 Dec', 'Science'], ['Mon 14 Dec', 'Hindi']];
export const seniorSheet = [['Mon 7 Dec', 'Physics'], ['Wed 9 Dec', 'Mathematics'], ['Fri 11 Dec', 'Chemistry'], ['Mon 14 Dec', 'English']];
export const notices = [['Winter uniform from 1 December', 'Full winter uniform is needed from Tuesday, 1 December.', 'Today, 10:30', true], ['Parent-teacher meeting', 'Saturday, 28 November, 9 am to 12 noon. Please collect a slip at the reception.', '16 Nov', false], ['Winter exhibition', 'Families are welcome on Friday, 20 November, from 11 am.', '13 Nov', true]];
export const calendar = [['20 Nov', 'Winter exhibition', 'Event'], ['24 Nov', 'Guru Nanak Jayanti', 'Holiday'], ['28 Nov', 'Parent-teacher meeting', 'PTM'], ['7 Dec', 'Term 2 examinations begin', 'Exam'], ['25 Dec', 'Christmas, winter break begins', 'Holiday']];

// [id, label, group, status, what the visitor is looking at, related page, link label]
export const screens = [
  ['home', 'Parent home', 'Every day', 'live', 'Today at a glance: attendance, homework, dues and notices for the child you picked.'],
  ['profile', 'Student profile', 'Every day', 'live', 'Class, section, house, family contacts and transport route, from the school’s own record.', '/student-information-system-school', 'Student records'],
  ['children', 'Switch child', 'Every day', 'live', 'Brothers and sisters linked by the school appear together. Pick one and the screens follow.'],
  ['alerts', 'Notifications', 'Every day', 'live', 'Each alert opens the screen it is about.'],
  ['attendance', 'Attendance', 'Every day', 'live', 'A month at a time. Tap a day to see what was marked.', '/school-attendance-management-software', 'Attendance management'],
  ['leave', 'Leave application', 'Every day', 'live', 'Send a request with dates and a reason, then follow its status.'],
  ['homework', 'Homework', 'Learning', 'live', 'Homework from each subject teacher, with attachments. Acknowledge it once you have read it.'],
  ['diary', 'Daily diary', 'Learning', 'live', 'Announcements and remarks teachers write in the digital diary.'],
  ['timetable', 'Class timetable', 'Learning', 'live', 'Today’s periods and teachers, including substitutions.', '/school-timetable-software', 'Timetable software'],
  ['lms', 'Learning (LMS)', 'Learning', 'live', 'The week’s learning plan, study material and online classes, shared by teachers.', '/lms', 'EduBridge LMS'],
  ['assignments', 'Assignments', 'Learning', 'live', 'See what is due. Students submit photos or a PDF of their work.', '/lms', 'EduBridge LMS'],
  ['library', 'Library', 'Learning', 'live', 'Books on loan, due dates, returns and any fine.', '/library', 'Library software'],
  ['exams', 'Exam schedule', 'Exams', 'live', 'The published date sheet, with room and seat once seating is released.', '/school-examination-management-software', 'Examination management'],
  ['results', 'Test results', 'Exams', 'live', 'Marks for each question, strengths and what to practise, after the teacher releases them.', '/ai-assessment-evaluation-school', 'AI assessment'],
  ['report', 'Report card', 'Exams', 'shared', 'The school designs the report card in the ERP and adds the finished PDF to the child’s documents.', '/custom-report-card-designer-school', 'Report card software'],
  ['performance', 'Academic progress', 'Exams', 'shared', 'Subject trends are part of the school’s result analysis. Teachers can share the PDF at a meeting.', '/exam-result-analysis-software', 'Result analytics'],
  ['fees', 'Fee dashboard', 'Fees and travel', 'live', 'Every fee head, its due date and what is still to pay. Try paying: it is only a simulation.', '/school-fee-management-software', 'Fee management'],
  ['payments', 'Payment history', 'Fees and travel', 'live', 'Every payment the school has recorded, online or at the counter.', '/school-fee-management-software', 'Fee management'],
  ['receipt', 'Fee receipt', 'Fees and travel', 'live', 'Open the PDF receipt or save it to the phone.', '/school-fee-management-software', 'Fee management'],
  ['bus', 'School bus', 'Fees and travel', 'setup', 'The bus on a map while the driver shares the trip, with your pickup and drop stops.', '/school-college-transport-management-software', 'Transport management'],
  ['notices', 'School notices', 'School life', 'live', 'Circulars with their attachments, in one place.', '/school-communication-software', 'School communication'],
  ['holidays', 'Holiday calendar', 'School life', 'live', 'Holidays from the academic calendar the school has published.'],
  ['events', 'School events', 'School life', 'live', 'Events, PTM dates and exams from the same calendar.'],
  ['chat', 'Secure chat', 'School life', 'live', 'Messages with the child’s own teachers, inside the school’s app. Nobody’s phone number is shown.', '/secure-school-chat-app', 'Secure school chat'],
  ['remarks', 'Teacher remarks', 'School life', 'live', 'Observations staff chose to share. Internal notes stay with the school.', '/student-360-view', 'Student 360° view'],
  ['health', 'Health record', 'School life', 'live', 'Height, weight, screenings and allergies. Families can send an update for the school to verify.', '/health-physical-education-software', 'Health and PE'],
  ['canteen', 'Canteen balance', 'School life', 'scoped', 'Prepaid balance and itemised purchases, where the school takes up the cashless canteen.', '/smart-campus', 'Smart Campus'],
].map(([id, label, group, status, text, href, link]) => ({ id, label, group, status, text, href, link }));
export const groups = ['Every day', 'Learning', 'Exams', 'Fees and travel', 'School life'];

// A day in the life. `push` = a notification the app really sends; `open` = something the parent looks up.
export const day = [
  { time: '7:15 am', title: 'The bus is close', text: 'The alert goes out when the bus comes within the distance set for your stop.', app: 'Transport', head: 'School Bus Approaching', body: 'Your school bus is within 1500 metres of your pickup stop. Please be ready.', screen: 'bus', status: 'setup' },
  { time: '8:05 am', title: 'Attendance is marked', text: 'The class teacher marks the register on a phone. You know a moment later, whether the mark is present, absent or leave.', app: 'Attendance', head: 'Attendance Marked', body: 'Attendance for 18 November is present.', screen: 'attendance', status: 'live' },
  { time: '10:30 am', title: 'A notice, not a crumpled slip', text: 'The office publishes one circular. Every family it is meant for gets it.', app: 'Circulars', head: 'New Circular', body: 'Winter uniform from 1 December.', screen: 'notices', status: 'live' },
  { time: '1:30 pm', title: 'Homework is posted', text: 'It arrives with its attachment, so nothing depends on what was copied from the board.', app: 'Diary', head: 'New diary entry', body: 'Mathematics homework: Exercise 7.2, questions 4 to 9.', screen: 'homework', status: 'live' },
  { time: '2:15 pm', title: 'The bus is running late', text: 'The transport team reports a delay once, and families on that bus are told.', app: 'Transport', head: 'School Bus Delay', body: 'Your school bus is running approximately 10 minutes late due to heavy traffic. Please expect a delayed drop.', screen: 'bus', status: 'setup' },
  { time: '3:00 pm', title: 'Almost home', text: 'The same distance alert works for the drop stop, so someone can be at the gate.', app: 'Transport', head: 'School Bus Approaching', body: 'The school bus is within 1500 metres of your drop location.', screen: 'bus', status: 'setup' },
  { time: '5:00 pm', title: 'Homework, together', text: 'Open the diary, read the instructions and acknowledge them.', screen: 'homework', status: 'live' },
  { time: '7:00 pm', title: 'How is maths going?', text: 'Open the last test: marks for each question, what went well and what to practise.', screen: 'results', status: 'live' },
];

export const questions = [
  ['homework', 'What is today’s homework?', 'Each subject teacher posts to the digital diary, with worksheets attached.'],
  ['lms', 'What are they learning this week?', 'The learning plan shows the topic, the goal and the study material for it.'],
  ['assignments', 'Has the project been submitted?', 'Every assignment shows its due date and whether it is pending, submitted or graded.'],
  ['timetable', 'Who teaches the third period?', 'The timetable names the subject and teacher, and shows a substitute when there is one.'],
  ['exams', 'When do exams start?', 'The date sheet appears once the school publishes it. The room and seat follow.'],
  ['chat', 'Can I ask the teacher something?', 'Write to the child’s own teachers in the school’s app, under the school’s chat rules.'],
];

export const messages = [
  { id: 'circular', label: 'Circular', who: 'School office', head: 'New Circular', body: 'Winter exhibition: families are welcome on Friday from 11 am.', then: 'Opens the circular with its PDF.', screen: 'notices' },
  { id: 'fee', label: 'Fee reminder', who: 'Accounts', head: 'Fee Reminder', body: 'Quarter 3 fees are due on 30 November.', then: 'Opens the fee dashboard.', screen: 'fees' },
  { id: 'consent', label: 'Consent request', who: 'Class teacher', head: 'Consent needed', body: 'Science centre visit on 2 December. Please respond by Friday.', then: 'A linked parent login can consent, decline or send a signed form.', screen: 'alerts' },
  { id: 'exam', label: 'Date sheet', who: 'Examination cell', head: 'Exam Date Sheet Published', body: 'The Term 2 date sheet is ready.', then: 'Opens the date sheet.', screen: 'exams' },
  { id: 'chat', label: 'Teacher message', who: 'Ms Kavita Rao', head: 'School Chat', body: 'Thank you for the note. She can submit the model on Monday.', then: 'Opens the conversation.', screen: 'chat' },
  { id: 'pay', label: 'Payment', who: 'Accounts', head: 'Fee Payment Received', body: 'Your payment has been received. The receipt is in the app.', then: 'Opens fees, with the receipt under history.', screen: 'payments' },
];

export const campus = [
  ['Teacher remarks', 'live', 'Dated observations with a category and a tone. A family sees only what staff share.'],
  ['Activities and leadership', 'live', 'Verified achievements, events, house duties and student council roles.'],
  ['Digital student identity', 'scoped', 'A QR code on the ID card that opens the right view for signed-in, authorised staff. No personal data sits in the code.'],
  ['Cashless canteen', 'scoped', 'A prepaid balance, a daily limit and itemised purchases that a parent can check.'],
];

export const stakeholders = [
  ['Parents', ['School information at any hour', 'A clear view of learning, not just final marks', 'Fees, receipts and dues in one place', 'One login for brothers and sisters']],
  ['School management', ['Fewer routine enquiries at the front desk', 'Your own name on every family’s phone', 'One place to publish, and one record behind it', 'Access that follows each person’s role']],
  ['Teachers', ['Write homework once for the whole class', 'Attendance marked on the phone reaches families', 'Conversations stay in the school’s app, not on a personal number']],
  ['Students', ['Timetable, assignments and date sheet together', 'Study material shared by their own teachers', 'Feedback that says what to practise next']],
];

export const security = [
  ['A family sees its own child', 'Parents open only the children the school has linked to them. The server checks this link, not just the screen.'],
  ['Every role has its own view', 'A teacher works with assigned classes, accounts with fees, health staff with health records.'],
  ['The school decides', 'Your administrators create logins, link brothers and sisters, choose modules and set the chat rules.'],
  ['Shared on purpose', 'Teacher observations are private to staff until someone chooses to share them.'],
  ['No numbers on show', 'Teachers and families write to each other in the app without seeing a phone number.'],
  ['Results wait for the teacher', 'Marks and feedback reach a family only after the teacher releases them.'],
];

export const compare = [
  ['Homework', 'Copied into a paper diary', 'Posted by the teacher, with attachments'],
  ['Fee questions', 'A call or a visit to the accounts office', 'Dues, history and receipts on the phone'],
  ['Circulars', 'Printed and sent home in the bag', 'Published once, with a notification'],
  ['Bus updates', 'Phone calls to the driver or the office', 'Live location and alerts, where GPS trips are set up'],
  ['Test results', 'Wait for the answer sheet to come home', 'Marks and feedback when the teacher releases them'],
  ['Systems', 'Separate tools for fees, learning and messages', 'One ERP and LMS behind one app'],
  ['Conversations', 'Groups where numbers are visible to everyone', 'Private messages with the child’s own teachers'],
];

export const faqs = [
  { q: 'What is a school parent app?', a: 'A school parent app is a mobile app that gives families secure access to their own child’s school information. It usually covers attendance, homework, fees, results, notices and transport. In EduBridge, the app reads the same records the school uses, so nobody types the information twice.' },
  { q: 'How does the EduBridge Parent App work?', a: 'Your school runs EduBridge ERP. When a teacher marks attendance or accounts records a payment, the family sees it in the app. The school creates the logins and decides which modules are switched on.' },
  { q: 'Can parents view attendance?', a: 'Yes. The app shows a monthly calendar with present, absent, leave and holidays, along with the totals. The family gets a notification when attendance is marked or changed.' },
  { q: 'Can parents pay school fees in the app?', a: 'Yes, once the school has connected its payment gateway. Parents see each fee head, transport fees and any previous balance, and pay what is due. Payments made at the school counter appear in the same history.' },
  { q: 'Can parents download fee receipts?', a: 'Yes. Every payment in the history has a PDF receipt that can be opened or saved to the phone.' },
  { q: 'Can parents track the school bus?', a: 'Yes, if the school has set up GPS trips. The app shows the bus on a map while the driver is sharing the trip, with the child’s pickup and drop stops. Families also get an alert when the bus comes within a set distance of the stop, and when the transport team reports a delay. The app does not predict an exact arrival time.' },
  { q: 'Can parents check homework?', a: 'Yes. Homework, announcements and remarks appear in the digital diary with any attachments. Assignments have their own screen with due dates and status.' },
  { q: 'Can parents see results and download report cards?', a: 'Class test results open in the app with marks for each question and teacher-approved feedback. Term report cards are designed and produced in the ERP, and the school can add the finished PDF to the child’s documents for the family to open.' },
  { q: 'Can one parent see more than one child?', a: 'Yes. When the school links brothers and sisters, the parent switches between them without signing out. The profile, fees, timetable and diary follow the child who is selected.' },
  { q: 'Can parents message teachers?', a: 'Yes. From the child’s login, families can use School Chat with the teachers assigned to that child, following the school’s chat rules. Phone numbers are not shown, and families cannot message other families.' },
  { q: 'Can our school have its own branded app?', a: 'Yes. EduBridge provides apps that carry the school’s name, logo, icon, splash screen and colours, connected to your own ERP. This is subject to your subscription and the deployment arrangements we agree with you.' },
  { q: 'Is the app available for Android and iOS?', a: 'Yes. EduBridge builds apps for both Android and iOS. A few features differ between the two, and we can show you both in the demo.' },
  { q: 'Does AI decide my child’s marks?', a: 'No. AI can help a teacher check answers and suggest feedback in EduBridge LMS. The teacher reviews the result, changes it where needed and decides when families see it.' },
  { q: 'How is student information protected?', a: 'Everyone signs in, and each role sees only what it needs. A family can open only the children linked to it. The school controls accounts, modules and what staff share with families.' },
  { q: 'Does the app connect directly with the school ERP?', a: 'Yes. The app is part of EduBridge ERP, not a separate product that needs syncing. Attendance, fees, academics, transport and communication all come from the same system.' },
  { q: 'How can our school request a demonstration?', a: 'Choose “Book a Free Live Demo” on this page and leave your contact details. Our team will arrange a time and show you the app with the modules your school is interested in.' },
];

export const related = [
  ['/school-management-software', 'School ERP software', 'Plans, modules and pricing'],
  ['/school-management-system', 'School management system', 'The complete guide'],
  ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Your school’s name and logo'],
  ['/student-360-view', 'Student 360° view', 'The full record, for school leaders'],
  ['/parent-teacher-meeting-management-software', 'Parent-teacher meetings', 'Forms, feedback and follow-up'],
  ['/modules/live-bus-tracking', 'Live bus tracking', 'GPS trips and alerts'],
  ['/school-college-transport-management-software', 'Transport management', 'Routes, buses and staff'],
  ['/lms', 'AI-powered LMS', 'Lessons, tests and assignments'],
  ['/exam-result-analysis-software', 'Result analytics', 'Class, subject and student views'],
  ['/smart-campus', 'Smart Campus', 'Identity, remarks and access'],
  ['/secure-school-chat-app', 'Secure school chat', 'Who can message whom'],
];
