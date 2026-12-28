// Content for the IQAC and NAAC demos and pages.
// Source of truth: pits-backend controllers/collegeNaacIqacController.js, routes/collegeNaacIqacRoutes.js and
// pits-frontend src/pages/CollegeNaacIqac.jsx (read 2026-12-23). All records below are fictional.
//
// In the ERP: accreditation cycles, editable criteria and metrics, owners and target dates, evidence files or links with
// coordinator verification, ERP counts for 11 metrics, IQAC activities, a readiness dashboard.
// Added in the newer ERP code (ses-backend collegeNaacWorkspaceController.js and iqacOfficeController.js, read 2026-12-28) and
// shown in the product video: IQAC member register, meeting minutes, evidence search, workbook and evidence bundle exports,
// SSR and AQAR preparation drafts as PDF.
// Not in the ERP: reports in NAAC's official format, or submission to NAAC.
// AI drafting is optional and off by default (COLLEGE_AI_ENABLED). Do not advertise it, and do not say the workspace has no AI.
// Say that reports and drafts are compiled by the ERP and are not AI-generated.

export const statusLabel = {
  pending: 'Pending', in_progress: 'In progress', evidence_uploaded: 'Evidence uploaded', under_verification: 'Under verification',
  needs_revision: 'Needs revision', verified: 'Verified', submitted: 'Submitted', rejected: 'Returned',
  planned: 'Planned', ongoing: 'Ongoing', completed: 'Completed',
};

// Criterion names are the ERP's editable starter set.
export const demoMetrics = [
  { id: 'a', area: 'Teaching-Learning and Evaluation', title: 'Student strength', owner: 'Registrar', source: 'ERP count', value: '', count: '2,846', detail: 'Active students on the selected campus', status: 'pending', evidence: [] },
  { id: 'b', area: 'Research, Innovations and Extension', title: 'Published research papers, books and chapters', owner: 'Research coordinator', source: 'ERP count', value: '37', count: '41', detail: 'Verified, published records in the research workspace', status: 'in_progress', evidence: [] },
  { id: 'c', area: 'Research, Innovations and Extension', title: 'Extension activities with NSS', owner: 'Commerce department', source: 'Manual', value: '9 activities', status: 'evidence_uploaded', evidence: [{ t: 'Blood donation camp report.pdf', k: 'Document', s: 'submitted' }, { t: 'Camp photographs.zip', k: 'Photo / Image', s: 'verified' }] },
  { id: 'd', area: 'Student Support and Progression', title: 'Placement outcomes', owner: 'Placement officer', source: 'ERP count', value: '128', count: '131', detail: 'Applications selected, offered or joined', status: 'evidence_uploaded', evidence: [{ t: 'Offer summary 2026.xlsx', k: 'Data Sheet', s: 'submitted' }] },
  { id: 'e', area: 'Governance, Leadership and Management', title: 'Faculty development programmes attended', owner: 'IQAC coordinator', source: 'Manual', value: '14', status: 'verified', evidence: [{ t: 'FDP certificates.pdf', k: 'Certificate', s: 'verified' }] },
  { id: 'f', area: 'Infrastructure and Learning Resources', title: 'Library usage', owner: 'Librarian', source: 'Manual', value: '', status: 'pending', overdue: true, evidence: [] },
];

export const demoActivities = [
  { t: 'IQAC meeting, second quarter', k: 'Meeting', d: '12 Dec', o: 'Dr. Mehta', s: 'completed', a: 'Minutes linked. Three action points assigned.' },
  { t: 'Academic audit, Science departments', k: 'Academic audit', d: '18 Dec', o: 'Dr. Kaur', s: 'ongoing', a: 'Follow-up review due on 10 January.' },
  { t: 'Student feedback review, odd semester', k: 'Feedback review', d: '6 Jan', o: 'Ms. Arora', s: 'planned', a: 'Action taken will be recorded after the review.' },
  { t: 'Peer learning circles', k: 'Best practice', d: '20 Jan', o: 'Mr. Bansal', s: 'planned', a: 'Pilot in two departments.' },
];

