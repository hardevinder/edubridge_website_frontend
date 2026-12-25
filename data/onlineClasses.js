/* /online-class-management-software. Checked against the ERP code on 25 Dec 2026 (zoom*.js, onlineClass*.js).
   Real: each teacher connects their own Zoom account; schedule, edit, cancel from the ERP (class, section, subject, title, agenda, date, time,
   10 minutes or more, time zone); waiting room, mute on entry, recording off/local/cloud are passed to Zoom; Start opens Zoom as host, Join opens the
   student link; students see their own class and section, parents their linked children, coordinators and administrators with permission see all;
   app alert to students and parents on schedule, change, cancel; a linked test can be published when the class ends;
   attendance from Zoom join and leave events: present from 75%, partial from 25%, late after 10 minutes (settings), manual match and override.
   Needs setup: a Zoom app and event link for the institution. Not built: repeating classes, reading or changing the timetable, clash check, calendar view,
   recordings inside the ERP, chat or poll reports, copying online attendance into the daily or lecture register, principal login (refused by the API),
   teacher or parent meetings without a class. No Zoom partnership is claimed and no Zoom plan is included. */
import { face } from './substitution';

export const path = '/online-class-management-software';
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const dates = [7, 8, 9, 10, 11, 12];
export const NOW = { d: 2, m: 680 }; // Wednesday 9 December 2026, 11:20
export const kinds = { Lesson: '#14653f', Revision: '#8a4b00', Remedial: '#7a2f8f', 'Extra class': '#1f5f8b', 'Guest lecture': '#a32a4b', Seminar: '#7a2f8f', Tutorial: '#1f5f8b' };
const T = (l) => l.map(([name, k, subject, look]) => ({ name, subject, look: face(k, look) }));
/* items: day, start minute, length, group, teacher, title, kind */
export const sets = {
  school: { name: 'Greenfield Public School', group: 'Class', part: 'Section', groups: [['Class 8', 'A'], ['Class 9', 'B'], ['Class 10', 'A'], ['Class 12', 'Science']],
    teachers: T([['Ms. Priya Nair', 'c', 'Science', 4], ['Mrs. Simran Kaur', 'l', 'Mathematics', 0], ['Mr. Daniel Masih', 'm', 'English', 6], ['Mr. Vikas Gupta', 's', 'Physics', 10]]),
    items: [[0, 960, 40, 0, 0, 'Cell structure', 'Lesson'], [0, 1080, 45, 2, 1, 'Quadratic equations', 'Revision'], [1, 1020, 40, 1, 2, 'Letter writing', 'Lesson'], [2, 540, 40, 2, 1, 'Trigonometry doubts', 'Remedial'], [2, 670, 40, 0, 0, 'Photosynthesis', 'Lesson'], [2, 1020, 45, 3, 3, 'Current electricity', 'Extra class'], [2, 1110, 40, 1, 2, 'Reading a poem', 'Lesson'], [3, 1020, 40, 2, 0, 'Acids and bases', 'Revision'], [4, 990, 60, 3, 3, 'A day at a space centre', 'Guest lecture'], [5, 600, 60, 2, 1, 'Sample paper, part A', 'Revision']] },
  college: { name: 'Riverside College', group: 'Course and semester', part: 'Section', groups: [['BCA, semester 3', 'A'], ['B.Com, semester 3', 'A'], ['MBA, semester 1', 'B'], ['B.Sc Nursing, semester 3', 'A']],
    teachers: T([['Dr. Rohan Mehta', 'g', 'Data Structures', 0], ['Dr. Neelam Sood', 'f', 'Corporate Accounting', 3], ['Mr. Karan Gill', 't', 'Marketing Management', 7], ['Dr. Anil Nair', 'm', 'Pharmacology', 9]]),
    items: [[0, 600, 50, 0, 0, 'Linked lists', 'Lesson'], [0, 960, 60, 2, 2, 'Reading a market survey', 'Seminar'], [1, 660, 50, 3, 3, 'Drug interactions', 'Lesson'], [2, 540, 50, 1, 1, 'Issue of shares', 'Lesson'], [2, 670, 50, 0, 0, 'Binary search trees', 'Lesson'], [2, 900, 60, 2, 2, 'Case discussion, group 2', 'Tutorial'], [2, 1050, 60, 3, 3, 'A pharmacist’s working day', 'Guest lecture'], [3, 660, 50, 1, 1, 'Partnership accounts', 'Tutorial'], [4, 960, 60, 0, 0, 'Interview questions', 'Extra class'], [5, 600, 90, 2, 2, 'Industry seminar', 'Seminar']] },
};
export const learners = [['Aarav Mehta', 's', 1], ['Mehak Gill', 'p', 2], ['Kabir Khan', 'm', 3], ['Ananya Rao', 'b', 4], ['Gurbaaz Singh', 't', 5], ['Zoya Ali', 'h', 1], ['Ishaan Paul', 'g', 7], ['Tara Bose', 'l', 8]].map(([name, k, n]) => ({ name, look: { ...face(k, n), beard: false, age: 3 } }));
/* Join and leave times in minutes from the start of a 40-minute class. */
export const sessions = [[[0, 40]], [[2, 40]], [[14, 40]], [[0, 18], [24, 40]], [[1, 12]], [], [[0, 27]], [[12, 24]]];
export const stray = { name: 'Galaxy M14', seg: [[3, 40]], who: 5 };
export const flow = [
  ['Academic timetable', 'You', 'The timetable says which class, subject and period needs teaching online.', 'The teacher picks the slot. Scheduling an online class does not read or change the timetable.'],
  ['Schedule online class', 'EduBridge', 'The teacher chooses from the classes and subjects already assigned to them.', 'Title, agenda, date, start time, length and time zone.'],
  ['Create Zoom meeting', 'EduBridge and Zoom', 'EduBridge asks Zoom for the meeting. Nobody copies a link.', 'It is made in the teacher’s own Zoom account, with the waiting room on and microphones muted unless you change that.'],
  ['Student access', 'EduBridge', 'The class appears for that section, and students and parents get an app alert.', 'Other classes do not see it.'],
  ['Live teaching', 'Zoom', 'Start opens Zoom for the teacher. Join opens it for the student.', 'Video, screen sharing, chat and recording are Zoom features.'],
  ['Academic follow-up', 'EduBridge', 'Attendance is worked out from the time spent in class, and a linked test can open.', 'Attendance and the after-class test need the Zoom event link to be set up.'],
];
/* title, text, day, start, minutes, kind, sky */
export const uses = [
  ['Regular online teaching', 'A fixed subject taught online each week. Classes are scheduled one at a time, so the teacher adds each week’s date.', 3, 960, 40, 'Lesson', 'day'],
  ['Hybrid education', 'Some students in the room, some at home. The teacher joins from the classroom and shares the board.', 3, 600, 50, 'Lesson', 'day'],
  ['Revision sessions', 'An evening hour before a test, for one section.', 4, 1080, 45, 'Revision', 'dusk'],
  ['Remedial teaching', 'A short class for a section that needs a topic again.', 3, 1020, 30, 'Remedial', 'day'],
  ['Examination preparation', 'Solve a sample paper together, with a test that opens when the class ends.', 5, 660, 60, 'Revision', 'day'],
  ['Guest lectures', 'The teacher hosts, and invites the speaker from Zoom.', 4, 900, 60, 'Guest lecture', 'day'],
  ['Weekend academic sessions', 'Two unhurried hours on a Saturday.', 5, 780, 120, 'Extra class', 'day'],
  ['When the campus is closed', 'Fog, heat or heavy rain. The day’s classes move online and families get an alert.', 3, 540, 40, 'Lesson', 'fog'],
  ['Faculty development sessions', 'Not tied to a student class, so schedule these in Zoom itself. EduBridge schedules classes for students.', null, 0, 0, '', 'dusk'],
  ['Remote expert sessions', 'A specialist in another city for one topic, with the class teacher present.', 4, 1020, 45, 'Guest lecture', 'dusk'],
];
export const related = [['/lms', 'Learning management system', 'Material, assignments, tests and diary'], ['/school-management-system', 'School management system', 'All school modules on one record'], ['/college-erp', 'College management system', 'Programmes, semesters and papers'], ['/school-timetable-software', 'School timetable software', 'Periods, teachers and workload'], ['/college-timetable-software', 'College timetable software', 'Lectures and laboratories'], ['/college-lecture-attendance-software', 'College lecture attendance', 'The register for classroom lectures'], ['/ai-lesson-plan-generator-school', 'AI lesson plan generator', 'A first draft for the online class'], ['/ai-syllabus-breakup-school', 'AI syllabus breakup', 'Which topic comes next'], ['/ai-assessment-evaluation-school', 'AI assessment', 'Tests and evaluation after class'], ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Join from your own app'], ['/parent-app-for-schools', 'Parent app', 'What families see at home']];
export const faqs = [
  ['What is online class management software?', 'It is where a school or college plans its online classes: who teaches, which class attends, at what time and with which link. EduBridge does this inside the ERP and uses Zoom for the live class itself.'],
  ['How does EduBridge integrate with Zoom?', 'Each teacher connects a Zoom account once. After that, scheduling a class in EduBridge creates the meeting in that account, and changing or cancelling the class changes the Zoom meeting too.'],
  ['Do we need Zoom accounts?', 'Yes. Every teacher who hosts classes needs a Zoom account and connects it to their own EduBridge login. Students join through the class link.'],
  ['Is a Zoom subscription included with EduBridge?', 'No. Zoom accounts and plans are bought from Zoom. Your Zoom plan decides the meeting length, the number of participants and whether cloud recording is available. Check the current limits with Zoom before you choose.'],
  ['Is EduBridge a Zoom partner?', 'EduBridge connects to Zoom through its interface for developers. We do not claim a partnership or an endorsement. Zoom is a trademark of its owner.'],
  ['How does a teacher schedule an online class?', 'Choose the class, section and subject from the teacher’s own list, then add a title, date, start time and length. The teacher can also set the waiting room, mute on entry and recording, and attach a test.'],
  ['Can we schedule classes that repeat every week?', 'Not in one step. Each class is scheduled for one date at present.'],
  ['How do students join?', 'They open Online Classes on the web or in the app and press Join. Students see only the classes of their own class and section. An alert is sent when a class is scheduled, changed or cancelled.'],
  ['Does it work for both schools and colleges?', 'Yes. Schools schedule by class and section. Colleges schedule by course, semester and section, for lectures, tutorials and seminars.'],
  ['Is it connected to the timetable?', 'They use the same classes, sections, subjects and teachers. The timetable does not create online classes by itself, and an online class does not change the timetable. The teacher schedules it.'],
  ['Does it work on mobile phones?', 'Yes. Students can see and join online classes from the EduBridge app, and Zoom opens for the class. Teachers find their online classes in the app menu and on the web.'],
  ['Can we run hybrid classes?', 'Yes. The teacher starts the online class from the classroom and shares the screen or camera, while other students join from home. You need a laptop or tablet, a microphone and a steady connection in the room.'],
  ['How is it linked to the LMS?', 'The online class belongs to the same class and subject as study material, assignments, lesson plans and tests. A test can be attached to an online class and published when that class ends.'],
  ['Does it take attendance automatically?', 'With Zoom events set up, EduBridge records when each participant joins and leaves. By default 75% of the class time is present, 25% is partial and joining after 10 minutes is late. The teacher can match an unknown name and correct any status.'],
  ['Does online attendance go into the daily register?', 'No. It is kept with the online class. The daily attendance register and the college lecture register are separate.'],
  ['Are recordings available?', 'You can ask Zoom to record on the computer or in the cloud, if the plan allows it. The recording stays with Zoom or on that computer. EduBridge does not store or play it.'],
  ['How is student privacy looked after?', 'Classes are shown only to the section they belong to, and to linked parents. Zoom sign-in tokens and host links are stored in encrypted form, and the waiting room is on by default. The live class itself follows Zoom’s terms and settings.'],
  ['Can a group with several branches use it?', 'Yes. Classes belong to an institution, and teachers schedule for the sections assigned to them. Coordinators and administrators with permission can see and manage the classes of the institution.'],
];
