// Content for /exam-invigilation-management-software.
//
// Feature status was checked on 2026-12-23 against the EduBridge ERP code (exam seating,
// answer-script and notification modules, and the teacher app). Keep it in step with the code:
//   live    = working in the ERP and apps today
//   setup   = built in the ERP engine, switched on and configured with the institution
//   planned = not built yet; shown on the page as a concept and never as a current feature
export const statusLabels = {
  live: { label: 'Available now', text: 'Working in EduBridge today.' },
  setup: { label: 'Enabled at setup', text: 'Built into the ERP engine. We switch it on and configure it with you.' },
  planned: { label: 'Planned', text: 'On our roadmap. Shown here as a concept, with no release date promised.' },
};

export const definition = [
  'Exam invigilation management software plans who supervises each examination hall, tells those teachers about the duty, and records what happened in the hall. It replaces the duty chart on the staffroom board, the phone calls on exam morning and the paper registers for attendance and answer scripts.',
  'In EduBridge ERP, invigilation is part of the examination module. The exam schedule, rooms, seating plan, invigilator duties, hall attendance and answer-script handover all use the same student and staff records, so a duty is always tied to a real hall, a real shift and a real list of students.',
];

export const assignmentFactors = [
  ['Examination date and time slot', 'live', 'Every duty belongs to a scheduled shift with a start and end time.'],
  ['Other examination duties', 'live', 'A teacher with an overlapping duty is refused, and so is a second hall in the same shift.'],
  ['Halls with no invigilator', 'live', 'A plan with an uncovered hall is stopped at publishing until you assign someone or override it.'],
  ['Teacher’s own subject', 'setup', 'Teachers of the paper being held are left out, and used only as a last resort that is reported to you.'],
  ['Classes the teacher knows', 'setup', 'Teachers who teach a class sitting in that hall are preferred.'],
  ['Previous invigilation duties', 'setup', 'Teachers with fewer earlier duties are chosen first, so work is shared.'],
  ['Approved leave and teaching timetable', 'planned', 'Leave out teachers on leave and warn when a duty hits a teaching period.'],
  ['Department limits, consecutive duties and students per invigilator', 'planned', 'Extra policy rules set by each institution.'],
];

export const seatingFeatures = [
  ['Hall and capacity setup', 'live', 'Rooms with building, floor, rows and columns, or benches with several students each.'],
  ['Overcapacity check', 'live', 'Allocation stops if the selected students do not fit, and tells you by how many.'],
  ['Class and roll-number seating', 'live', 'Seat all students of a class, a roll-number range, or a hand-picked list.'],
  ['Mixed-class and subject-wise seating', 'live', 'Mix classes that sit different papers in the same shift.'],
  ['Printable seating charts', 'live', 'Room-wise lists and a visual hall layout as PDF, with invigilator names.'],
  ['Seat on the student’s phone', 'live', 'Students see hall and seat in the app when the plan is published.'],
  ['Neighbour and room rules', 'setup', 'Keep the same class apart side by side, front to back or diagonally, and limit classes per room.'],
  ['Accessibility accommodations', 'planned', 'Marking ground-floor, scribe or extra-time needs on a seat. Today, place these students by choosing the room and list yourself.'],
];

export const dutyFeatures = [
  ['My Invigilation Duties: exam, date, time, hall and role', 'live'],
  ['Accept the duty, or decline with a reason', 'live'],
  ['Seat-wise student list for the assigned hall', 'live'],
  ['Mark present, absent or late, with remarks', 'live'],
  ['Script counts and handover for the hall', 'live'],
  ['Reporting time, instructions and co-invigilator on the card', 'planned'],
  ['Duty check-in and check-out', 'planned'],
  ['Request a replacement or swap', 'planned'],
];

export const notificationTypes = [
  ['New duty assigned', 'live', 'Teacher', 'Sent when the duty is saved. It opens the duty in the app.'],
  ['Duty reassigned or hall changed', 'live', 'Teacher', 'Saving the new assignment alerts the teachers on it.'],
  ['Hall and seat published', 'live', 'Student', 'Subject, hall, seat number and date when the plan is published.'],
  ['Attendance marked', 'live', 'Student', 'Present, absent or late, with any remark meant for the student.'],
  ['Evening-before duty reminder', 'planned', 'Teacher', 'Tomorrow’s hall, reporting time and an acknowledge button.'],
  ['Cancellation and special instructions', 'planned', 'Teacher', 'One message to everyone on duty for a shift.'],
];

