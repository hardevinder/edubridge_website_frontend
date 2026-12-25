// Copy and feature status for /college-examination-management-software.
// Checked on 2026-12-23 against the EduBridge ERP code. Two separate tracks exist in the ERP:
//   1. shared examination tools (date sheet, seating, duties, scripts, faculty marks entry, locks, audit)
//   2. college semester results (components, credits, SGPA/CGPA, backlogs, grade cards), entered by the exam cell or HOD
// Marks do NOT flow from track 1 to track 2. Do not write copy that suggests they do.
// live = working today, setup = built in and configured with the institution.

export const definition = [
  'A college examination management system runs a semester examination from the first date sheet to the final grade card. It holds the papers, credits, halls, duties, answer scripts, marks and results in one place, so the examination cell can see what is finished and what is late.',
  'University examination management software does the same work for more programs and campuses. In EduBridge, programs, semesters, papers, students and faculty come from the college ERP, so the examination cell does not build its own lists.',
];
export const quickFacts = [
  ['Made for', 'Controllers of examinations, exam cells, registrars, principals, HODs and faculty'],
  ['Results', 'Weighted components, credits, grade points, SGPA, CGPA and backlogs'],
  ['Documents', 'Semester grade card and consolidated transcript as PDF'],
  ['On a phone', 'Date sheet and seat for students. Duties, hall attendance and marks entry for faculty'],
  ['AI helps with', 'Question papers, handwritten internal tests and reading marks sheets. A person approves each one'],
];

// [stage, who, what happens, preview lines]
export const lifecycle = [
  ['Session and semester', 'Admin', 'Create the academic year, programs, semesters and sections. Programs can also be imported from a file.', [['Session', '2026-27'], ['Program', 'BCA, Semester 3'], ['Sections', 'A and B']]],
  ['Papers and credits', 'Academic office', 'Offer core, elective and add-on papers with credits and seat limits. Students choose electives and staff approve them.', [['BCA301 Data Structures', 'Core, 4 credits'], ['BCA305 Web Design', 'Elective, 3 credits'], ['Seats left', '6 of 40']]],
  ['Examination scheme', 'Exam cell', 'Set the components of each paper, their weightage and what a student must pass.', [['Internal', '30 marks'], ['End-semester', '70 marks, must pass'], ['Minimum overall', '40%']]],
  ['Date sheet', 'Exam cell', 'Schedule papers by program and semester, then publish the date sheet to students.', [['23 Nov, morning', 'Data Structures'], ['Import or export', 'Excel'], ['Visible to students', 'After publishing']]],
  ['Question paper', 'Faculty', 'Draft with QuestionForge or write it yourself. Faculty edit and finalise the paper.', [['Pattern', '3 sections, 70 marks'], ['Drafted by', 'QuestionForge'], ['Final edit', 'Dr. Iyer']]],
  ['Seating plan', 'Exam cell', 'Choose halls, fill the seats and publish. Each student sees their own seat.', [['Hall A', '60 seats'], ['Programs mixed', 'BCA and B.Sc'], ['Printed list', 'PDF']]],
  ['Invigilation', 'Exam cell and faculty', 'Assign halls. A second duty at the same time is refused. Faculty accept or decline with a reason.', [['Hall A', 'Prof. Das, accepted'], ['Hall B', 'Dr. Roy, waiting'], ['Clash', 'Refused']]],
  ['Hall attendance', 'Invigilator', 'Mark each student present, absent or late from the hall list on a phone.', [['Present', '60'], ['Absent', '2'], ['Late', '0']]],
  ['Answer scripts', 'Invigilator and exam cell', 'Count scripts in the hall, hand them over, and match the count when the cell receives them.', [['Expected', '60'], ['Collected', '60'], ['Count', 'Matched']]],
  ['Evaluation', 'Evaluator', 'Bundles go to evaluators with a due date. They update how many are checked and return the bundle.', [['Bundle B-04', 'Dr. Iyer'], ['Checked', '38 of 60'], ['Due', '1 Dec']]],
  ['Semester marks', 'Exam cell or HOD', 'Enter internal, external and practical marks in one grid. Values above the maximum are refused.', [['Internal', '24 / 30'], ['End-semester', '51 / 70'], ['Saved as', 'Draft']]],
  ['SGPA and CGPA', 'Automatic', 'Publishing the paper turns marks into a grade, credit points, SGPA and CGPA. A failed paper opens a backlog.', [['Grade', 'A, 8 points'], ['Credit points', '4 × 8 = 32'], ['Backlogs', 'None']]],
  ['Grade card', 'Student and exam cell', 'Download the semester grade card or the full transcript as a PDF.', [['Semester grade card', 'PDF'], ['Transcript', 'All semesters'], ['Reference', 'Printed on the PDF']]],
  ['Review', 'Principal and HOD', 'Compare SGPA and CGPA across a semester, and follow up with students who have backlogs.', [['Semester overview', '62 students'], ['With a backlog', '7'], ['Next step', 'Mentor meeting']]],
];

