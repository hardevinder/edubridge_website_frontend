// Copy and demo records for /school-task-management-software. Every person and record is fictional.
// Checked against the ERP (department management, action inbox, invigilation, house duty, IQAC office) and the
// phone app on 25 Dec 2026. Department tasks in the ERP go Pending, Acknowledged, In progress, Completed.
export const TODAY = '2027-01-11'; // a Monday
export const SESSION = '2026-27';

// [id, name, colour, head, members [name, responsibility], stock items, introduction]
export const departments = [
  ['science', 'Science', '#0b7a5b', 'Vikram Sethi', [['Nidhi Rao', 'Biology and the garden lab'], ['Arjun Pillai', 'Physics practicals'], ['Farah Khan', 'Chemistry lab in-charge']], 46, 'Teaches physics, chemistry and biology from Class 6 to 12 and runs three laboratories.'],
  ['english', 'English', '#6d3fc0', 'Leena Thomas', [['Rohan Bedi', 'Debate and elocution'], ['Sana Mirza', 'School magazine']], 12, 'Teaches language and literature, and runs the debate club and the school magazine.'],
  ['mathematics', 'Mathematics', '#1d5fbf', 'Harish Nair', [['Pooja Arora', 'Olympiad preparation'], ['Dev Malhotra', 'Maths lab']], 18, 'Teaches mathematics from Class 1 to 12 and prepares students for olympiads.'],
  ['commerce', 'Commerce', '#8a5a00', 'Ritu Bansal', [['Karan Gill', 'Accountancy projects']], 6, 'Teaches accountancy, business studies and economics in the senior classes.'],
  ['humanities', 'Humanities', '#a33b57', 'Joseph Mathew', [['Anita Desai', 'Heritage club'], ['Imran Ali', 'Geography field work']], 9, 'Teaches history, geography and civics, and leads field visits.'],
  ['examination', 'Examination', '#b3261e', 'Suresh Iyer', [['Kavita Joshi', 'Seating and rooms'], ['Manpreet Kaur', 'Answer script custody']], 14, 'Plans every examination, from the date sheet to the last checked script.'],
  ['admissions', 'Admissions', '#0b7285', 'Neha Kapoor', [['Tarun Saini', 'Enquiry follow-up']], 5, 'Handles enquiries, campus visits and registrations.'],
  ['accounts', 'Accounts', '#3f6212', 'Prakash Jain', [['Simran Dhillon', 'Fee counter']], 7, 'Collects fees and keeps the fee records.'],
  ['hr', 'Human Resources', '#86308f', 'Meenal Shah', [['Gaurav Puri', 'Staff records']], 3, 'Looks after staff records, leave and training.'],
  ['transport', 'Transport', '#a14a06', 'Baldev Singh', [['Ravi Kumar', 'Routes and stops']], 11, 'Runs the school buses, routes and stops.'],
  ['sports', 'Sports', '#c2410c', 'Aman Rathore', [['Jyoti Thakur', 'Athletics'], ['Peter D’Souza', 'Indoor games']], 64, 'Trains the school teams and organises the annual sports meet.'],
  ['library', 'Library', '#5b4636', 'Usha Menon', [['Kabir Sood', 'Reading programme']], 8, 'Runs the library and the reading programme.'],
  ['administration', 'Administration', '#334155', 'Rajesh Khanna', [['Deepa Verma', 'Front office'], ['Mohan Lal', 'Campus upkeep']], 22, 'Keeps the campus, office and records running.'],
  ['it', 'IT', '#0369a1', 'Sahil Mehta', [['Priya Das', 'Computer labs']], 58, 'Looks after computer labs, devices and the network.'],
  ['cultural', 'Cultural Activities', '#be185d', 'Isha Chawla', [['Nikhil Roy', 'Music'], ['Tara Bose', 'Theatre']], 27, 'Plans the annual day, assemblies and inter-school competitions.'],
].map(([id, name, color, head, members, stock, intro]) => ({ id, name, color, head, members: [[head, 'Head of department'], ...members], stock, intro }));

