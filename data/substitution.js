/* /teacher-substitution-management-software. Checked against the ERP code on 25 Dec 2026.
   Real: coordinator records a teacher as unavailable (full day or chosen periods, eleven reasons); periods to cover come from
   the timetable; suggestions from written rules (same scoring as components/cover/engine.js), excluded teachers with reasons;
   "Suggest all" fills a draft; saving re-checks for clashes and limits; push alerts to both teachers on assign, change, cancel;
   acknowledgement on the web; change history; daily PDF; students see the substitute in the timetable; limits per branch;
   covers count in teacher performance, and as extra lectures in college faculty workload. Phone app: teacher list, coordinator assignment.
   Not built: approved leave or attendance marking a teacher unavailable, AI allocation, Excel, monthly/class/department reports,
   principal assigning (view only), HOD screen, room changes, alerts to students or parents. */
export const path = '/teacher-substitution-management-software';
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const TODAY = 2;
const hair = { m: ['short'], s: ['side'], g: ['side', { glasses: true }], t: ['turban', { beard: true }], l: ['long'], f: ['bob', { glasses: true }], b: ['bob'], p: ['plait'], c: ['curly'], h: ['scarf'] };
const skins = ['#e0ad84', '#c98d63', '#b57a50', '#d69f74', '#a56c44']; const shirts = ['#7a2f45', '#f2efe8', '#2f5d8a', '#40635a', '#c9a23a', '#5a4c8c']; const bgs = ['#f3dfe8', '#e3ecf4', '#f4ead2', '#e1eedd', '#e6e3f3'];
export const face = (k, n) => ({ skin: skins[n % 5], hair: hair[k][0], color: '#1d1512', wrap: ['#8c2f39', '#24476b', '#3f6b4f'][n % 3], shirt: shirts[n % 6], bg: bgs[n % 5], age: 4, ...hair[k][1] });
/* name, portrait, subject index, classes taught, covers in the previous 28 days */
const people = (l) => l.map(([name, k, sub, classes, recent], id) => ({ id, name, sub, classes, recent, look: face(k, id) }));
export const sets = {
  school: { name: 'Greenfield Public School', group: 'Class', classes: ['6 A', '6 B', '7 A', '7 B', '8 A', '8 B'], subs: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science', 'Computer', 'Physical Education'],
    times: ['8:30', '9:10', '9:50', '10:50', '11:30', '12:10', '12:50'], main: 0,
    teachers: people([['Mrs. Simran Kaur', 'l', 0, [0, 2, 4], 1], ['Mr. Aman Sharma', 's', 0, [1, 3], 3], ['Mrs. Neha Verma', 'f', 0, [5], 2], ['Mr. Rajiv Kumar', 'g', 1, [0, 1, 2], 4], ['Ms. Priya Nair', 'c', 1, [3, 4, 5], 0], ['Mrs. Kavita Joshi', 'b', 2, [0, 1, 2], 2], ['Mr. Daniel Masih', 'm', 2, [3, 4, 5], 1], ['Mr. Harjit Singh', 't', 3, [0, 1, 2], 5], ['Mrs. Sunita Rani', 'p', 3, [3, 4, 5], 0], ['Ms. Meera Iyer', 'l', 4, [0, 1, 2], 1], ['Mr. Vikas Gupta', 's', 4, [3, 4, 5], 3], ['Mr. Arjun Bedi', 'm', 5, [0, 1, 2, 3, 4, 5], 2], ['Ms. Gurleen Gill', 'b', 6, [0, 1, 2, 3, 4, 5], 1]]),
    grid: ['015010 320143 532461 124324 413200 046031 201652', '100132 210124 451016 261502 342203 123410 034341', '001214 012521 234002 123243 601421 342315 410130', '201140 123402 215324 562013 400651 034260 342132', '120245 432021 123106 240230 301423 056014 614302'] },
  college: { name: 'Riverside College', group: 'Course', classes: ['BCA, sem 3', 'BCA, sem 5', 'B.Com, sem 3', 'B.Com, sem 5'], subs: ['Data Structures', 'Database Lab', 'Accounting', 'Business Law', 'Statistics', 'Communication'],
    times: ['9:00', '10:00', '11:00', '12:00', '1:30', '2:30'], main: 6,
    teachers: people([['Dr. Rohan Mehta', 'g', 0, [0], 1], ['Dr. Simran Dhaliwal', 'l', 0, [1], 0], ['Ms. Ritika Bansal', 'b', 1, [0, 1], 3], ['Dr. Neelam Sood', 'f', 2, [2], 2], ['Mr. Karan Gill', 't', 2, [3], 1], ['Mr. Arjun Khosla', 's', 3, [2, 3], 2], ['Ms. Farah Qureshi', 'h', 4, [0, 1], 1], ['Dr. Anil Nair', 'm', 4, [2, 3], 4], ['Ms. Pooja Arora', 'p', 5, [0, 1, 2, 3], 0]]),
    grid: ['0032 1023 0145 5134 4522 1453', '1024 0442 0425 5142 4053 1534', '0022 4143 0125 4532 1454 5043', '0122 1032 4125 5432 0054 1543', '4024 0422 0453 5124 1045 4532'] },
};
export const reasons = ['Absent', 'On leave', 'Official duty', 'Exam duty', 'Meeting', 'Training or workshop', 'School event duty', 'Competition or trip', 'Administrative work', 'Personal permission', 'Other'];
/* title, who (school id), periods or 'all', reason, text */
export const scenarios = [
  ['A phone call at 7:40', 0, 'all', 'Absent', 'A teacher cannot come in. Every lesson of the day needs someone.'],
  ['Leave approved last week', 5, 'all', 'On leave', 'The date is known, so cover is planned the evening before.'],
  ['Half-day leave', 7, [4, 5, 6], 'Personal permission', 'Only the last three periods are affected. The morning stays as it is.'],
  ['Training until noon', 4, [0, 1, 2, 3], 'Training or workshop', 'Away for the first four periods, back in class after that.'],
  ['Examination duty', 3, [1, 2], 'Exam duty', 'In school, but in the examination hall for two periods.'],
  ['Annual Day rehearsal', 12, [2, 3, 4], 'School event duty', 'The rehearsal takes the middle of the day.'],
  ['Department meeting', 9, [5], 'Meeting', 'One period, one class.'],
  ['Inter-school match', 11, 'all', 'Competition or trip', 'Travelling with the team for the day.'],
  ['Called away at 11:30', 8, [4, 5, 6], 'Other', 'An emergency in the middle of the day. The rest of it is rearranged.'],
];
export const related = [['/school-management-system', 'School management system', 'All school modules on one record'], ['/school-timetable-software', 'School timetable software', 'The timetable that cover is planned from'], ['/college-timetable-software', 'College timetable software', 'Papers, semesters and faculty load'], ['/modules/employee-attendance', 'Teacher attendance', 'Daily staff attendance'], ['/school-hr-payroll-software', 'HR, leave and payroll', 'Leave requests, balances and salary'], ['/teacher-performance-appraisal-software', 'Teacher performance appraisal', 'Covers taken count towards the score'], ['/school-task-management-software', 'School task management', 'Department work and duties'], ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'The teacher app with your name on it'], ['/college-erp', 'College management system', 'Programmes, semesters and faculty'], ['/ai-lesson-plan-generator-school', 'AI lesson plans', 'So the substitute knows what to teach']];
export const faqs = [
  ['What is teacher substitution management software?', 'It helps a school or college arrange cover when a teacher is away. EduBridge reads the timetable to find the lessons that need someone, lists the teachers who are free, suggests who suits best and keeps a record of who covered what.'],
  ['How does teacher substitution work in EduBridge?', 'The coordinator records who is unavailable and for which periods. The timetable shows the affected classes. The coordinator reviews the suggested teachers, saves the cover, and the teachers concerned get an alert.'],
  ['How are available teachers found?', 'A teacher is available when they have no lesson and no other cover in that period, are not marked unavailable, and stay within your limits for periods a day, covers a day, periods in a row and free periods.'],
  ['Is the allocation automatic, or done by AI?', 'Neither. EduBridge suggests, and a person confirms. Suggestions come from written scoring rules, not from AI, and every suggestion shows its reasons. “Suggest all” fills a draft for the whole day, which you check before saving.'],
  ['Does it suggest a teacher of the same subject?', 'Same subject and section ranks highest, then same subject and grade, then same subject. If nobody who teaches the subject is free, other available teachers are still shown, lower in the list.'],
  ['How does it prevent timetable conflicts?', 'Teachers who are already teaching or covering in that period are left out. The check runs again at the moment of saving, so two people cannot give the same teacher two classes.'],
  ['What happens when a teacher is absent without notice?', 'Record the teacher as absent for the day, use “Suggest all”, change anything you disagree with and save. If nobody meets your limits for a period, that period is listed as unresolved with the reason.'],
  ['Can we cover only some periods?', 'Yes. Mark a teacher unavailable for the full day or for chosen periods, with a reason such as half-day permission, exam duty, a meeting, training or a school event.'],
  ['Is it connected to leave management?', 'Leave requests and approvals are part of the same ERP. Approved leave does not yet mark the teacher as unavailable by itself. The coordinator records the absence with the reason “On leave”, and then the timetable takes over.'],
  ['Does teacher attendance start a substitution?', 'Not by itself. Attendance and substitution are separate steps, because a teacher can be present in school and still be away from class. The coordinator decides which periods need cover.'],
  ['How does it share the load fairly?', 'Each suggestion looks at the periods a teacher has today, the load this week and the covers taken in the previous 28 days. More of any of these lowers the rank. Each branch can change the limits and the number of days.'],
  ['Are teachers notified?', 'Yes. The substitute and the regular teacher get an app notification when cover is assigned, changed or cancelled. If the duty moves to somebody else, the first teacher is told as well. Students and parents are not sent an alert.'],
  ['Can a teacher confirm that the cover has been seen?', 'Yes, with the Acknowledge button in the web login. The coordinator then sees the time of the acknowledgement.'],
  ['Does it work on a phone?', 'Teachers see their substitutions in the app. Coordinators can find a free teacher and assign cover from the app too. The full weekly view, limits and history are easier on a computer.'],
  ['Which reports are available?', 'A daily substitution report as a PDF with your logo, a list you can filter by date, and a history of recent changes with the name of the person who made them. Excel files and ready-made monthly or class-wise reports are not included at present.'],
  ['Is the substitution history kept?', 'Yes. Every assignment, change and cancellation is saved with the person and the time. Covers taken also count in the teacher’s performance record.'],
  ['Can colleges use it for faculty substitution?', 'Yes. Colleges use the same screen for lectures and laboratory periods. The extra lectures a faculty member takes appear in the weekly faculty workload.'],
  ['Does it support several branches?', 'Yes. Teachers, substitutions, limits and history follow the branch you are working in, so each campus has its own rules.'],
];
