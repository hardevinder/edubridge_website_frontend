// Fictional people and figures for /health-physical-education-software. Nothing here comes from a real school.
export const TODAY = '2027-01-11';
export const sessions = { '2026-27': ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'], '2025-26': ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'] };
export const classes = ['UKG', 'Class 3', 'Class 6', 'Class 8', 'Class 10', 'Class 12'];
// [class, section, students, profiles, check-ups finished in each month of 2026-27, of which waiting to be verified]
// The six sample students are counted in "students" and "profiles" but not in the monthly figures: their own status is added on top.
export const sections = [
  ['UKG', 'A', 28, 28, [0, 0, 0, 6, 8, 4, 0, 3, 2, 1], 1], ['UKG', 'B', 27, 26, [0, 0, 0, 5, 7, 5, 0, 4, 1, 0], 0],
  ['Class 3', 'A', 34, 33, [0, 0, 0, 9, 10, 6, 0, 4, 0, 2], 2], ['Class 3', 'B', 33, 32, [0, 0, 0, 7, 8, 6, 0, 3, 0, 1], 1],
  ['Class 6', 'A', 36, 36, [0, 0, 0, 10, 9, 7, 0, 5, 1, 0], 0], ['Class 6', 'B', 35, 33, [0, 0, 0, 6, 9, 5, 0, 2, 0, 3], 3],
  ['Class 8', 'A', 38, 37, [0, 0, 0, 8, 7, 6, 0, 3, 1, 2], 2], ['Class 8', 'B', 37, 35, [0, 0, 0, 5, 8, 6, 0, 2, 0, 1], 1],
  ['Class 10', 'A', 40, 40, [0, 0, 0, 14, 12, 8, 0, 4, 0, 0], 0], ['Class 10', 'B', 39, 38, [0, 0, 0, 12, 11, 7, 0, 3, 1, 1], 1],
  ['Class 12', 'A', 32, 32, [0, 0, 0, 13, 9, 5, 0, 2, 0, 0], 0], ['Class 12', 'B', 30, 29, [0, 0, 0, 9, 8, 4, 0, 2, 1, 1], 1],
];
// [students, check-ups by month] for the finished session, in the same order
export const lastYear = [
  [27, [0, 0, 0, 7, 9, 6, 0, 4, 1, 0, 0, 0]], [26, [0, 0, 0, 6, 8, 5, 0, 4, 2, 0, 0, 0]], [33, [0, 0, 0, 10, 9, 7, 0, 4, 2, 0, 1, 0]], [34, [0, 0, 0, 9, 11, 6, 0, 3, 2, 1, 1, 0]],
  [35, [0, 0, 0, 11, 10, 8, 0, 3, 2, 1, 0, 0]], [36, [0, 0, 0, 8, 12, 7, 0, 5, 1, 1, 1, 0]], [37, [0, 0, 0, 9, 11, 8, 0, 4, 2, 1, 1, 0]], [38, [0, 0, 0, 8, 10, 9, 0, 4, 3, 1, 1, 1]],
  [39, [0, 0, 0, 15, 12, 7, 0, 4, 1, 0, 0, 0]], [38, [0, 0, 0, 12, 13, 6, 0, 4, 2, 1, 0, 0]], [31, [0, 0, 0, 12, 10, 6, 0, 2, 1, 0, 0, 0]], [31, [0, 0, 0, 10, 11, 5, 0, 3, 1, 0, 1, 0]],
];

