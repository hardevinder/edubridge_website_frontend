/* /school-college-report-builder-software. Checked against the ERP code on 25 Dec 2026.
   IMPORTANT: the ERP screen called "Report Builder" (/report-builder) is an unfinished layout editor for one test result: fixed sample marks, no saving, no menu entry. Do not sell it.
   REAL: ready reports with their own filters. Student list export lets staff choose from 32 fields (Excel, PDF). Login activity report also has a column chooser and remembers filters in that browser.
     Exports differ by report, see `library` below. Fee reports: accounts, admin, superadmin. Dashboard cards can be arranged and are saved for each user.
     School AI assistant: principal only, with the school_ai_view permission; read-only questions on attendance, students, fees, admissions, library, exams, transport and more, with links to the source. It does not build reports.
     Teacher performance has an AI insight and a PDF report. Campuses: one campus or All Branches.
   NOT BUILT: free choice of report + columns + grouping, column order, pivot tables, custom formulas, saved report templates, scheduled reports, report sharing, chart type switching, campus side by side, branding settings for reports. */
export const path = '/school-college-report-builder-software';

// status: file = ready report with an export, screen = seen on screen in the ERP, build = not ready made
export const statusText = { file: 'Ready, with export', screen: 'Ready, on screen', build: 'Not ready made' };
export const library = [
  { id: 'students', name: 'Student management', kind: 'both', items: [
    ['Total, class-wise and house-wise strength', 'file', 'By session and class range. Excel and PDF.', 'strength'], ['Student list with your own columns', 'file', 'Choose from 32 fields, with class, section and status filters. Excel and PDF.', 'strength'], ['Section-wise strength', 'file', 'Filter the student list by class and section. Excel and PDF.', 'strength'], ['Active and inactive students, withdrawals', 'file', 'A status filter, with admission and withdrawal dates as columns. Excel and PDF.', 'strength'], ['Gender, category and religion summaries', 'file', 'Table or chart by class. PDF, CSV and print.', 'strength'], ['New admissions and next session projection', 'file', 'Compares two sessions. Excel and PDF.', 'strength']] },
  { id: 'attendance', name: 'Attendance', kind: 'both', items: [
    ['Monthly class attendance register', 'file', 'Class, section, month, or your own dates. Excel and CSV.', 'attendance'], ['Student-wise attendance percentage', 'file', 'This month, earlier months and the total so far. Excel.', 'attendance'], ['Lists of present, absent or on leave', 'file', 'For a date range. Excel.', 'attendance'], ['Staff attendance', 'file', 'Monthly register as CSV, summary as PDF, by department.', 'staff'], ['Class working days', 'file', 'Working and non-working days with reasons. Excel.'], ['Approved leave records', 'screen', 'Requests, decisions and leave balances.', 'staff'], ['Attendance trend chart across months', 'build', 'The register gives the figures. A joined trend chart is a request.', 'attendance']] },
  { id: 'fees', name: 'Accounts and fees', kind: 'both', items: [
    ['Day-wise and monthly collection', 'file', 'Any dates, with a fee heading summary. Excel and PDF.', 'fees'], ['Payment method summary', 'file', 'Cash, UPI and other methods in the daily category report. Excel and PDF.', 'fees'], ['Fee head-wise and class-wise collection', 'file', 'By session, class, section and dates. Excel and PDF.', 'fees'], ['Outstanding fees, student by student', 'file', 'Every fee head and due date. Excel and PDF.', 'fees'], ['Collection against dues', 'file', 'What was due by a date and what came in. Excel.', 'fees'], ['Concessions', 'file', 'Who received which concession. PDF.', 'fees'], ['Transport fee', 'file', 'Received, pending, and students with no payment. Excel and PDF.', 'fees'], ['Age of dues and fees paid early', 'screen', 'Dues past 30, 60 and 90 days, and advance payments.', 'fees']] },
  { id: 'exams', name: 'Examinations', kind: 'both', items: [
    ['Class-wise results', 'file', 'Exams, subjects and components, as marks, percentage or grade. Excel.', 'exams'], ['Final result summary by term', 'file', 'Term I and Term II together. PDF.', 'exams'], ['Class performance', 'file', 'Subject averages, performance bands, top students and students who need support. CSV and print.', 'exams'], ['Student performance', 'file', 'One student across examinations and subjects. Print.', 'exams'], ['Teacher-wise result analysis', 'file', 'Results of the classes a teacher takes. CSV and print.', 'exams']] },
  { id: 'admissions', name: 'Admissions', kind: 'both', items: [
    ['Admission enquiries', 'file', 'By date and status, with follow-up dates. Excel.', 'enquiries'], ['Counsellor work and follow-ups', 'screen', 'Dashboards in the Admission CRM.', 'enquiries'], ['Conversion by source or by course', 'build', 'Tell us the comparison your admission team needs.', 'enquiries']] },
  { id: 'hr', name: 'HR and faculty', kind: 'both', items: [
    ['Employee list and strength', 'file', 'All staff with their departments. Excel.', 'staff'], ['Payroll and payslips', 'file', 'Month-wise payroll, with payslips as PDF.'], ['Teacher performance record', 'file', 'Nine factors and their trend. PDF.'], ['Weekly teaching load', 'screen', 'Faculty below, within or above the target. College ERP.', 'workload']] },
  { id: 'transport', name: 'Transport', kind: 'both', items: [
    ['Route-wise students and buses', 'file', 'Pickup and drop assignments. Excel and PDF.', 'transport'], ['Transport fee summary', 'file', 'By route and student. Excel.', 'transport'], ['Vehicle and running expenses', 'file', 'By vehicle, category and month, with fuel use. CSV.'], ['Vehicle and driver records', 'screen', 'Seats, registration, documents and staff.', 'transport'], ['Seats used on every bus', 'build', 'Seats and riders are both recorded. A joined occupancy report is not.', 'transport']] },
  { id: 'library', name: 'Library', kind: 'both', items: [['Issued, available and overdue books', 'screen', 'Lists with borrower, due date and fine. No file export.', 'library'], ['Borrowing activity by class', 'build', 'The issue records exist. The summary by class does not.', 'library']] },
  { id: 'hostel', name: 'Hostel', kind: 'college', items: [['Rooms, beds and residents', 'screen', 'Who lives where and which beds are free.', 'hostel'], ['Hostel charges', 'screen', 'Due, paid and waived.']] },
  { id: 'higher', name: 'Higher education', kind: 'college', items: [
    ['Lecture attendance by course and semester', 'screen', 'Percentages for each student and subject.', 'attendance'], ['Department annual report', 'file', 'Department work collected for the academic year. Print.', 'activity'], ['IQAC and NAAC records', 'screen', 'Metrics, evidence, reviews and meetings for each cycle.', 'evidence'], ['Placement drives and applications', 'screen', 'Companies, eligibility and selection stages.', 'placement'], ['Research and faculty development', 'screen', 'Publications, projects and faculty activity.']] },
];