export const setupFeatures = [
  ['Programs, semesters, sections and academic years', 'live'],
  ['Core, elective and add-on papers with credits', 'live'],
  ['Elective groups with choice and credit limits', 'live', 'Students register online. Staff approve or reject.'],
  ['Eight component types', 'live', 'Internal, external, practical, viva, assignment, project, attendance and other.'],
  ['Weightage, minimum marks and must-pass rules', 'live'],
  ['Your own grade scale', 'live', 'Percentage bands, letter grades, grade points and pass or fail.'],
  ['University registration and roll numbers', 'live', 'Also enrollment number, ABC ID and APAAR ID.'],
  ['CBCS or NEP-style credit structures', 'setup', 'Entered as credits, paper types and elective groups. There is no ready-made regulation template.'],
];

export const dateFeatures = [
  ['Program, semester and paper schedules', 'live'],
  ['Date, start time and end time for each shift', 'live'],
  ['Change many dates in one step', 'live'],
  ['Copy a schedule to another program or term', 'live'],
  ['Excel import and export', 'live'],
  ['Publish to students, or take it back', 'live'],
];

export const seatFeatures = [
  ['Halls with rows, columns and benches', 'live'],
  ['Mixed-program seating', 'live'],
  ['Pick a semester, a roll-number range or a hand-made list', 'live'],
  ['Warning when students do not fit', 'live'],
  ['Hall list, seating chart and attendance sheet as PDF', 'live'],
  ['Rules for neighbours and rooms', 'setup', 'Keep the same program apart, or limit it per hall.'],
];
export const dutyFeatures = [
  ['Hall-wise duties for each shift', 'live'],
  ['Overlapping duties are refused', 'live'],
  ['Phone alert when a duty is assigned', 'live'],
  ['Accept, or decline with a reason', 'live'],
  ['Hall attendance from the staff app', 'live'],
  ['Suggestions that skip the paper’s own faculty and share duties fairly', 'setup'],
];
export const scriptFeatures = [
  ['Expected and collected count for every hall', 'live', 'A mismatch is flagged before the scripts are accepted.'],
  ['Bundles with number, evaluator and due date', 'live'],
  ['Evaluator accepts, updates progress and returns', 'live', 'Also in the staff app.'],
  ['Late bundles and pending rechecks', 'live'],
  ['Damaged script count and remarks', 'live'],
  ['Every handover in the audit log', 'live'],
];
export const marksFeatures = [
  ['Marks access by faculty, paper and section', 'live'],
  ['Web and staff app', 'live'],
  ['Excel import and export', 'live'],
  ['AI reading of a scanned or handwritten marks sheet', 'live', 'Unclear readings are flagged. Faculty check the rows before saving.'],
  ['Lock a component for a class', 'live', 'Only examination managers can unlock it.'],
  ['Record of who saved or imported marks, and when', 'live'],
];
export const resultFeatures = [
  ['Internal and external marks in one grid', 'live'],
  ['Draft first, then publish', 'live'],
  ['SGPA, CGPA, credits attempted and credits earned', 'live'],
  ['Backlogs opened from failed and absent papers', 'live'],
  ['Reappear registration, fee status and attempts', 'live', 'By the student or the exam cell. The fee is recorded, not collected here.'],
  ['A cleared paper updates SGPA and CGPA', 'live'],
  ['Semester grade card and transcript PDF', 'live', 'One student at a time.'],
  ['Provisional, migration and transcript requests', 'live', 'Students apply online and follow the status.'],
];
export const insightFeatures = [
  ['Semester overview with SGPA, CGPA and credits', 'live'],
  ['Class and final result summaries for faculty-entered marks', 'live', 'With PDF and Excel for the final summary.'],
  ['Topic-wise gaps and improvement ideas in internal tests', 'live', 'Suggested by AI and reviewed by faculty.'],
  ['CGPA, backlogs and attendance on one student profile', 'live'],
];