export const channels = [
  ['Mobile push', 'live'],
  ['Duty list in the app', 'live'],
  ['Email', 'planned'],
  ['WhatsApp', 'planned'],
  ['SMS', 'planned'],
];

export const staffAttendance = [
  ['Accepted, declined or not answered, with time', 'live'],
  ['Decline reason visible to the examination team', 'live'],
  ['Replacement checked for clashes before saving', 'live'],
  ['Every assignment, acceptance and decline in the audit log', 'live'],
  ['Check-in, check-out and late reporting', 'planned'],
  ['QR code at the hall for check-in', 'planned'],
  ['Reserve pool with suggested substitutes', 'planned'],
  ['Teacher-to-teacher duty exchange with approval', 'planned'],
];

export const studentAttendance = [
  ['Present, absent and late, hall by hall', 'live'],
  ['Check by seat, roll number and admission number', 'live'],
  ['A remark for the student and a separate internal remark', 'live'],
  ['Only the assigned invigilator or examination team can mark a hall', 'live'],
  ['Counts update for the examination team as halls submit', 'live'],
  ['Scan a student ID QR code', 'planned'],
];

export const incidentFields = [
  ['Student and seat', 'Class 10 · Roll 07 · Seat B-03'],
  ['Hall and time', 'Room 204 · 10:42 AM'],
  ['What was observed', 'Written notes found under the answer sheet'],
  ['Evidence', '1 photo attached'],
  ['Reported by', 'Ms. Rao, invigilator'],
];

export const roles = [
  { key: 'dept', name: 'Examination Head and department', status: 'live', also: 'Also for: Controller of Examinations, coordinator, principal', sees: 'Rooms, seating plans, duties, hall attendance, script handover, audit log', does: ['Create plans and assign duties', 'Publish or withdraw a plan', 'Correct attendance after submission', 'Receive and reconcile scripts'] },
  { key: 'main', name: 'Room invigilator', status: 'live', also: 'The main invigilator of one hall', sees: 'Only their own duties, and only the students in their hall', does: ['Accept or decline the duty', 'Mark hall attendance', 'Record script counts', 'Hand scripts over'] },
  { key: 'support', name: 'Assistant and reserve invigilator', status: 'setup', also: 'Stored as assistant and reliever duties', sees: 'The hall they are attached to', does: ['Accept or decline the duty', 'Support attendance in a large hall', 'Relieve the main invigilator'] },
  { key: 'receive', name: 'Answer-script receiving officer', status: 'live', also: 'Uses examination department access', sees: 'Every hall’s expected and collected counts', does: ['Receive each hall’s scripts', 'Resolve a count mismatch', 'Create class and subject bundles'] },
  { key: 'super', name: 'Chief and Deputy Superintendent, Flying Squad', status: 'planned', also: 'Separate role profiles are planned', sees: 'Today these staff can use examination department access', does: ['Centre-level overview', 'Surprise visit notes', 'Incident review'] },
];

export const workflow = [
  { icon: 'CalendarDays', title: 'Examination scheduling', text: 'Set the paper, date and shift for each class.', status: 'live' },
  { icon: 'LayoutGrid', title: 'Hall and seating allocation', text: 'Choose halls and seat students within capacity.', status: 'live' },
  { icon: 'UserSearch', title: 'Teacher availability check', text: 'Overlapping duties are ruled out. Leave checks are planned.', status: 'live' },
  { icon: 'Sparkles', title: 'Assisted invigilator assignment', text: 'Get a suggested teacher for each hall, or choose by hand.', status: 'setup' },
  { icon: 'ShieldCheck', title: 'Examination Head approval', text: 'Review, change and publish. Nothing goes out before that.', status: 'live' },
  { icon: 'BellRing', title: 'Duty and seat notifications', text: 'Teachers get their duty, students get their hall and seat.', status: 'live' },
  { icon: 'BadgeCheck', title: 'Duty acknowledgement', text: 'Teachers accept or decline. Check-in at the hall is planned.', status: 'live' },
  { icon: 'ClipboardCheck', title: 'Student attendance', text: 'Mark each seat present, absent or late.', status: 'live' },
  { icon: 'Activity', title: 'Examination monitoring', text: 'Follow each hall’s attendance as it is submitted.', status: 'live' },
  { icon: 'FileStack', title: 'Answer-script collection', text: 'Collected scripts are counted against attendance.', status: 'live' },
  { icon: 'Handshake', title: 'Digital handover', text: 'Handed over and received, each with a name and time.', status: 'live' },
  { icon: 'FileCheck2', title: 'Completion and reporting', text: 'Reconcile counts, print registers and issue bundles.', status: 'live' },
];