const N = 'Normal'; const R = 'Review advised'; const O = 'Not checked';
// stage: pending, recorded, submitted, verified, published. exam: dental, vision, hearing, general.
export const students = [
  { id: 'anaya', name: 'Anaya Mehta', cls: 'UKG', sec: 'A', house: 'Yellow', roll: 4, adm: 'S-2614', blood: 'O+', stage: 'published', date: '2026-08-18', checked: '2026-08-19', exam: [N, N, N, N], note: 'Comfortable throughout the check-up. No follow-up needed.', follow: null, history: [['2026-08-18', 'General health screening'], ['2025-09-02', 'General health screening']], look: { skin: '#e9b48d', hair: 'pigtails', color: '#2f1d18', shirt: '#ffd45c', bg: '#cfeaf5', age: 0 } },
  { id: 'kabir', name: 'Kabir Anand', cls: 'Class 3', sec: 'B', house: 'Blue', roll: 11, adm: 'S-2387', blood: 'B+', stage: 'pending', date: null, checked: null, exam: [O, O, O, O], note: '', follow: null, history: [['2025-08-21', 'General health screening']], look: { skin: '#b97b52', hair: 'short', color: '#1c1310', shirt: '#ffffff', tie: '#1f5fa8', bg: '#e4e1f5', age: 1 } },
  { id: 'meher', name: 'Meher Kaur', cls: 'Class 6', sec: 'A', house: 'Green', roll: 17, adm: 'S-2140', blood: 'A+', stage: 'verified', date: '2026-12-08', checked: '2026-12-09', exam: [N, R, N, N], note: 'Reading the board from the back row was tiring. Please visit an eye specialist.', follow: ['2027-01-22', 'Ask the family for the eye specialist’s note'], history: [['2026-12-08', 'Vision and dental screening'], ['2026-07-14', 'General health screening'], ['2025-08-26', 'General health screening']], look: { skin: '#e0ab82', hair: 'plait', color: '#221613', shirt: '#ffffff', tie: '#7a1f2b', bg: '#dcefd9', age: 2 } },
  { id: 'arjun', name: 'Arjun Pillai', cls: 'Class 8', sec: 'A', house: 'Red', roll: 2, adm: 'S-1925', blood: 'AB+', stage: 'submitted', date: '2027-01-08', checked: null, exam: [R, N, N, N], note: 'One tooth needs attention. A dental visit is suggested.', follow: ['2027-01-29', 'Dental visit suggested to the family'], history: [['2027-01-08', 'General health screening'], ['2025-07-30', 'General health screening']], look: { skin: '#c98d62', hair: 'side', color: '#1d1412', shirt: '#ffffff', tie: '#0f5c57', glasses: true, bg: '#d8e8f2', age: 2 } },
  { id: 'zoya', name: 'Zoya Khan', cls: 'Class 10', sec: 'B', house: 'Blue', roll: 36, adm: 'S-1702', blood: 'O-', stage: 'pending', date: null, checked: null, exam: [O, O, O, O], note: '', follow: null, history: [['2025-09-11', 'General health screening'], ['2024-08-20', 'General health screening']], look: { skin: '#dca57c', hair: 'curly', color: '#4a2a1c', shirt: '#ffffff', tie: '#7b2d4b', blazer: '#3a2440', bg: '#f3dfe0', age: 3 } },
  { id: 'harjot', name: 'Harjot Singh', cls: 'Class 12', sec: 'A', house: 'Red', roll: 14, adm: 'S-1488', blood: 'B+', stage: 'published', date: '2026-07-22', checked: '2026-07-23', exam: [N, N, N, N], note: 'No concern noted at this check-up.', follow: null, history: [['2026-07-22', 'General health screening'], ['2025-07-24', 'General health screening']], look: { skin: '#cf9468', hair: 'turban', color: '#1e1512', wrap: '#1f3f77', shirt: '#ffffff', tie: '#7a1f2b', blazer: '#1c2740', bg: '#efe6d8', age: 3 } },
];
export const examParts = ['Dental', 'Vision', 'Hearing', 'General'];
export const examOptions = [N, R, O];
export const camps = [['2027-01-14', 'General screening', ['Class 3']], ['2027-01-19', 'Dental check-up', ['UKG', 'Class 3']], ['2027-01-21', 'Vision screening', ['Class 8', 'Class 10']], ['2027-01-27', 'General screening', ['Class 6', 'Class 8']], ['2027-02-03', 'Remaining students', ['UKG', 'Class 3', 'Class 6', 'Class 8', 'Class 10', 'Class 12']]];