export const desk = {
  school: [['strength', 'Active students', {}], ['attendance', 'Attendance', {}], ['fees', 'Fee collected', { by: 'month' }], ['fees', 'Fee outstanding', { m: 'due', by: 'level' }], ['enquiries', 'Admissions', { m: 'admitted' }], ['exams', 'Average marks', {}], ['staff', 'Staff attendance', {}], ['activity', 'Department activities', {}]],
};
desk.college = desk.school;

export const asks = [
  { q: 'Show class-wise attendance for this month.', kind: 'school', id: 'attendance', set: { from: 6, to: 6, by: 'level' }, read: 'attendance', now: 'The assistant answers attendance questions for a class or a date. The table for all classes is a demonstration.' },
  { q: 'Summarize outstanding fees by class.', kind: 'school', id: 'fees', set: { m: 'due', by: 'level' }, read: 'due', now: 'The assistant gives the pending total and one student’s ledger. The split by class is in the fee reports.' },
  { q: 'Compare admission activity across courses.', kind: 'college', id: 'enquiries', set: { m: 'pct-admitted', by: 'level' }, read: 'admissions', now: 'The assistant counts enquiries by status. Comparing courses is a demonstration.' },
  { q: 'Which subjects need academic support?', kind: 'school', id: 'exams', set: { by: 'subject' }, read: 'support', now: 'The class performance report lists subject averages and students who need support. This sentence is a demonstration.' },
];

export const roles = [
  { id: 'principal', name: 'Principal', line: 'Academic work, attendance and teachers, for the whole campus.', can: ['strength', 'attendance', 'exams', 'staff', 'activity', 'library', 'enquiries'], hide: [] },
  { id: 'management', name: 'Director or management', line: 'Totals first. The records stay one step behind them.', can: ['strength', 'attendance', 'fees', 'exams', 'enquiries', 'staff', 'activity'], hide: ['name', 'adm'] },
  { id: 'accounts', name: 'Accounts', line: 'Fees and dues. No marks and no appraisal records.', can: ['strength', 'fees'], hide: ['gender'] },
  { id: 'hod', name: 'Head of department', line: 'One department: its people, activities and results.', can: ['attendance', 'exams', 'activity'], hide: ['adm'] },
  { id: 'admin', name: 'Administrator', line: 'Everything the institution has authorised.', can: ['strength', 'attendance', 'fees', 'exams', 'enquiries', 'staff', 'activity', 'library'], hide: [] },
];

