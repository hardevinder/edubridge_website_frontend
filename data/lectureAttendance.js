// /college-lecture-attendance-software. Checked against the ERP code on 25 December 2026:
//  - College mode only. A register opens from a published timetable slot; the roster comes from the section, and for electives only from
//    approved subject registrations. Statuses: present, absent, late, leave, on duty. Late and on duty count as attended; leave does not.
//  - Mark all present or absent, remarks and lecture topic. Saving again corrects the register. Only the assigned teacher, a coordinator,
//    the principal or an administrator can save it.
//  - Approved student leave and on-duty requests change absences to leave or on duty, also in registers already saved.
//  - Students see overall and subject figures, the requirement and how many lectures in a row would close a shortage (web portal).
//  - Leadership dashboard: lectures marked, average attendance and absences, with date, programme, department and campus filters.
//  - Mentoring shows an alert below 75%. Placement drives can have their own minimum attendance.
// NOT in the ERP, so never claim it: a requirement per course, a shortage list for a department, a link that blocks an exam form or hall
// ticket, theory and practical totals, trend charts, PDF or Excel registers for lectures, room allocation, lecture registers in the apps,
// automatic shortage alerts to parents, AI predictions, automatic NAAC or IQAC figures.
// All people, colleges and figures below are fictional.
export const path = '/college-lecture-attendance-software';
export const college = 'Riverside College';
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const periods = ['9:00', '10:00', '11:00', '12:00', '1:30', '2:30'];
export const months = ['August', 'September', 'October', 'November', 'December'];
export const TODAY = '2026-12-09';
export const week = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'];
export const kinds = { Theory: '#0b5563', Practical: '#a3470f', Tutorial: '#5b3fa0', Clinical: '#a11d5b' };