// [department, title, person, due, priority, status, finished on, instructions]
export const tasks = [
  ['science', 'Update laboratory inventory', 'Farah Khan', '2027-01-13', 'high', 'progress', '', 'Count glassware and chemicals before the pre-board practicals.'],
  ['science', 'Prepare monthly syllabus completion report', 'Nidhi Rao', '2027-01-15', 'normal', 'pending', '', 'Classes 9 and 10, biology only.'],
  ['science', 'Submit pre-board practical list', 'Arjun Pillai', '2027-01-08', 'urgent', 'pending', '', 'List the experiments and the apparatus for each batch.'],
  ['science', 'Check safety kits in all labs', 'Nidhi Rao', '2027-01-06', 'normal', 'completed', '2027-01-05', ''],
  ['science', 'Finalise science exhibition themes', 'Vikram Sethi', '2027-01-07', 'high', 'completed', '2027-01-07', ''],
  ['english', 'Edit the January magazine pages', 'Sana Mirza', '2027-01-18', 'normal', 'progress', '', 'Two student poems and the principal’s message are ready.'],
  ['english', 'Shortlist speakers for the zonal debate', 'Rohan Bedi', '2027-01-12', 'high', 'submitted', '', 'Four speakers and one reserve.'],
  ['english', 'Set the Class 8 revision paper', 'Leena Thomas', '2027-01-08', 'normal', 'completed', '2027-01-09', ''],
  ['mathematics', 'Prepare olympiad practice sets', 'Pooja Arora', '2027-01-14', 'normal', 'progress', '', ''],
  ['mathematics', 'Report on the Class 10 mock test', 'Harish Nair', '2027-01-09', 'high', 'submitted', '', 'Chapter-wise marks for both sections.'],
  ['commerce', 'Collect project files, Class 12', 'Karan Gill', '2027-01-20', 'normal', 'pending', '', ''],
  ['humanities', 'Plan the museum visit', 'Anita Desai', '2027-01-16', 'normal', 'progress', '', 'Two buses, 74 students.'],
  ['humanities', 'Return checked map work', 'Imran Ali', '2027-01-05', 'low', 'completed', '2027-01-04', ''],
  ['examination', 'Finalize examination seating plan', 'Kavita Joshi', '2027-01-12', 'urgent', 'progress', '', 'Pre-boards start on 18 January. Eight rooms.'],
  ['examination', 'Complete answer script evaluation', 'Manpreet Kaur', '2027-01-10', 'high', 'pending', '', 'Class 11 unit test, 112 scripts.'],
  ['examination', 'Publish the pre-board date sheet', 'Suresh Iyer', '2027-01-04', 'high', 'completed', '2027-01-04', ''],
  ['admissions', 'Prepare admission enquiry report', 'Tarun Saini', '2027-01-13', 'high', 'submitted', '', 'Enquiries received in December, by class.'],
  ['admissions', 'Call families who visited last week', 'Neha Kapoor', '2027-01-08', 'normal', 'completed', '2027-01-08', ''],
  ['accounts', 'Reconcile December fee receipts', 'Simran Dhillon', '2027-01-09', 'high', 'progress', '', ''],
  ['accounts', 'List pending transport fees', 'Prakash Jain', '2027-01-15', 'normal', 'pending', '', ''],
  ['hr', 'Update staff qualification records', 'Gaurav Puri', '2027-01-22', 'low', 'pending', '', ''],
  ['transport', 'Renew the fitness papers for bus 7', 'Ravi Kumar', '2027-01-12', 'urgent', 'progress', '', ''],
  ['transport', 'Revise the fog-season pickup times', 'Baldev Singh', '2027-01-05', 'high', 'completed', '2027-01-07', ''],
  ['sports', 'Organize annual sports meet', 'Aman Rathore', '2027-01-29', 'high', 'progress', '', 'Track events on day one, finals on day two.'],
  ['sports', 'Confirm referees and medical help', 'Jyoti Thakur', '2027-01-19', 'normal', 'pending', '', ''],
  ['library', 'Prepare the reading week list', 'Kabir Sood', '2027-01-14', 'normal', 'approved', '', ''],
  ['administration', 'Submit departmental annual report', 'Deepa Verma', '2027-01-25', 'normal', 'pending', '', 'Collect the year’s records before generating it.'],
  ['administration', 'Repair the assembly hall lights', 'Mohan Lal', '2027-01-07', 'high', 'completed', '2027-01-06', ''],
  ['it', 'Set up computers for online tests', 'Priya Das', '2027-01-13', 'high', 'progress', '', ''],
  ['cultural', 'Audition students for the annual day', 'Tara Bose', '2027-01-16', 'normal', 'progress', '', ''],
  ['cultural', 'Book the sound system', 'Nikhil Roy', '2027-01-11', 'normal', 'pending', '', ''],
  ['examination', 'Print room lists and desk slips', 'Kavita Joshi', '2027-01-15', 'high', 'pending', '', 'One list on each door.'],
  ['examination', 'Arrange scribes for two students', 'Kavita Joshi', '2027-01-14', 'normal', 'pending', '', ''],
  ['administration', 'Collect visitor feedback from open day', 'Deepa Verma', '2027-01-19', 'low', 'progress', '', ''],
  ['sports', 'Send the sports meet budget', 'Aman Rathore', '2027-01-13', 'high', 'pending', '', ''],
  ['it', 'Replace the projector in Room 9', 'Priya Das', '2027-01-20', 'normal', 'pending', '', ''],
].map(([dept, title, who, due, priority, status, done, note], i) => ({ id: i + 1, dept, title, who, due, priority, status, done, note, remark: '' }));

