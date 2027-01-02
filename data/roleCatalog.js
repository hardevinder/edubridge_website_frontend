// Short facts about each role, for the /roles directory, the home page and the links between role pages.
// Names, groups and school/college come from data/roleNav.js. The copy of each page is in data/roles/<group>.js.
import { roleGroups, roleNav } from './roleNav.js';

export const roleCategories = roleGroups;

// slug: [one-line job, summary, sample figures [value, label] x3, other words people search for]
const facts = {
  management: ['Every campus, one view', 'Admissions, collection, attendance and results for the whole institution, without waiting for a monthly file from each office.', [['3', 'Campuses'], ['₹35.4 L', 'Collected'], ['94%', 'Present']], 'chairman director trustee management owner correspondent'],
  principal: ['The day, on one desk', 'Attendance, live classrooms, approvals, teacher performance and results, with an assistant that answers from school records.', [['94.2%', 'Present'], ['6', 'To approve'], ['78%', 'Syllabus']], 'headmaster head of school principal dashboard command center'],
  'vice-principal': ['Discipline, cover and daily order', 'Substitutions, attendance, conduct and staff duties for the person who keeps the school day running.', [['3', 'Teachers away'], ['11/11', 'Periods covered'], ['2', 'Conduct cases']], 'deputy head headmistress vice principal deputy principal'],
  admin: ['Set up once, used by all', 'Users, permissions, sessions, classes and masters. Decide who can view, add, edit or approve in each module.', [['214', 'Users'], ['30', 'Modules on'], ['12', 'Changes logged']], 'super admin administrator it admin erp admin permissions'],
  coordinator: ['Timetable, syllabus and cover', 'Plan periods, approve syllabus breakups, cover absent teachers and see which class is falling behind.', [['11/11', 'Periods covered'], ['4', 'To approve'], ['78%', 'Syllabus']], 'academic head dean academics coordinator timetable incharge'],
  hod: ['Run the department', 'Members, tasks, events, lesson-plan progress, department stock and an annual report built from the year’s work.', [['9', 'Members'], ['5', 'Open tasks'], ['19', 'Achievements']], 'hod head of department subject head department head'],
  teacher: ['Less typing, more teaching', 'Timetable, diary, lesson plans, assignments, tests and marks entry on the phone or the computer.', [['6', 'Periods today'], ['23', 'To check'], ['4/4', 'Plans']], 'teacher staff educator subject teacher tgt pgt'],
  'class-teacher': ['One class, known well', 'Daily attendance, leave requests, readiness checks, remarks and parent meetings for your own class and section.', [['38/40', 'Present'], ['2', 'Leave requests'], ['12', 'Remarks due']], 'class incharge class teacher homeroom teacher section incharge'],
  'college-faculty': ['Lectures, mentoring, research', 'Mark each lecture, follow mentees, guide projects and keep publications ready for verification.', [['16', 'Hours a week'], ['18', 'Mentees'], ['3', 'Papers']], 'professor lecturer assistant professor faculty college teacher'],
  examination: ['From date sheet to report card', 'Schedules, seating, invigilation, answer scripts, marks tracking and results under one exam office.', [['18', 'Halls'], ['78%', 'Marks entered'], ['312', 'Scripts back']], 'controller of examination exam cell exam department coe'],
  'school-counsellor': ['Support, kept confidential', 'Counselling records, support plans and student concerns, seen only by the people who should see them.', [['5', 'Open plans'], ['3', 'Meetings due'], ['100%', 'Access logged']], 'counselor counsellor special educator student wellbeing guidance'],
  'front-office': ['The desk that greets everyone', 'Visitors, gate passes, admission enquiries and follow-ups from one reception screen.', [['4', 'Visitors inside'], ['7', 'Gate passes'], ['5', 'Enquiries']], 'receptionist reception front desk front office visitor gate pass'],
  admission: ['Enquiries to enrolments', 'See every lead, its counsellor and its next step, from first enquiry to registration and admission.', [['126', 'Enquiries'], ['31', 'Follow-ups'], ['18', 'Admitted']], 'admission head admissions team admission officer admission manager crm'],
  'admission-counsellor': ['Who to call, and when', 'A daily call list, the full history of each family and a clear next date on every enquiry.', [['14', 'Calls today'], ['3', 'Overdue'], ['6', 'Visits booked']], 'counsellor telecaller admission executive admission counselor leads'],
  accounts: ['Every rupee, one ledger', 'Counter and online fees, receipts, dues, concessions, expenses and daily reports.', [['₹2.9 L', 'Today'], ['142', 'Receipts'], ['38', 'Overdue']], 'accountant cashier fee counter accounts finance fees clerk'],
  hr: ['People, leave and payroll', 'Employee files, attendance, leave balances and payroll runs from one staff record.', [['186', 'Staff'], ['5', 'On leave'], ['Draft', 'Payroll']], 'human resources hr manager payroll establishment staff'],
  library: ['Every copy accounted for', 'Catalogue, copies, issue, return and overdue books, with a personal library view for members.', [['46', 'Issued today'], ['12', 'Overdue'], ['6,480', 'Titles']], 'librarian library incharge books'],
  transport: ['Routes, buses and live trips', 'Plan routes, assign students, follow buses live and keep vehicle papers and running costs in order.', [['12/14', 'On road'], ['418', 'On board'], ['1', 'Paper expiring']], 'transport incharge fleet manager bus route vehicle'],
  driver: ['One screen, one trip', 'Start the trip, mark each child at the stop and finish. The phone shares the bus location meanwhile.', [['9', 'Stops'], ['38', 'Students'], ['7:12', 'First stop']], 'driver conductor bus attendant helper'],
  inventory: ['Know where the stock is', 'Receive, issue, transfer and take returns across stores, labs and departments.', [['412', 'Items'], ['7', 'Low stock'], ['9', 'Returns due']], 'store incharge storekeeper lab incharge lab assistant stock purchase'],
  security: ['Who came in, who went out', 'Look up a gate pass, record the exit and the return, and see which visitors are still inside.', [['3', 'Out now'], ['4', 'Visitors inside'], ['7', 'Passes today']], 'security guard gate keeper watchman gate pass'],
  'health-staff': ['A health record that follows the child', 'Growth, screenings and follow-ups, verified by health staff and shared with the family.', [['312', 'Screened'], ['4', 'Follow-ups'], ['3', 'To verify']], 'nurse doctor medical officer infirmary health sick room'],
  'iqac-coordinator': ['Quality work, all year', 'Meetings, audits, action taken and department evidence for the Internal Quality Assurance Cell.', [['2', 'Meetings held'], ['6', 'Initiatives'], ['3', 'Reviews due']], 'iqac coordinator quality cell aqar internal quality assurance'],
  'naac-coordinator': ['Evidence before the deadline', 'Criteria, metrics, owners and verified files for your accreditation cycle.', [['64', 'Metrics'], ['184', 'Files verified'], ['2', 'Overdue']], 'naac coordinator accreditation ssr aqar criteria'],
  'placement-officer': ['From drive to joining day', 'Recruiters, drives, applications, rounds, offers and internships for the placement cell.', [['6', 'Open drives'], ['214', 'Applications'], ['47', 'Selected']], 'tpo training and placement officer campus recruitment internship'],
  'alumni-coordinator': ['Stay in touch after the degree', 'A directory that starts from student records, with events, mentoring and shared opportunities.', [['1,240', 'Profiles'], ['86', 'Going'], ['2', 'Posts to approve']], 'alumni officer alumni relations convocation reunion'],
  'hostel-warden': ['Who is in tonight', 'Beds, roll call, outings, visitors and complaints for each hostel.', [['153', 'Residents'], ['3', 'Outings'], ['14', 'Beds free']], 'warden hostel superintendent hostel manager rector'],
  student: ['My day, my work, my results', 'Timetable, diary, assignments, tests, results and library books in the institution’s own app.', [['6', 'Periods'], ['3', 'Work due'], ['96%', 'Attendance']], 'student learner student app student portal'],
  parent: ['Know without calling', 'Attendance, homework, fees, bus and school notices for each child, in one app.', [['Present', 'Today'], ['Live', 'Bus'], ['₹18,000', 'Fees due']], 'parent guardian father mother parent app'],
  'student-parent': ['One app for the family', 'How one student record serves the learner and the parents, and what each of them sees and does.', [['1', 'App'], ['2', 'Children'], ['4', 'Updates today']], 'student parent app family login siblings'],
};

// How the page speaks of these people in headings, when it is not simply the name in the plural.
const plural = {
  management: 'directors and chairmen', hod: 'heads of department', 'college-faculty': 'college faculty', 'front-office': 'front office teams', accounts: 'accountants', library: 'librarians',
  security: 'gate teams', 'health-staff': 'school nurses and doctors', 'iqac-coordinator': 'IQAC coordinators', 'naac-coordinator': 'NAAC coordinators', hr: 'HR managers', 'student-parent': 'schools and families',
};

export const roles = roleNav.map(([slug, title, category, where]) => {
  const [eyebrow, summary, stats, words] = facts[slug];
  return { slug, title, category, where, eyebrow, summary, stats, words, people: plural[slug] || `${title.toLowerCase()}s` };
});

export const roleMap = Object.fromEntries(roles.map((role) => [role.slug, role]));