export const houses = { Red: '#b3261e', Blue: '#1d5fae', Green: '#1f7a3d', Yellow: '#8a6100' };
export const levels = { class: 'Within the class', house: 'Inter-house', school: 'Inter-school' };
export const sports = { athletics: ['Athletics', '#a63f28'], football: ['Football', '#1f7a3d'], basketball: ['Basketball', '#b4500f'], volleyball: ['Volleyball', '#1d5fae'], badminton: ['Badminton', '#6b3fa0'], yoga: ['Yoga', '#0f766e'], indoor: ['Indoor games', '#8c2f5f'], pe: ['PE period', '#475569'], recreation: ['Recreation', '#8a6100'] };
export const pool = ['Aarav', 'Diya', 'Ishaan', 'Fatima', 'Rohan', 'Simran', 'Joseph', 'Tara', 'Vivaan', 'Nisha', 'Imran', 'Pooja', 'Gurnoor', 'Rahul', 'Leela', 'Samuel', 'Kavya', 'Dev', 'Ayesha', 'Manav', 'Ritu', 'Omar', 'Sneha', 'Yash', 'Navya', 'Kunal', 'Sara', 'Jatin', 'Mira', 'Farhan', 'Asha', 'Neel'];
// [date, title, sport, level, class, section, venue, marks, note]. marks: p took part, e excused, n not present; empty means planned.
export const activities = [
  ['2026-08-13', 'Relay practice', 'athletics', 'class', 'Class 8', 'A', 'Main track', 'pppppepp', 'Baton changes in pairs.'],
  ['2026-08-27', 'Playground circuit', 'recreation', 'class', 'UKG', 'A', 'Junior playground', 'pppppppp', 'Tunnels, hoops and balance beams.'],
  ['2026-09-09', 'Passing and receiving', 'football', 'class', 'Class 6', 'A', 'Football ground', 'ppppnppp', 'Small groups, every student on the ball.'],
  ['2026-09-24', 'Badminton doubles', 'badminton', 'class', 'Class 10', 'B', 'Indoor hall', 'ppppppep', 'Partners changed after every game.'],
  ['2026-09-29', 'Inter-house volleyball', 'volleyball', 'house', 'Class 12', 'A', 'Volleyball court', 'pppppppn', 'Blue House won after three close sets.'],
  ['2026-10-21', 'Animal walks', 'pe', 'class', 'UKG', 'B', 'Activity room', 'pppppppp', 'Bear, crab and frog, with music.'],
  ['2026-11-05', 'Catch and throw', 'pe', 'class', 'Class 3', 'A', 'Junior ground', 'pppepppp', 'Soft balls, growing distances.'],
  ['2026-11-19', 'Chess and carrom morning', 'indoor', 'class', 'Class 6', 'B', 'Activity room', 'pppppppp', 'Beginners were paired with regular players.'],
  ['2026-12-03', 'Zonal athletics meet', 'athletics', 'school', 'Class 10', 'A', 'City stadium', 'ppppppnp', 'Second place in the 4 x 100 m relay.'],
  ['2026-11-25', 'Yoga and breathing', 'yoga', 'class', 'Class 8', 'B', 'Assembly hall', 'ppeppppp', 'Chairs were available for anyone who wanted one.'],
  ['2027-01-06', 'Skipping games', 'recreation', 'class', 'Class 3', 'B', 'Junior ground', 'pppppppp', 'Long rope in teams of four.'],
  ['2027-01-08', 'Basketball drills', 'basketball', 'class', 'Class 10', 'B', 'Basketball court', 'pppppnep', 'Dribble, pass and lay-up stations.'],
  ['2027-01-12', 'Physical Education Period', 'pe', 'class', 'Class 6', 'A', 'Main ground', '', 'Warm-up games and ball control.'],
  ['2027-01-14', 'Yoga Session', 'yoga', 'class', 'Class 12', 'B', 'Assembly hall', '', 'Mats are set out before the first period.'],
  ['2027-01-16', 'Inter-House Football', 'football', 'house', 'Class 8', 'A', 'Football ground', '', 'Rolling substitutions, so everyone plays.'],
  ['2027-01-20', 'Indoor Games Competition', 'indoor', 'house', 'Class 6', 'B', 'Activity room', '', 'Chess, carrom and table tennis.'],
  ['2027-01-22', 'Basketball Tournament', 'basketball', 'school', 'Class 10', 'B', 'Basketball court', '', 'Four schools, league matches.'],
  ['2027-01-23', 'Athletics Day', 'athletics', 'class', 'Class 10', 'A', 'Main track', '', 'Runs, jumps and throws at stations.'],
  ['2027-01-29', 'Inter-School Sports Meet', 'volleyball', 'school', 'Class 12', 'A', 'City stadium', '', 'Bus leaves at 7:30 am.'],
  ['2027-02-05', 'Annual Sports Meet', 'athletics', 'house', 'Class 8', 'B', 'Main ground', '', 'March past, relays and fun races.'],
];