export const cbt = ['Timed online tests for a program and semester', 'Objective questions marked automatically', 'Written answers reviewed by faculty', 'Questions drafted with AI and edited by faculty', 'Results shown when faculty publish them'];

// role → [lead, can do, example rows]
export const roles = [
  { id: 'coe', label: 'Controller of Examinations', lead: 'Know what is late before someone calls.', can: ['Set schemes, date sheets and halls', 'Follow scripts and overdue bundles', 'Lock marks and publish semester results', 'Record examination expenses with bills'], rows: [['Bundles overdue', '1'], ['Papers waiting for marks', '2'], ['Results ready to publish', '3']] },
  { id: 'cell', label: 'Examination cell', lead: 'One list for the hall, the store and the evaluator.', can: ['Prepare seating and print hall lists', 'Receive scripts and match counts', 'Issue bundles and accept returns', 'Enter semester marks and grade cards'], rows: [['Hall B scripts', '85 of 85'], ['Bundle B-07', 'Issued'], ['Attendance sheets', '3 to print']] },
  { id: 'hod', label: 'HOD', lead: 'See the semester, not only the average.', can: ['Set components and enter semester marks', 'Approve elective choices', 'Review SGPA and CGPA by semester', 'Follow up on backlogs'], rows: [['BCA Semester 3', '62 results'], ['Open backlogs', '7'], ['Elective requests', '4']] },
  { id: 'faculty', label: 'Faculty', lead: 'Duties, bundles and marks on the phone.', can: ['Accept duties and mark hall attendance', 'Update evaluation progress', 'Enter examination marks for assigned papers', 'Review AI suggestions in internal tests'], rows: [['Tomorrow, 9:30', 'Hall A'], ['Bundle B-04', '38 of 60 checked'], ['Marks due', 'BCA301']] },
  { id: 'principal', label: 'Principal or Registrar', lead: 'Open the paper that needs a decision.', can: ['See exam schedules, seating and scripts', 'Review semester results and transcripts', 'Check reappear records', 'Verify evidence for IQAC and NAAC'], rows: [['Papers finished', '6 of 8'], ['Results published', '3'], ['Evidence to verify', '2']] },
  { id: 'student', label: 'Student', lead: 'No crowd at the notice board.', can: ['See the date sheet, hall and seat', 'See published component marks and grades', 'Download a grade card or transcript', 'Register for a reappear paper'], rows: [['23 Nov, 9:30', 'Hall A, seat B-04'], ['SGPA', '7.65'], ['Reappear', 'None']] },
];

export const controls = [
  ['Access follows the role', 'Faculty reach marks for the papers given to them. Students see only their own published result.'],
  ['Locked means locked', 'After an examination manager locks a component, faculty cannot change those marks.'],
  ['A record of changes', 'Marks saves and imports, seating, duties and script handovers are logged with the person and time.'],
  ['Nothing shows early', 'Date sheets, seats and semester results stay hidden from students until they are published.'],
  ['AI only suggests', 'A person checks every AI-read mark, suggested score and drafted question.'],
];
export const campus = [
  ['Institution', 'One account, one grade scale'],
  ['Campus', 'Staff work in the campus they select'],
  ['Department', 'Faculty and papers'],
  ['Program and semester', 'BCA 3, B.Com 5, B.Sc 3'],
  ['Hall and shift', 'Seats, duties and scripts'],
];