/* Subject: name, teacher, kind. Grid: five days, six periods, index of the subject or null. */
export const groups = [
  { id: 'bca3', dept: 'Computer Science', course: 'BCA', sem: 'Semester 3', batch: 'Section A', type: 'Degree', subs: [['Data Structures', 'Dr. Rohan Mehta', 'Theory'], ['Database Systems', 'Ms. Ritika Bansal', 'Theory'], ['Operating Systems', 'Dr. Simran Dhaliwal', 'Theory'], ['Database Lab', 'Ms. Ritika Bansal', 'Practical'], ['Data Structures Lab', 'Dr. Rohan Mehta', 'Practical'], ['Mathematics Tutorial', 'Mr. Karan Gill', 'Tutorial']], grid: [[0, 1, 2, null, 3, 3], [2, 0, 5, 1, null, null], [1, 2, 0, null, 4, 4], [0, 1, 2, 5, null, null], [2, 0, 1, null, 3, 3]] },
  { id: 'bca5', dept: 'Computer Science', course: 'BCA', sem: 'Semester 5', batch: 'Section A', type: 'Degree', subs: [['Web Development', 'Mr. Karan Gill', 'Theory'], ['Computer Networks', 'Dr. Simran Dhaliwal', 'Theory'], ['Software Engineering', 'Ms. Pooja Arora', 'Theory'], ['Web Lab', 'Mr. Karan Gill', 'Practical'], ['Project Seminar', 'Ms. Pooja Arora', 'Tutorial']], grid: [[1, 2, 0, 3, 3, null], [0, 1, 2, null, 4, null], [2, 0, 1, 3, 3, null], [1, 2, null, 0, null, null], [0, 1, 2, 4, null, null]] },
  { id: 'bcom3', dept: 'Commerce', course: 'B.Com', sem: 'Semester 3', batch: 'Section A', type: 'Degree', subs: [['Corporate Accounting', 'Dr. Neelam Sood', 'Theory'], ['Business Law', 'Mr. Arjun Khosla', 'Theory'], ['Business Statistics', 'Ms. Farah Qureshi', 'Theory'], ['Computer Applications Lab', 'Ms. Pooja Arora', 'Practical'], ['Statistics Tutorial', 'Ms. Farah Qureshi', 'Tutorial']], grid: [[0, 1, 2, null, 4, null], [2, 0, 1, 3, 3, null], [1, 2, 0, null, null, null], [0, 1, 2, null, 4, null], [2, 0, 1, 3, 3, null]] },
  { id: 'nur2', dept: 'Nursing', course: 'B.Sc Nursing', sem: 'Semester 3', batch: 'Section A', type: 'Nursing', subs: [['Adult Health Nursing', 'Ms. Lijo Thomas', 'Theory'], ['Pharmacology', 'Dr. Anil Nair', 'Theory'], ['Pathology', 'Dr. Meera Iyer', 'Theory'], ['Nursing Lab', 'Ms. Lijo Thomas', 'Practical'], ['Clinical Posting', 'Ms. Harleen Rani', 'Clinical']], grid: [[0, 1, 2, null, 4, 4], [1, 0, 2, null, 3, 3], [2, 0, 1, null, 4, 4], [0, 2, 1, null, 3, 3], [1, 0, 2, null, 4, 4]] },
  { id: 'mech5', dept: 'Mechanical Engineering', course: 'B.Tech', sem: 'Semester 5', batch: 'Section B', type: 'Engineering', subs: [['Thermodynamics', 'Dr. Vikram Sethi', 'Theory'], ['Machine Design', 'Mr. Imran Sheikh', 'Theory'], ['Fluid Mechanics', 'Dr. Kavya Rao', 'Theory'], ['Workshop', 'Mr. Imran Sheikh', 'Practical'], ['Fluid Mechanics Lab', 'Dr. Kavya Rao', 'Practical'], ['Design Tutorial', 'Mr. Imran Sheikh', 'Tutorial']], grid: [[0, 1, 2, null, 3, 3], [2, 0, 5, 1, null, null], [1, 2, 0, null, 4, 4], [0, 1, 2, null, null, null], [2, 0, 1, 5, 3, 3]] },
];
const N = { bca3: 'Aanya Malhotra f|Armaan Virk t|Bhavya Joshi l|Danish Khan m|Eshita Sen b|Gagan Preet m|Harini Rao p|Kabir Chawla s|Mannat Sidhu l|Nikhil Das g', bca5: 'Ayesha Mirza h|Dhruv Kapila m|Gurnoor Brar l|Ishan Tandon s|Jasleen Kang p|Mohit Rawat m|Navya Pillai c|Prabhjot Singh t|Sneha Kulkarni b|Yash Vardhan g', bcom3: 'Akash Negi m|Damini Puri l|Farhan Ali s|Geetika Sharma p|Harshdeep Gill t|Khushi Agarwal b|Lakshay Arora g|Muskan Bedi f|Rehan Siddiqui m|Tanvi Desai c', nur2: 'Anjali Kurian p|Blessy Mathew l|Charan Kaur f|Divya Menon b|Jobin George m|Kiran Bala c|Nazia Parveen h|Ramandeep Kaur l|Sara Philip p|Sukhman Sandhu b', mech5: 'Abhinav Rathi s|Balraj Singh t|Chirag Goel m|Devika Nambiar l|Fardeen Ansari g|Inderpal Singh t|Lavanya Reddy p|Om Prakash m|Raghav Suri s|Zoya Hussain h' };
const hair = { m: ['short'], s: ['side'], g: ['side', { glasses: true }], t: ['turban', { beard: true }], l: ['long'], f: ['bob', { glasses: true }], b: ['bob'], p: ['plait'], c: ['curly'], h: ['scarf'] };
const skins = ['#e0ad84', '#c98d63', '#b57a50', '#d69f74', '#a56c44']; const shirts = ['#2f5d8a', '#f2efe8', '#7a2f45', '#40635a', '#c9a23a', '#5a4c8c']; const bgs = ['#dcecef', '#f4e6d8', '#e6e3f3', '#e1eedd', '#f5dfe0'];
/* base: chance of attending. drift: change over the term. weak: a subject that is missed more. */
const habit = [[0.95, 0, 9], [0.86, -0.06, 1], [0.91, 0.03, 9], [0.8, 0.1, 0], [0.97, 0, 9], [0.88, -0.02, 2], [0.93, 0, 9], [0.84, 0, 1], [0.92, 0, 9], [0.73, -0.07, 2]];
export const students = groups.flatMap((g, gi) => N[g.id].split('|').map((x, i) => { const k = x.slice(-1); const [h, extra] = hair[k]; const [b, d, w] = habit[(i + gi * 3) % 10]; const n = gi * 10 + i; return { id: `${g.id}-${i}`, g: g.id, i, roll: `${g.course.replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase()}${g.sem.slice(-1)}${String(i + 1).padStart(2, '0')}`, name: x.slice(0, -2), base: b, drift: d, weak: w, look: { skin: skins[(n * 3) % 5], hair: h, color: '#1c130f', shirt: shirts[(n * 5) % 6], bg: bgs[n % 5], wrap: ['#8a2d3b', '#1f5a7a', '#c2701c', '#2d6a4f'][n % 4], age: 4, ...extra } }; }));
/* Leave and on-duty requests. `ok: false` waits for a decision in the demonstration. */
export const requests = [
  { id: 'OD-0412', s: 'mech5-2', kind: 'O', what: 'On duty', why: 'Inter-college robotics competition', from: '2026-11-30', to: '2026-12-04', ok: false },
  { id: 'LV-0398', s: 'nur2-3', kind: 'L', what: 'Medical leave', why: 'Fever, doctor’s note attached', from: '2026-12-02', to: '2026-12-04', ok: false },
  { id: 'OD-0377', s: 'bca3-7', kind: 'O', what: 'On duty', why: 'NSS camp', from: '2026-11-16', to: '2026-11-18', ok: true },
  { id: 'LV-0361', s: 'bcom3-3', kind: 'L', what: 'Family leave', why: 'Family function', from: '2026-11-09', to: '2026-11-10', ok: true },
];
export const places = [
  ['Engineering colleges', 'mech5', 'Lectures, laboratories, workshops and tutorials each have their own slot, so a workshop missed is never hidden inside a theory average.'],
  ['Nursing colleges', 'nur2', 'Clinical posting is timetabled and marked like any other period. The ward itself, the shift and the hours of a case log are not recorded.'],
  ['Pharmacy colleges', 'nur2', 'Pharmaceutics practicals sit beside theory papers. Up to five teachers can share a period when a class is split between papers.'],
  ['Polytechnic institutes', 'mech5', 'Workshop and drawing periods run in consecutive slots, and each slot has its own register.'],
  ['Medical and allied health', 'nur2', 'Lectures, demonstrations and postings are separate papers in the timetable, each with its own percentage.'],
  ['Management colleges', 'bcom3', 'Seminars, case discussions and electives. An elective register lists only students whose registration is approved.'],
  ['Degree colleges', 'bca3', 'Large theory sections, laboratory batches and tutorials, by semester and section.'],
];
export const steps = ['Academic timetable', 'Faculty lecture', 'Attendance marking', 'Subject-wise calculation', 'Department monitoring', 'Shortage identification', 'Academic intervention', 'Management reports'];
export const related = [['/college-erp', 'College management system', 'Programmes, semesters and papers'], ['/college-timetable-software', 'College timetable software', 'Where each register begins'], ['/college-examination-management-software', 'College examination management', 'Seating, marks and results'], ['/student-information-system-school', 'Student information system', 'The roster behind the register'], ['/lms', 'Learning management system', 'Material for a missed lecture'], ['/student-360-view', 'Student 360° view', 'Attendance beside results'], ['/iqac-management-software', 'IQAC management', 'Reviews, actions and minutes'], ['/naac-record-keeping-software', 'NAAC record keeping', 'Evidence, criterion by criterion'], ['/school-hr-payroll-software', 'Faculty and HR management', 'Faculty records and leave'], ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Your college’s own app'], ['/ai-assessment-evaluation-school', 'AI assessment', 'Tests with teacher review'], ['/college-placement-management-software', 'Placement management', 'Drives with their own attendance minimum'], ['/group-of-colleges-management-software', 'Group of colleges', 'Several campuses, one login']];
export const faqs = [
  ['What is lecture-wise attendance in a college ERP?', 'It is a separate register for every lecture instead of one mark for the day. Each entry holds the date, period, subject, teacher and status, so a student who attends the morning and leaves after lunch is recorded correctly.'],
  ['How is subject-wise attendance calculated?', 'EduBridge divides lectures attended by lectures recorded, for each subject and overall. Present, late and on duty count as attended. Absent and leave do not.'],
  ['Can theory and practical attendance be tracked separately?', 'Yes, when the theory and practical are separate papers in your timetable, which is usual. Each paper then has its own register and percentage. The ERP does not add up one combined total for all practicals.'],
  ['Can we see attendance semester by semester?', 'Registers belong to a programme, semester and section, and can be viewed between any two dates. Choose the first and last day of a semester to see that semester’s figures.'],
  ['Can we set our own minimum attendance requirement?', 'Yes. The percentage is set for your institution when EduBridge is set up; it starts at 75%. One figure applies across the institution at present, so tell us if your courses follow different rules.'],
  ['Does the software decide who may sit an examination?', 'No. It shows each student’s attendance and shortage. It does not block an examination form or a hall ticket. Eligibility is decided by your institution under its own and its university’s rules.'],
  ['Can faculty take attendance on a mobile phone?', 'Yes, in the phone’s web browser, after signing in to the ERP. The lecture register is not yet a screen inside the Android and iPhone apps.'],
  ['How does attendance connect with the college timetable?', 'A teacher opens the day and sees their lectures from the timetable, marked or pending. The subject, section, period and student list are already filled in.'],
  ['Can a wrong attendance entry be corrected?', 'Yes. The assigned teacher, a coordinator or the principal opens the same register, changes the status, adds a remark and saves again. The record keeps who saved it last.'],
  ['What happens when a student is on college duty or approved leave?', 'The student sends a request on the web for full days or chosen periods. When it is approved, absences in those lectures change to on duty or leave, including in registers saved earlier.'],
  ['What can an HOD see?', 'An HOD sees lectures marked, average attendance and absences for the subjects of their own department, for any dates. Coordinators and principals can also open a day and see which lectures are still pending.'],
  ['Is there an attendance shortage report?', 'Each student sees every shortage by subject, and mentors see an alert for a student below 75%. A single shortage list for a whole department, as shown on this page, is a demonstration and is not in the current version.'],
  ['Can students check their own attendance?', 'Yes. The student web portal shows the overall figure, every subject, the history of lectures with topics, and how many lectures in a row would close a shortage.'],
  ['Can attendance reports be exported to PDF or Excel?', 'Lecture attendance is viewed on screen today. Ready-made PDF and Excel registers for lectures are not in the current version. The report previews here are demonstrations of the format.'],
  ['Does it work for colleges with several campuses?', 'Yes. Teachers mark attendance for the campus they have selected, and leadership can filter figures by campus.'],
  ['Can attendance records support IQAC and NAAC work?', 'Yes, as supporting evidence. Your team can cite the records in a department review or attach a document to a criterion. Figures do not flow into the IQAC or NAAC modules automatically.'],
  ['Is this suitable for nursing colleges?', 'Yes. Theory, nursing laboratory and clinical posting periods are placed in the timetable and marked separately. Ward-level duty rosters and clinical case logs are not part of this module.'],
  ['Does the software use AI to predict absences?', 'No. The shortage and the lectures needed are plain arithmetic that anyone can check. The patterns on this page are a demonstration, and any follow-up is a decision for your faculty.'],
];