// [department, title, type, start, end, venue, status, students, result, duties [duty, person]]
export const events = [
  ['science', 'Science exhibition', 'Exhibition', '2027-01-21', '2027-01-22', 'Assembly hall', 'approved', 86, '', [['Stall layout', 'Arjun Pillai'], ['Judges’ desk', 'Nidhi Rao']]],
  ['science', 'Water testing workshop', 'Workshop', '2026-11-18', '2026-11-18', 'Chemistry lab', 'completed', 42, 'Students tested samples from six points on campus.', [['Lab supervision', 'Farah Khan']]],
  ['science', 'District science quiz', 'Competition', '2026-09-24', '2026-09-24', 'District auditorium', 'completed', 6, 'The senior team finished second.', [['Escort', 'Vikram Sethi']]],
  ['english', 'Zonal debate', 'Competition', '2027-01-19', '2027-01-19', 'Host school', 'submitted', 5, '', [['Escort', 'Rohan Bedi']]],
  ['english', 'Story writing workshop', 'Workshop', '2026-10-14', '2026-10-14', 'Library', 'completed', 58, 'Twelve stories chosen for the magazine.', []],
  ['mathematics', 'Maths puzzle day', 'Activity', '2026-12-22', '2026-12-22', 'Classrooms', 'completed', 210, 'Every class from 3 to 8 took part.', []],
  ['commerce', 'Mock stock market', 'Activity', '2027-01-27', '2027-01-27', 'Commerce room', 'submitted', 34, '', []],
  ['humanities', 'Museum visit', 'Trip', '2027-01-23', '2027-01-23', 'City museum', 'submitted', 74, '', [['Bus 1 in-charge', 'Imran Ali'], ['Bus 2 in-charge', 'Anita Desai']]],
  ['examination', 'Invigilators’ briefing', 'Meeting', '2027-01-16', '2027-01-16', 'Staff room', 'approved', 0, '', []],
  ['admissions', 'Parent-teacher meeting', 'Meeting', '2027-01-30', '2027-01-30', 'Main block', 'approved', 0, '', [['Help desk', 'Tarun Saini']]],
  ['hr', 'Faculty development workshop', 'Training', '2027-01-15', '2027-01-15', 'Seminar room', 'approved', 0, '', []],
  ['transport', 'Bus evacuation drill', 'Activity', '2026-12-04', '2026-12-04', 'Bus bay', 'completed', 180, 'All eleven buses took part.', []],
  ['sports', 'Annual sports meet', 'Event', '2027-02-04', '2027-02-05', 'School ground', 'approved', 320, '', [['Track events', 'Jyoti Thakur'], ['Scoring', 'Peter D’Souza']]],
  ['sports', 'Inter-school athletics', 'Competition', '2026-11-27', '2026-11-28', 'City stadium', 'completed', 24, 'Seven medals.', [['Team manager', 'Aman Rathore']]],
  ['library', 'Reading week', 'Activity', '2027-01-25', '2027-01-29', 'Library', 'approved', 260, '', []],
  ['it', 'Safe internet seminar', 'Workshop', '2027-01-20', '2027-01-20', 'Computer lab 1', 'approved', 96, '', []],
  ['cultural', 'Cultural programme', 'Event', '2027-02-12', '2027-02-12', 'Assembly hall', 'approved', 140, '', [['Stage', 'Nikhil Roy'], ['Costumes', 'Tara Bose']]],
  ['cultural', 'Inter-school music competition', 'Competition', '2026-10-30', '2026-10-30', 'Town hall', 'completed', 12, 'First place in group song.', []],
].map(([dept, title, type, start, end, venue, status, students, result, duties], i) => ({ id: i + 1, dept, title, type, start, end, venue, status, students, result, remark: '', duties: duties.map(([duty, who]) => ({ duty, who })) }));