export const notYet = [
  ['Admit cards and hall tickets', 'Students see their hall and seat in the app.'],
  ['Examination forms and automatic eligibility', 'Attendance and fees do not block a student from an exam.'],
  ['Marks passing from faculty entry into semester results', 'The exam cell or HOD enters component marks for SGPA.'],
  ['Locks and change history on semester marks', 'Both exist for faculty marks entry.'],
  ['HOD results limited to one department', 'HODs choose the program and semester they review.'],
  ['Student revaluation requests', 'The exam cell can open an administrative recheck of a script.'],
  ['Grace marks, moderation rules and withheld results', 'Set the final marks before you publish.'],
  ['Date sheet clash check for electives', 'Check common papers before publishing.'],
  ['Bulk grade cards and digital signatures', 'PDFs are made for one student at a time.'],
  ['Course and program outcomes (CO, PO)', 'There is no attainment calculation.'],
  ['QR or barcode scripts and anonymous evaluation', 'Scripts are tracked by hall, bundle and count.'],
  ['Unfair-means and incident register', 'Invigilators can write remarks on a student.'],
  ['Semester results in the mobile app', 'Students open them on the web.'],
];

export const faqs = [
  ['What is a college examination management system?', 'It is software that runs a semester examination in one place: schemes, date sheets, seating, invigilation, answer scripts, marks, SGPA, CGPA and grade cards. The examination cell uses it to see which papers are finished and which are late.'],
  ['How does university examination management software work?', 'Papers and credits are set up first. The exam cell then publishes the date sheet, seats students and assigns invigilators. After the exam, scripts are counted and sent to evaluators. Marks are entered, results are calculated with credits, and grade cards are published.'],
  ['Is EduBridge suitable for colleges and universities?', 'Yes. EduBridge has a college mode with programs, semesters, papers and credits. It suits degree colleges, professional institutions and groups with more than one campus. A university should go through its own regulations with us in a demo, because some rules are not automated.'],
  ['Does EduBridge support semester-wise examinations?', 'Yes. Papers, credits, components, results and grade cards are kept for each program and semester, and CGPA adds up the published semesters.'],
  ['Can colleges configure internal and external assessments?', 'Yes. Each paper can have components such as internal, external, practical, viva, assignment and project. You set maximum marks, weightage, minimum marks and whether the component must be passed. The weightage must add up to 100%.'],
  ['Does EduBridge support credit-based grading?', 'Yes. Every paper carries credits, and your grade scale sets the percentage bands and grade points. Colleges that follow CBCS or an NEP-based structure enter their own credits and paper types. EduBridge does not certify compliance with any regulation.'],
  ['How are SGPA and CGPA calculated?', 'SGPA is the credit points of a semester divided by the credits attempted in that semester. CGPA uses the same sum across all published semesters. Credit points are credits multiplied by the grade point. A failed or absent paper has zero grade points, and its credits still count as attempted. Incomplete papers are left out.'],
  ['Can colleges generate examination date sheets?', 'Yes. Date sheets are made by program, semester and paper. You can import them from Excel, move many dates together, copy a schedule and publish it to students. EduBridge does not yet warn you when two electives of one student fall in the same slot.'],
  ['Can AI assist with examination seating plans?', 'Seating is done with rules, not generative AI. The system fills halls by capacity and mixes programs. Rules that keep neighbours from the same program apart are enabled at setup. AI can read a list of rooms from a document when you add your halls.'],
  ['Can faculty invigilation duties be managed digitally?', 'Yes. The exam cell assigns halls for each shift, and an overlapping duty is refused. Faculty get an alert and accept the duty or decline it with a reason.'],
  ['Can invigilators record examination attendance on mobile?', 'Yes. The staff app shows the students in the assigned hall. The invigilator marks each one present, absent or late and can add a remark.'],
  ['How are examination answer scripts tracked?', 'The invigilator records how many scripts were collected in each hall. The exam cell matches that count, makes bundles and issues them to evaluators with a due date. Each handover, return and recheck is logged. Scripts are tracked by hall and bundle, not by barcode.'],
  ['Can examination authorities monitor evaluation progress?', 'Yes. Evaluators update how many scripts they have checked. The dashboard then shows progress, overdue bundles and pending rechecks. The figure is as current as the evaluator’s last update.'],
  ['Can faculty enter marks from mobile and desktop devices?', 'Yes, for examination marks. Faculty enter marks for the papers they have access to, on the web or in the staff app. Semester component marks that produce SGPA are entered on the web by the exam cell, HOD, coordinator or principal.'],
  ['Can handwritten marks sheets be scanned?', 'Yes, in faculty marks entry. AI reads a photo, scan or PDF of the marks sheet and matches rows to students. Unclear values are flagged, and faculty check everything before saving. Handwriting can be misread, so the check matters.'],
  ['How does marks locking work?', 'An examination manager locks a component for a class. Faculty can then no longer change it unless a manager unlocks it. This lock covers faculty marks entry. Semester result entry has draft and publish, but no lock yet.'],
  ['Can colleges generate semester marksheets?', 'Yes. The semester grade card is a PDF with component marks, credits, grades, credit points, SGPA and result status. A consolidated transcript covers all published semesters. PDFs are downloaded for one student at a time.'],
  ['Does EduBridge support backlog and reappear examinations?', 'Yes. When a failed or absent result is published, a backlog opens for that paper. The student or the exam cell registers a reappear attempt. When the student passes, the paper is cleared and SGPA and CGPA are updated.'],
  ['Can students request revaluation?', 'Not yet. The examination cell can open an administrative recheck of a script and record its progress. There is no form where students apply and pay for revaluation.'],
  ['Can HODs monitor departmental performance?', 'HODs can open the results, backlogs and semester overview of a program and compare SGPA and CGPA. They can also use the department workspace in the College ERP. Results alone should not be used to judge a teacher.'],
  ['Does EduBridge support online examinations and CBT?', 'Yes. Colleges can run timed online tests. Objective questions are marked automatically and faculty review written answers. These suit internal assessment and practice.'],
  ['Can examination records support IQAC documentation?', 'Yes. Staff can attach result summaries and other files to an IQAC activity or a metric. The files are uploaded by a person. Result figures do not fill in by themselves.'],
  ['Can examination reports support NAAC record keeping?', 'Yes, as evidence. The NAAC workspace stores files against each criterion and metric, and a coordinator verifies them. EduBridge is not approved by or connected to NAAC and cannot promise a grade.'],
  ['Does EduBridge integrate examinations with College ERP?', 'Yes. Examinations use the same students, programs, papers and faculty as the College ERP. Semester results also appear in the student profile, graduation check and placement records.'],
  ['How can a college request a live demonstration?', 'Use the demo button on this page, or call +91 94178 73297. Bring one semester scheme and a grade scale. We will set them up and calculate a sample SGPA with you.'],
].map(([q, a]) => ({ q, a }));