export const feeds = [['Student records', '/student-360-view'], ['Attendance', '/school-attendance-management-software'], ['Fees', '/school-fee-management-software'], ['Examinations', '/exam-result-analysis-software'], ['Admission CRM', '/admission-crm'], ['HR and payroll', '/school-hr-payroll-software'], ['Transport', '/school-college-transport-management-software'], ['Library', '/library'], ['Hostel', '/college-hostel-management-software'], ['Departments', '/school-task-management-software']];

export const changes = [
  ['Where the figures come from', 'Seven Excel files, one from each office', 'The records staff already keep in the ERP'],
  ['Adding up', 'Copied, pasted and totalled again every month', 'Calculated when the report opens'],
  ['The layout', 'Each department has its own', 'The same report looks the same every time'],
  ['A question in the meeting', '“We will check and tell you”', 'Change the filter and read the answer'],
  ['The evidence', 'Someone knows where the register is', 'The records are behind the total'],
];

export const today = [
  ['Ready in the ERP', ['Ready reports for students, attendance, fees, results, staff and transport', 'Session, class, section, date and status filters, as each report allows', 'Your own columns in the student list, from 32 fields', 'Excel, PDF, CSV or print, depending on the report', 'Dashboard cards arranged by each user', 'Principal’s assistant for questions about records']],
  ['Prepared during setup', ['Your name, logo and address on printed documents', 'Which role may open and export what', 'Classes, courses, fee heads and exams that the reports group by', 'A report in your own format, after we study it together']],
  ['Only in this demonstration', ['One screen that builds any report', 'Free grouping, cross tables and switching charts', 'Saved report templates and moving columns', 'Colours, chart choice and page direction for every report', 'Campuses side by side']],
];

export const related = [['/ai-result-analyzer-for-schools', 'AI Result Analyzer', 'Academic analytics from Excel results'], ['/exam-result-analysis-software', 'Exam result analysis', 'Marks by class, subject and teacher'], ['/roles/principal', 'Principal’s dashboard', 'The day at a glance'], ['/roles/management', 'Management workspace', 'What directors and trustees see'], ['/group-of-colleges-management-software', 'Group of colleges', 'Several campuses in one system'], ['/custom-report-card-designer-school', 'Report card designer', 'For parents, not for management'], ['/school-management-system', 'School management system', 'All the modules that keep the records'], ['/college-erp', 'College ERP', 'Courses, semesters and departments'], ['/iqac-management-software', 'IQAC software', 'Quality records through the year'], ['/teacher-performance-appraisal-software', 'Teacher appraisal', 'Nine factors with evidence']];

export const faqs = [
  ['What is school report builder software?', 'It turns the records of a school into reports: who studies there, who came, what was paid, how students performed. In EduBridge the reports read the same records that staff enter every day, so nobody has to collect Excel files first.'],
  ['Can schools generate customized reports?', 'Yes, within each ready report. You choose the session, class, section, dates or status, and in the student list you also choose the columns from 32 fields. One screen where you design any report from nothing is not part of the ERP today. If you need a special format, we study it with you and quote for it.'],
  ['Which institutional records can be included?', 'Students, attendance, fees, examinations, admission enquiries, staff, payroll, transport and library. Colleges also have lecture attendance, faculty workload, hostel, placement, and IQAC and NAAC records. The modules you use decide which reports you see.'],
  ['Can reports be filtered by class and section?', 'Yes. Student lists, attendance registers, fee reports and results all have class and section filters. Colleges use course and semester.'],
  ['Can colleges generate department-wise reports?', 'Yes. Staff attendance and faculty workload can be filtered by department, and each department has an annual report of its activities that can be printed.'],
  ['Can management view fee collection reports?', 'Yes, if their account has that access. Several fee reports open only for accounts and administrators, so the institution decides who else receives the figures.'],
  ['Can reports include charts and analytics?', 'Yes, some of them. The gender and category report has a chart, and class performance shows subject averages and performance bands. Changing any report into any chart, as on this page, is a demonstration.'],
  ['Can reports be downloaded as PDFs?', 'Yes, many can: student lists, strength, fee collection, dues, final results and staff attendance summaries. Some reports offer only Excel, CSV or print. The library on this page says which.'],
  ['Does EduBridge support Excel exports?', 'Yes. Student lists, class attendance registers, fee reports, class results, enquiries and employee lists can be downloaded for Excel.'],
  ['Can reports be generated across campuses?', 'Authorised people can open one campus or all campuses together, and the reports follow that choice. A table with campuses side by side is not ready made.'],
  ['Can AI assist with report analysis?', 'To a degree. The principal can ask the assistant about attendance, students, fees, admissions and other records, and it links to the screen the answer came from. Teacher performance also has an AI insight. The AI does not design reports or take decisions.'],
  ['How are report access permissions managed?', 'By role and campus. The server checks both when a report is opened. An accountant sees fees, a principal sees academic work, and export can be a separate permission, as it is for the student list.'],
];