// [department, title, level, position, date, who, status, 'student' or 'faculty']
export const achievements = [
  ['science', 'District science quiz', 'District', 'Second place', '2026-09-24', 'Senior quiz team', 'verified', 'student'],
  ['science', 'Best paper at the state teachers’ meet', 'State', 'First', '2026-12-12', 'Vikram Sethi', 'verified', 'faculty'],
  ['science', 'Young inventor award', 'State', 'Finalist', '2027-01-06', 'Aarav Menon, Class 9', 'submitted', 'student'],
  ['english', 'Zonal elocution', 'Zonal', 'First place', '2026-08-20', 'Zoya Khan, Class 10', 'verified', 'student'],
  ['mathematics', 'Regional maths olympiad', 'State', 'Selected', '2026-11-09', 'Ishaan Verma, Class 11', 'verified', 'student'],
  ['humanities', 'Heritage essay contest', 'District', 'Third place', '2026-10-03', 'Riya Sharma, Class 8', 'verified', 'student'],
  ['sports', 'Inter-school athletics', 'District', 'Seven medals', '2026-11-28', 'School athletics team', 'verified', 'student'],
  ['sports', 'Under-17 badminton', 'State', 'Runner-up', '2027-01-05', 'Kabir Anand, Class 10', 'submitted', 'student'],
  ['cultural', 'Inter-school music competition', 'District', 'First place', '2026-10-30', 'Group song team', 'verified', 'student'],
  ['library', 'Reading promotion certificate', 'District', 'Certificate', '2026-12-18', 'Usha Menon', 'verified', 'faculty'],
].map(([dept, title, level, position, date, who, status, kind], i) => ({ id: i + 1, dept, title, level, position, date, who, status, kind }));

// Finished tasks for August to December: [finished on time, finished late] for each month.
export const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
export const history = {
  science: [[6, 1], [7, 2], [8, 1], [9, 1], [7, 0]], english: [[5, 1], [5, 0], [6, 2], [4, 1], [6, 1]], mathematics: [[4, 0], [6, 1], [5, 1], [6, 0], [5, 1]],
  commerce: [[2, 0], [3, 1], [3, 0], [4, 1], [3, 0]], humanities: [[4, 1], [3, 1], [5, 0], [5, 1], [4, 0]], examination: [[3, 0], [11, 2], [5, 0], [6, 1], [12, 2]],
  admissions: [[3, 1], [2, 0], [3, 0], [4, 1], [6, 1]], accounts: [[6, 1], [5, 1], [7, 1], [6, 0], [7, 2]], hr: [[3, 0], [2, 0], [3, 1], [2, 0], [3, 0]],
  transport: [[4, 1], [4, 2], [3, 1], [4, 0], [5, 2]], sports: [[4, 0], [5, 1], [6, 1], [9, 1], [5, 1]], library: [[2, 0], [3, 0], [3, 0], [3, 1], [3, 0]],
  administration: [[7, 2], [6, 1], [7, 2], [8, 1], [7, 2]], it: [[4, 0], [5, 0], [4, 1], [5, 0], [6, 1]], cultural: [[3, 0], [4, 1], [9, 1], [5, 1], [6, 0]],
};