export const enterprise = [
  { group: 'Planning', items: [['Several shifts a day, each with its own plan', 'live'], ['Examination sessions and schedules', 'live'], ['Assign all halls in one step', 'live'], ['Separate setup for each campus', 'live'], ['Scheduling rules per department', 'planned']] },
  { group: 'Print and export', items: [['Room-wise seating list PDF', 'live'], ['Visual hall layout PDF', 'live'], ['Script collection and bundle registers, PDF', 'live'], ['Individual duty order letters', 'planned'], ['Duty roster in Excel', 'planned']] },
  { group: 'Control and records', items: [['Role-based access', 'live'], ['Draft, published and closed plans', 'live'], ['Audit log of plans, duties and handover', 'live'], ['Past examination plans', 'live'], ['Duty exchange approvals', 'planned']] },
];

export const institutions = [
  { key: 'schools', label: 'Schools', types: ['CBSE schools', 'ICSE schools', 'State board schools'], need: 'Many classes sit different papers in the same shift, and most invigilators are subject teachers the students know.', fit: ['Mix classes in a hall so neighbours have different papers', 'Keep subject teachers out of their own paper', 'Tell students their hall and seat in the app'], link: ['/school-examination-management-software', 'School examination management'] },
  { key: 'colleges', label: 'Colleges and universities', types: ['Degree colleges', 'Universities', 'Professional institutes'], need: 'Several departments share halls, and a semester examination can run for weeks with two shifts a day.', fit: ['One plan per shift, with faculty from any department', 'Earlier duties counted across the whole examination', 'Script bundles by programme, section and paper'], link: ['/college-examination-management-software', 'College examination management'] },
  { key: 'technical', label: 'Nursing, medical and engineering', types: ['Nursing colleges', 'Medical colleges', 'Engineering colleges'], need: 'Theory halls run alongside practicals, clinical postings and labs, so faculty are often in two places on paper.', fit: ['Overlapping examination duties refused', 'Bench layouts for labs and drawing halls', 'Decline with a reason when a posting comes up'], link: ['/college-erp', 'College ERP'] },
  { key: 'groups', label: 'Multi-campus groups', types: ['School chains', 'Groups of colleges'], need: 'Every campus has its own halls, staff and timings, but the group wants one way of working.', fit: ['Each campus keeps its own rooms, plans and staff', 'The same steps, registers and audit log everywhere', 'Examination roles set campus by campus'], link: ['/group-of-colleges-management-software', 'Group of colleges management'] },
];

export const comparison = [
  ['Making the duty chart', 'Built by hand from a staff list, then rebuilt after every change', 'Assigned hall by hall in one screen, with suggestions where enabled'],
  ['Double booking', 'Noticed when two halls call for the same teacher', 'Refused when the duty is saved'],
  ['Sharing duties fairly', 'Depends on memory and last term’s chart', 'Earlier duties are counted and can guide the next choice'],
  ['Telling teachers', 'Notice board, calls and group messages', 'Push notification, with accept or decline on the phone'],
  ['Hall attendance', 'Paper sheet carried to the exam cell', 'Marked on the phone and visible to the examination team'],
  ['Answer scripts', 'Bundle counted at a desk, signed in a register', 'Counted against attendance, with names and times for handover'],
  ['Finding a record later', 'Search through files', 'Open the plan, its PDFs and its audit log'],
];

export const related = [
  ['/school-examination-management-software', 'Examination Management Software', 'The full cycle from schedules to report cards.'],
  ['/exam-seating-plan-software', 'Exam Seating Plan Software', 'Halls, benches, mixed classes and printed charts.'],
  ['/school-answer-script-management-software', 'Answer Script Management', 'What happens after handover: evaluation, return and rechecking.'],
  ['/school-exam-scheduling-software', 'Exam Scheduling Software', 'Date sheets that every seating plan and duty starts from.'],
  ['/school-attendance-management-software', 'Student Attendance Management', 'Daily attendance alongside examination attendance.'],
  ['/teacher-360-view', 'Teacher 360° View', 'Staff profile, responsibilities and academic work.'],
  ['/school-timetable-software', 'Timetable Management', 'Teaching periods for schools, with substitution.'],
  ['/branded-mobile-apps-for-schools-colleges', 'School Mobile Application', 'The app where teachers and students see duties and seats.'],
  ['/school-management-software', 'School ERP Software', 'Admissions, fees, academics and exams in one system.'],
  ['/college-erp', 'College ERP Software', 'Departments, semesters, faculty and examinations.'],
];