export const stages = [
  { id: 'pre', name: 'Pre-primary', who: 'Nursery to UKG', line: 'Move, copy, laugh, try again', img: 'field', alt: 'A wide green sports field beside a red running track under a blue sky', items: ['Movement-based activities', 'Playful games', 'Coordination activities', 'Group activities where every child has a part'], record: ['Playground circuit', 'UKG A', 'Took part, with a one-line observation'] },
  { id: 'primary', name: 'Primary', who: 'Classes 1 to 5', line: 'Learn the basics through games', img: 'football', alt: 'A white football resting on dark green grass', items: ['Running, jumping, throwing and catching', 'Recreational games', 'First sports, in small groups', 'Taking turns and playing as a team'], record: ['Catch and throw', 'Class 3 A', 'Took part or excused, by name'] },
  { id: 'middle', name: 'Middle school', who: 'Classes 6 to 8', line: 'Pick up a sport, find a team', img: 'shuttle', alt: 'A badminton shuttlecock lying on the strings of a racket', items: ['Skills for a chosen sport', 'Team activities', 'Regular physical education periods', 'An activity record for the year'], record: ['Inter-House Football', 'Class 8 A', 'Competition level, venue and result'] },
  { id: 'senior', name: 'Secondary and senior secondary', who: 'Classes 9 to 12', line: 'Play, organise and lead', img: 'track', alt: 'Numbered lanes at the start line of a red running track', items: ['Organised sports activities', 'Sports clubs', 'Athletics participation', 'Leading a team, scoring and officiating'], record: ['Zonal athletics meet', 'Class 10 A', 'Position, award and certificate reference'] },
];

export const wheel = [
  ['Academic development', 'Marks, lessons and report cards', '/custom-report-card-designer-school'], ['Physical education', 'Activities and class rosters', '#sports'], ['Sports participation', 'Competitions, positions and awards', '#calendar'], ['Creative activities', 'Clubs, art, music and events', '/modules/student-activities-achievements'],
  ['Teamwork', 'House events and shared duties', '/modules/house-system'], ['Student wellbeing', 'Check-ups and follow-ups', '#profile'], ['Social development', 'Teachers’ dated observations', '/modules/anecdotal-records'],
];