// Records other modules send to My Actions. `app`: the phone app can open this record from the inbox.
export const inbox = [
  { id: 'syllabus', group: 'approval', title: 'Syllabus plan, Class 9 Science', from: 'Nidhi Rao', source: 'Syllabus approval', due: '2027-01-12', app: true, record: [['Term', 'Term 2'], ['Chapters', '6'], ['Periods', '38'], ['Teacher’s note', 'Sound moved after pre-boards.']], acts: ['Approve', 'Return for correction'] },
  { id: 'leave', group: 'approval', title: 'Leave request, Rohan Bedi', from: 'Human Resources', source: 'Leave request', due: '2027-01-14', app: false, record: [['Dates', '14 to 15 January'], ['Type', 'Casual leave'], ['Reason', 'Family function']], acts: ['Approve', 'Reject'] },
  { id: 'letter', group: 'approval', title: 'Experience letter for a former teacher', from: 'Gaurav Puri', source: 'Official document', due: '2027-01-15', app: true, record: [['Letter', 'Experience letter'], ['Prepared by', 'Gaurav Puri']], acts: ['Approve'] },
  { id: 'award', group: 'approval', title: 'Student of the month, Class 7', from: 'Isha Chawla', source: 'Student recognition', due: '', app: false, record: [['Student', 'Anaya Kapoor, Class 7 B'], ['For', 'Leading the clean campus drive']], acts: ['Approve'] },
];
export const teacherInbox = [
  { id: 'scripts', group: 'review', title: 'Check 12 answers, Class 8 Science test', from: 'Smart Assessments', source: 'Assessment review', due: '2027-01-13', app: true, record: [['Test', 'Photosynthesis, Class 8 A'], ['Waiting', '12 written answers']], acts: ['Mark as completed'] },
];

// Section: duties. `via` is where the ERP keeps this kind of duty.
export const duties = [
  { id: 'exam', title: 'Examination duty', who: 'Harish Nair', by: 'Suresh Iyer', at: '18 January, 8:15 am', place: 'Room 104', text: 'Collect the question papers from the control room and mark attendance in the first ten minutes.', via: 'Invigilation duties', href: '/exam-invigilation-management-software' },
  { id: 'assembly', title: 'Assembly responsibility', who: 'Isha Chawla', by: 'Principal', at: '12 January, 7:50 am', place: 'Assembly ground', text: 'Blue House leads. Prayer, thought, news and one student talk.', via: 'House duty and assembly' },
  { id: 'event', title: 'Event coordination', who: 'Arjun Pillai', by: 'Vikram Sethi', at: '21 January, 8:00 am', place: 'Assembly hall', text: 'Lay out 24 stalls for the science exhibition and keep both exits clear.', via: 'Event duty' },
  { id: 'reporting', title: 'Academic reporting', who: 'Nidhi Rao', by: 'Vikram Sethi', at: 'Due 15 January', place: 'Science', text: 'Prepare the monthly syllabus completion report for Classes 9 and 10.', via: 'Department task' },
  { id: 'admission', title: 'Admission responsibility', who: 'Tarun Saini', by: 'Neha Kapoor', at: 'Due 13 January', place: 'Admissions', text: 'Prepare the December enquiry report, class by class.', via: 'Department task' },
  { id: 'lab', title: 'Laboratory management', who: 'Farah Khan', by: 'Vikram Sethi', at: 'Due 13 January', place: 'Chemistry lab', text: 'Count glassware and chemicals, then update the department’s stock.', via: 'Department task and stock' },
  { id: 'library', title: 'Library responsibility', who: 'Kabir Sood', by: 'Usha Menon', at: 'Due 14 January', place: 'Library', text: 'Prepare the reading list for Classes 3 to 8.', via: 'Department task' },
  { id: 'admin', title: 'Administrative duty', who: 'Deepa Verma', by: 'Rajesh Khanna', at: 'All year', place: 'Senior wing', text: 'In-charge of the senior wing: late arrivals, notices and visitors’ queries.', via: 'Staff position' },
];