export const faqs = [
  { q: 'What is exam invigilation management software?', a: 'It is software that assigns teachers to examination halls, informs them about the duty, and records hall attendance and answer-script handover. In EduBridge ERP it works with the exam schedule and seating plan, so every duty is linked to a hall, a shift and a list of students.' },
  { q: 'How does rule-based invigilator assignment work?', a: 'EduBridge compares the available teachers with every hall in the shift and suggests one teacher per hall. It rules out overlapping duties, avoids teachers of the paper being held, prefers teachers who know the classes in the hall and then those with fewer earlier duties. It follows written rules, so each suggestion can be explained. The examination team reviews it and can change any name. Suggestions are enabled at setup; assigning by hand is always available.' },
  { q: 'Can the system prevent teachers from invigilating their own subjects?', a: 'Yes, when assisted assignment is enabled. Teachers of a subject being examined in that hall are left out. If there are not enough other teachers, you can ask for a best-possible plan, and it reports where the rule was relaxed.' },
  { q: 'Can it detect overlapping examination duties?', a: 'Yes. When duties are saved, EduBridge checks each teacher’s other examination duties on that date. An overlap is refused with the teacher’s name, and the same teacher cannot be given two halls in one shift. Clashes with teaching periods are not checked yet.' },
  { q: 'Can teachers receive examination duty notifications on mobile?', a: 'Yes. A push notification goes to the teacher’s app when a duty is assigned, and the duty appears under My Invigilation Duties. Evening-before reminders and WhatsApp, SMS or email messages for duties are planned.' },
  { q: 'How are unavailable invigilators replaced?', a: 'A teacher who cannot attend declines the duty in the app and must give a reason. The examination team then picks another teacher, EduBridge checks that person for overlapping duties, and the new invigilator is notified. The change stays in the audit log. Suggested substitutes from a reserve pool are planned.' },
  { q: 'Can the software generate examination duty rosters?', a: 'Yes. Each shift has a hall-by-hall duty plan, and invigilator names are printed on the room-wise seating PDF. Individual duty order letters and an Excel roster are planned.' },
  { q: 'Does it support examination hall seating arrangements?', a: 'Yes. You set up rooms with rows and columns or benches, choose classes or roll-number ranges, and allocate seats within capacity. Classes can be mixed, and the plan prints as a list or a visual hall layout.' },
  { q: 'Can invigilators mark student attendance digitally?', a: 'Yes. The assigned invigilator opens the hall on the phone and marks each student present, absent or late, with a remark if needed. Marking opens once the seating plan is published, and the examination team can see the counts.' },
  { q: 'Can examination incidents and unfair means be recorded?', a: 'Today, an invigilator can add an internal remark against a student, which the student does not see. A separate incident register with evidence, review and case status is planned. Decisions about unfair means will always be made by your examination committee, not by software.' },
  { q: 'Can answer script collection and handover be tracked?', a: 'Yes. For each hall, EduBridge compares collected scripts with the number expected from attendance and records missing scripts, damaged scripts and extra sheets. The invigilator hands over, the examination department receives, and both names and times are kept.' },
  { q: 'Can the Examination Head monitor examination activities in real time?', a: 'For each shift, the Examination Head can see halls, students, and present, absent, late and pending counts as attendance is submitted, along with script collection status. One combined live screen across all shifts and departments is planned.' },
  { q: 'Does it support multiple campuses and examination shifts?', a: 'Yes. Each shift has its own seating plan and duties, and overlaps are checked across plans on the same day. Each campus works with its own rooms, staff and plans.' },
  { q: 'Can administrators distribute duties fairly among teachers?', a: 'Yes. With assisted assignment enabled, EduBridge counts each teacher’s earlier duties and prefers those with fewer. The count is there to share work and is not a rating of the teacher.' },
  { q: 'Is EduBridge ERP suitable for school, college, and university examinations?', a: 'Yes. Schools use it for class-wise and mixed-class halls, and colleges and universities use it for semester papers across departments. Rooms, shifts, roles and rules are set up for each institution.' },
];
