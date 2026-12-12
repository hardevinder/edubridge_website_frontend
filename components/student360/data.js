// Sample data for the Student 360° page. Categories, ranges and event types mirror the
// EduBridge Student 360° timeline service (student360Timeline.service.js).

export const student = { name: 'Aarav Sharma', initials: 'AS', adm: '2019/045', roll: 12, cls: 'Class 8 - B', house: 'Tagore House' };

export const categories = {
  academic: { label: 'Academic', tone: '#2563eb' },
  attendance: { label: 'Attendance', tone: '#0891b2' },
  wellbeing: { label: 'Wellbeing & Readiness', tone: '#7c3aed' },
  health: { label: 'Health & Growth', tone: '#16a34a' },
  documents: { label: 'Documents & Letters', tone: '#475569' },
  recognition: { label: 'Recognition', tone: '#d97706' },
  discipline: { label: 'Discipline & Follow-up', tone: '#e11d48' },
  transport: { label: 'Transport', tone: '#4f46e5' },
  activities: { label: 'Activities & Achievements', tone: '#ea580c' },
  administrative: { label: 'Student Journey', tone: '#0d9488' },
};

export const ranges = [
  { key: '30', label: '30 days', days: 30 },
  { key: '90', label: '90 days', days: 90 },
  { key: '365', label: '1 year', days: 365 },
  { key: 'all', label: 'All time', days: null },
];

// d = days before the sample "today" (12 Dec 2026). sev: success | warning | danger | info
export const events = [
  { d: 1, cat: 'academic', sev: 'success', title: 'Unit Test 3 · Mathematics', sub: '41 / 50 · evaluated', detail: 'Question-wise feedback shared; remedial on word problems.' },
  { d: 1, cat: 'attendance', sev: 'success', title: 'School attendance: present', sub: 'Marked by class teacher', routine: true },
  { d: 1, cat: 'transport', sev: 'success', title: 'Pickup transport: boarded', sub: 'Route 4 · 7:18 AM', routine: true },
  { d: 2, cat: 'wellbeing', sev: 'success', title: 'Teacher diary remark', sub: 'Science · Ms. Kaur', detail: 'Excellent participation in today’s science quiz.' },
  { d: 2, cat: 'attendance', sev: 'success', title: 'School attendance: present', sub: 'Marked by class teacher', routine: true },
  { d: 3, cat: 'attendance', sev: 'warning', title: 'School attendance: absent', sub: 'Parent notified on the app', detail: 'Leave note received next day: fever.' },
  { d: 5, cat: 'academic', sev: 'warning', title: 'Assignment · Fractions worksheet', sub: 'Submitted 1 day late', detail: 'Checked · 8 / 10' },
  { d: 8, cat: 'activities', sev: 'success', title: 'Inter-house science quiz', sub: 'Participant · 2nd position', detail: 'Represented Tagore House.' },
  { d: 12, cat: 'recognition', sev: 'success', title: 'Star of the week', sub: 'Class 8 - B', detail: 'For helping classmates prepare for the quiz.' },
  { d: 15, cat: 'documents', sev: 'info', title: 'Bonafide certificate issued', sub: 'Official document · PDF', detail: 'Requested by parent for passport application.' },
  { d: 18, cat: 'wellbeing', sev: 'success', title: 'Observation · Peer collaboration', sub: 'Positive · Mr. Arora', detail: 'Led his group calmly during the lab activity.' },
  { d: 22, cat: 'discipline', sev: 'warning', title: 'Discipline: late to class', sub: 'Third time this month · follow-up done', detail: 'Parent call completed; reason: school bus delay on route 4.' },
  { d: 28, cat: 'health', sev: 'info', title: 'Growth measurement recorded', sub: 'Height 146 cm · Weight 38 kg', detail: 'Within the healthy range.' },
  { d: 34, cat: 'academic', sev: 'success', title: 'Half-yearly exam · Science', sub: '78 / 100', detail: 'Strongest topic: Force and pressure.' },
  { d: 40, cat: 'documents', sev: 'success', title: 'Parent consent · Educational trip', sub: 'Accepted by parent', detail: 'Science museum visit, 20 Nov.' },
  { d: 45, cat: 'transport', sev: 'warning', title: 'Drop transport: not boarded', sub: 'Route 4 · picked up by parent', detail: 'Parent informed the transport desk.' },
  { d: 52, cat: 'attendance', sev: 'warning', title: 'School attendance: absent', sub: 'Approved leave · family function' },
  { d: 60, cat: 'activities', sev: 'success', title: 'Appointed House Captain', sub: 'Tagore House · 2026-27' },
  { d: 75, cat: 'academic', sev: 'success', title: 'Half-yearly exam · English', sub: '84 / 100' },
  { d: 120, cat: 'recognition', sev: 'success', title: 'Certificate of merit', sub: 'Mathematics Olympiad · school level' },
  { d: 160, cat: 'wellbeing', sev: 'warning', title: 'Teacher diary remark', sub: 'Mathematics · Mr. Nair', detail: 'Needs regular practice of multiplication tables.' },
  { d: 225, cat: 'health', sev: 'info', title: 'Growth measurement recorded', sub: 'Height 143 cm · Weight 36 kg' },
  { d: 255, cat: 'administrative', sev: 'success', title: 'Student promoted', sub: 'Class 7 - B → Class 8 - B' },
  { d: 300, cat: 'documents', sev: 'success', title: 'Birth certificate verified', sub: 'Document vault' },
  { d: 2810, cat: 'administrative', sev: 'info', title: 'Student admitted', sub: 'Class 1 - B · Adm. 2019/045' },
];

const BASE = Date.UTC(2026, 11, 12);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dateOf = (d) => new Date(BASE - d * 86400000);
export const monthLabel = (d) => { const x = dateOf(d); return `${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`; };
export const dayLabel = (d) => { const x = dateOf(d); return `${String(x.getUTCDate()).padStart(2, '0')} ${SHORT[x.getUTCMonth()]}`; };