// [name, what the workspace is used for, link to the module that serves it]
export const institutions = {
  school: { label: 'School', lead: 'From the science lab to the bus bay, each team runs its own workspace.', items: [
    ['Academic departments', 'Teachers, mapped subjects, lesson plans, syllabus plans and diary entries for the department', '/ai-lesson-plan-generator-school'], ['Examination', 'Tasks before and after exams. Seating and invigilation have their own screens', '/school-examination-management-software'],
    ['Sports', 'Meets, team duties, participants and medals', '/health-physical-education-software'], ['Cultural activities', 'Annual day, competitions and results'], ['Admissions', 'Tasks for the admission team, next to the enquiry records', '/admission-crm'], ['Transport', 'Tasks for route and bus staff', '/school-college-transport-management-software'],
    ['Accounts', 'Month-end and audit work, assigned by name', '/school-fee-management-software'], ['Library', 'Reading programmes, tasks and stock', '/library'], ['Administration', 'Office, front desk and campus upkeep'], ['Health and wellness', 'Health camps and follow-up tasks', '/health-physical-education-software'],
  ] },
  college: { label: 'College', lead: 'The same workspace for every teaching department, cell and office on campus.', items: [
    ['Academic departments', 'HOD, faculty, subjects, seminars and achievements', '/college-erp'], ['Examination cell', 'Tasks around internal and semester exams', '/college-examination-management-software'], ['IQAC', 'Actions with target dates, reports and confirmation by the coordinator', '/iqac-management-software'], ['NAAC', 'Metrics given to a department and an owner, with evidence', '/naac-record-keeping-software'],
    ['Training and placement', 'Drive preparation and team duties', '/college-placement-management-software'], ['Research and development', 'Workshops, seminars and faculty achievements'], ['Hostel administration', 'Warden tasks and upkeep', '/college-hostel-management-software'], ['Student welfare', 'Camps, clubs and student activities'],
    ['Alumni relations', 'Meets and alumni events', '/college-alumni-management-software'], ['Administrative departments', 'Office, accounts, HR and estate teams', '/school-hr-payroll-software'],
  ] },
};

// [old way, with EduBridge]
export const compare = [
  ['“Sir told me in the corridor.”', 'Every task has a name, a deadline and an owner'],
  ['Did you see my WhatsApp message?', 'One list of work for each department'],
  ['The register is with someone else', 'Records stay with the department'],
  ['I thought they were doing it', 'One person is responsible, and everyone can see who'],
  ['Calling again to ask about it', 'Overdue work is counted on the dashboard'],
  ['Annual report: search last year’s files', 'The report is built from the year’s records'],
];

// [what happens, how staff see it, sent as a phone alert?]
export const alerts = [
  ['A department task is assigned to you', 'Phone alert with the title and due date. Tap it to open the department', 'yes'],
  ['A deadline is close or has passed', 'Moves up in My Actions: high in the last two days, urgent once overdue', 'inbox'],
  ['An approval is waiting for you', 'Listed in My Actions with the person and the date', 'inbox'],
  ['An event is approved', 'Appears in the academic calendar, and staff duties become active', 'inbox'],
  ['An IQAC action is assigned (colleges)', 'Phone alert, and the coordinator can send a reminder', 'yes'],
];