// [who, what they open, what stays closed, demo view]
export const access = [
  ['health', 'Health staff', 'School nurse, doctor or medical officer', ['Health profiles, measurements and screenings', 'Verify what a family has sent', 'Health card PDF'], ['Fees, marks and report cards']],
  ['principal', 'Principal or admin', 'School leadership', ['Health records and follow-ups', 'Settings for family updates', 'PE records of every class'], ['Nothing in this module']],
  ['teacher', 'Class teacher', 'Teaches or leads the class', ['Their own class work'], ['The health module', 'Check-ups and observations']],
  ['pe', 'PE teacher', 'Assigned to Class 8 A', ['Activities and rosters of Class 8 A', 'Participation of those students'], ['Other classes', 'All health records']],
  ['parent', 'Parent', 'Linked to Arjun Pillai', ['Arjun’s health record in the app', 'Send a health update to the school'], ['Every other student', 'School dashboards']],
];

export const connections = [
  ['/student-information-system-school', 'Student Management', 'Name, photo, class and admission number come from the student record'],
  ['/parent-app-for-schools', 'Parent Mobile App', 'Families read their own child’s health record and send updates'],
  ['/student-360-view', 'Student 360° View', 'Sports results sit in the student report. Health needs an extra permission'],
  ['/roles/principal', 'Principal Dashboard', 'Shows how many health follow-ups are open'],
  ['/modules/action-inbox', 'My Actions', 'Health follow-ups reach health staff and the principal'],
];
export const beside = [
  ['/school-task-management-software', 'Department Management', 'Tasks, events and an annual report for the PE department'],
  ['/modules/academic-calendar', 'School Events and Calendar', 'Whole-school dates, such as sports day'],
  ['/modules/house-system', 'House Management', 'House competitions, scoring and points'],
  ['/custom-report-card-designer-school', 'Report Card Software', 'Health details for a report card are entered separately'],
];

export const faqs = [
  ['What is school health management software?', 'It keeps each student’s health profile, check-ups, screenings and follow-ups in one restricted record instead of a paper register. EduBridge adds physical education to the same platform: activities, class rosters, participation and competitions.'],
  ['Can schools maintain digital student health records?', 'Yes. Each student has a health profile with blood group, allergies, emergency instructions and contact, along with dated measurements and dental, vision, hearing and general screenings.'],
  ['Can the school nurse manage health check-ups?', 'Yes. A nurse, doctor or other health staff login can record measurements and screenings, add notes, mark that a follow-up is advised and see how many students are still pending for the period.'],
  ['Can health records be verified before publication?', 'Information sent by a family stays marked as family reported until authorised staff verify it. A check-up entered by health staff is saved as verified in their name, and the family can see it in the app straight away. A separate approval step before the family sees it is shown in our demo but is not in the current version.'],
  ['Can schools generate digital student health cards?', 'Yes. Authorised staff can download a health card PDF with the school logo, student photo, emergency profile, measurements, screenings and the examiner’s name.'],
  ['Can parents view health cards on mobile?', 'Parents can open their child’s health record in the parent app under My Health & Growth, including recent screenings and any follow-up advised. The PDF card is downloaded by the school, which can share it with the family.'],
  ['Can PE teachers create sports activities?', 'Yes. PE teachers create activities for the classes assigned to them, with a date, category, title and description. They can also create competitions with the sport, level and venue.'],
  ['Can teachers manage student sports rosters?', 'Yes. The roster opens with the students of the chosen class and section. The teacher marks each one as participated, not participated or excused and can add an observation.'],
  ['Can schools track physical education participation?', 'Yes. The register counts activities and participation entries, and principals can open a class report and export it to a spreadsheet file.'],
  ['Who can access student health records?', 'Health staff, doctors, nurses, medical officers, principals and administrators can open the health module. Parents and students see only their own record. Class teachers and PE teachers do not have access to the health module.'],
  ['Is the system integrated with the School ERP?', 'Yes. It uses the same student records and logins. Follow-ups appear in My Actions and on the principal’s dashboard, and sports results appear in the Student 360° report.'],
  ['Does the module support automatic sports timing?', 'No. It does not time races or score fitness tests automatically, and it does not diagnose or predict health conditions. A teacher can type in a result measured by hand.'],
];