export const demoEvidence = [
  ['Blood donation camp report', 'Commerce', '2026-27', 'Document', 'submitted'],
  ['Camp photographs', 'Commerce', '2026-27', 'Photo / Image', 'verified'],
  ['Industry visit attendance sheet', 'Commerce', '2025-26', 'Data Sheet', 'verified'],
  ['Minutes, Board of Studies', 'Computer Science', '2026-27', 'Minutes / ATR', 'verified'],
  ['Hackathon winners’ certificates', 'Computer Science', '2026-27', 'Certificate', 'submitted'],
  ['Web security workshop report', 'Computer Science', '2025-26', 'Document', 'verified'],
  ['Journal papers list with DOI', 'Physics', '2026-27', 'Data Sheet', 'verified'],
  ['Laboratory safety audit', 'Physics', '2026-27', 'Document', 'rejected'],
  ['Conference participation certificates', 'Physics', '2025-26', 'Certificate', 'verified'],
  ['Tree plantation drive photographs', 'Botany', '2026-27', 'Photo / Image', 'submitted'],
  ['Action taken report on student feedback', 'Botany', '2025-26', 'Minutes / ATR', 'verified'],
  ['Herbarium catalogue', 'Botany', '2025-26', 'External Link', 'verified'],
].map(([title, dept, year, type, status]) => ({ title, dept, year, type, status }));

// auto: the workspace can read a count from the ERP. Otherwise the owner uploads a file or link as evidence.
export const sources = [
  { id: 'students', name: 'Students', auto: true, holds: 'Student records by program, batch and semester.', reaches: 'Active student strength is read as a count.' },
  { id: 'faculty', name: 'Faculty and HR', auto: true, holds: 'Qualifications, experience, department and joining date.', reaches: 'Faculty and staff strength is read as a count. Certificates are uploaded as evidence.' },
  { id: 'research', name: 'Research', auto: true, holds: 'Publications, funded projects, patents, conferences and FDPs.', reaches: 'Verified publications, Scopus-indexed papers, funded projects, sanctioned grants and granted patents are read as counts.' },
  { id: 'projects', name: 'Student projects', auto: true, holds: 'Projects and dissertations with guides, milestones and evaluation.', reaches: 'Completed projects are read as a count.' },
  { id: 'internships', name: 'Internships', auto: true, holds: 'Company, mentor, logbook, reports and evaluation.', reaches: 'Completed internships are read as a count.' },
  { id: 'placement', name: 'Placement cell', auto: true, holds: 'Recruiters, drives, rounds, offers and joining.', reaches: 'Students selected, offered or joined are read as a count.' },
  { id: 'lms', name: 'LMS', auto: true, holds: 'Learning resources shared by faculty.', reaches: 'Published learning resources are read as a count.' },
  { id: 'departments', name: 'Departments', holds: 'Approved events, duties, participants and verified achievements.', reaches: 'The department uploads reports and photographs. Its annual report prints from the same records.' },
  { id: 'exams', name: 'Examination cell', holds: 'Semester results, SGPA, CGPA and backlogs.', reaches: 'Result summaries are uploaded as evidence.' },
  { id: 'library', name: 'Library', holds: 'Catalogue, issues and returns.', reaches: 'Usage reports are uploaded as evidence.' },
  { id: 'sports', name: 'Sports', holds: 'Clubs, competitions, participation and results.', reaches: 'Certificates and reports are uploaded as evidence.' },
  { id: 'nss', name: 'NSS and NCC', holds: 'Unit members, activities, attendance and service hours.', reaches: 'Activity reports and photographs are uploaded as evidence.' },
  { id: 'alumni', name: 'Alumni', holds: 'Profiles, events, achievements and mentoring.', reaches: 'Event reports are uploaded as evidence.' },
  { id: 'welfare', name: 'Student welfare', holds: 'Mentoring notes and confidential grievance cases.', reaches: 'Only summaries you choose are uploaded. Case details stay restricted.' },
  { id: 'finance', name: 'Finance', holds: 'Fee collection and expenses.', reaches: 'Approved statements are uploaded as evidence.' },
  { id: 'admin', name: 'Administration', holds: 'Circulars, staff duties and official documents.', reaches: 'Policies and minutes are uploaded as evidence.' },
];

export const qualitySteps = [
  ['Department holds an activity', 'A seminar, camp, visit or competition is planned as a department event.'],
  ['It is recorded', 'Dates, participants, faculty duties and the result go on the event.'],
  ['The event is reviewed', 'A reviewer approves it or sends it back with remarks.'],
  ['Evidence is uploaded', 'The report, certificate or photographs are attached to the right metric.'],
  ['The coordinator verifies', 'The IQAC or NAAC coordinator accepts each file or returns it.'],
  ['Records stay ready', 'Progress by criterion updates, and the department’s annual report prints from approved events.'],
];