export const connections = {
  shared: [
    ['/roles/principal', 'Principal Command Center', 'Counts overdue department tasks and links to them'], ['/modules/action-inbox', 'My Actions', 'Shows your open department tasks with approvals from other modules'], ['/roles/hod', 'HOD Workspace', 'Team, subjects, tasks, events, stock and achievements'],
    ['/modules/academic-calendar', 'Academic Calendar', 'An approved department event is added for you'], ['/school-college-inventory-management-software', 'Inventory Management', 'Department stock, issue to staff and returns'], ['/ai-lesson-plan-generator-school', 'Academic Management', 'Lesson plans, syllabus plans and diary entries of department teachers'],
    ['/school-hr-payroll-software', 'HR Management', 'Leave requests reach My Actions for HR and management'], ['/iqac-management-software', 'IQAC Management', 'Uses the same departments for actions and activities'], ['/naac-record-keeping-software', 'NAAC Record Keeping', 'Gives each metric to a department and an owner'],
  ],
  beside: [
    ['/exam-invigilation-management-software', 'Examination Management', 'Invigilation duties have their own roster'], ['/admission-crm', 'Admission CRM', 'Counsellor follow-ups stay in the CRM'], ['/secure-school-chat-app', 'Secure School Chat', 'Talk about the work without sharing phone numbers'],
  ],
};

export const faqs = [
  ['What is school task management software?', 'It is software where work is assigned to a named person with a priority and a deadline, and then followed until it is finished. In EduBridge ERP, tasks belong to departments, so the same place also holds the department’s team, events, duties, achievements and annual report.'],
  ['Can principals assign tasks to teachers?', 'Yes. Principals, administrators, academic coordinators and HR can assign a task to any active staff member in any department. An HOD can do the same inside their own department.'],
  ['Can every department manage its own responsibilities?', 'Yes. Management creates the departments and names the head. The head then assigns tasks, plans events, gives out event duties, issues department stock and records achievements. People outside the department cannot open its workspace unless they are part of school management.'],
  ['Can HODs track task completion?', 'Yes. The HOD sees every task with its owner, priority, deadline and status, and counts of pending and overdue tasks. Task statuses are Pending, Acknowledged, In progress and Completed.'],
  ['Can staff access assigned tasks on mobile?', 'Yes. A new task sends an alert to the phone. In the app, staff can start and complete tasks, acknowledge duties and see their open work in My Actions. HODs can also assign tasks and submit events and achievements from the app.'],
  ['Can management monitor all departments?', 'Yes. School management can open the dashboard of every department, and the Command Center shows how many department tasks are overdue. One screen that charts all departments side by side, as in the demo on this page, is not part of the ERP yet.'],
  ['Can tasks be approved or returned for revision?', 'Not for ordinary department tasks yet. The person marks the task completed. Approval does exist for department events, which can be approved, rejected or sent back for changes, and achievements are verified before they are published. In colleges, an IQAC action must be reported, and the coordinator confirms it or returns it with a reason.'],
  ['Can departmental events and achievements be recorded?', 'Yes. An event has dates, a venue, an in-charge, staff duties, student participants and results. An achievement has a level, a position, a date and the student or team. Once verified, both can also be shown on the school website.'],
  ['Can annual department reports be generated?', 'Yes. Choose the session and generate the report. It lists the department’s approved events and verified achievements, with counts of student participations, staff duties and stock items, ready to print or save as a PDF. The list of members and of completed tasks is not printed in the report yet.'],
  ['Can colleges use this software for academic departments?', 'Yes. Teaching departments, the examination cell, placement, hostel and offices can each have a workspace. IQAC and NAAC records use the same list of departments, so an action or a metric can be given to one of them.'],
  ['Does it integrate with examination and administrative modules?', 'It is part of the same ERP. Approved events go to the academic calendar, department stock uses the inventory module, and open tasks appear in My Actions beside leave, syllabus and document approvals. Invigilation duties are managed in the examination module and do not appear as department tasks.'],
  ['Does AI assign or judge staff work?', 'No. People assign the work and decide when it is done. EduBridge’s AI assistant can list what is waiting for you when you ask. It does not suggest tasks, plan workflows or score staff on task completion.'],
];