export const hub = [
  ['Run the examination', [['/exam-seating-plan-software', 'Examination seating plans'], ['/exam-invigilation-management-software', 'Faculty invigilation'], ['/school-answer-script-management-software', 'Answer script management'], ['/school-exam-marks-entry-software', 'Digital marks entry'], ['/exam-result-analysis-software', 'Exam result analysis'], ['/custom-report-card-designer-school', 'School report cards'], ['/school-examination-management-software', 'School examination management']]],
  ['Teach and assess', [['/questionforge', 'QuestionForge question papers'], ['/ai-assessment-evaluation-school', 'AI answer sheet evaluation'], ['/cbt', 'Computer-based tests'], ['/lms', 'Learning management system'], ['/ai-assessment-evaluation-school', 'Smart assessments'], ['/student-360-view', 'Student 360 view'], ['/teacher-360-view', 'Teacher 360 view']]],
  ['Run the college', [['/college-erp', 'College ERP and LMS'], ['/college-timetable-software', 'College timetable'], ['/college-lecture-attendance-software', 'Lecture attendance'], ['/iqac-management-software', 'IQAC management'], ['/naac-record-keeping-software', 'NAAC record keeping'], ['/roles/hod', 'HOD and department management'], ['/roles/examination', 'Examination department'], ['/college-erp-brochure', 'College ERP brochure']]],
];

export const videoIds = ['ObbbYkWbT5U', 'JGlX1PpvmOI', 'jX8am6fMDHk'];
