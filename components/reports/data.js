// Fictional records for the report studio. Everything on the page is added up from these rows, so all totals agree.
// The generator is seeded: the server and the browser always build the same people.
const seeded = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const months = ['Apr', 'May', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const workingDays = [22, 20, 22, 21, 22, 18, 20];
export const sessions = ['2026-27', '2025-26'];
const girls = ['Aanya', 'Diya', 'Ishita', 'Kavya', 'Meher', 'Naina', 'Pihu', 'Riya', 'Saanvi', 'Tara', 'Zoya', 'Jasleen'];
const boys = ['Aarav', 'Dev', 'Ishaan', 'Kabir', 'Manav', 'Neel', 'Parth', 'Rohan', 'Samar', 'Tejas', 'Vihaan', 'Yuvraj'];
const last = ['Arora', 'Bhatia', 'Chawla', 'Dutta', 'Fernandes', 'Gill', 'Iyer', 'Joshi', 'Khan', 'Lamba', 'Mehta', 'Nair', 'Pillai', 'Rao', 'Saini', 'Thakur', 'Verma'];
const grade = (m) => (m >= 80 ? 'A' : m >= 65 ? 'B' : m >= 50 ? 'C' : m >= 33 ? 'D' : 'E');

export const words = {
  school: { name: 'Meadowfield School', unit: 'Branch', level: 'Class', div: 'Section', units: ['Riverside', 'Hill Road'], levels: ['Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X'], divs: ['A', 'B'], subjects: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi'], depts: ['Languages', 'Mathematics', 'Science', 'Social Science'] },
  college: { name: 'Meadowfield College', unit: 'Campus', level: 'Course', div: 'Semester', units: ['City Campus', 'Lake Campus'], levels: ['BCA', 'BBA', 'B.Com', 'B.Sc'], divs: ['Sem 1', 'Sem 3', 'Sem 5'], subjects: ['Core Paper I', 'Core Paper II', 'Elective', 'Communication', 'Practical'], depts: ['Computer Applications', 'Management', 'Commerce', 'Science'] },
};
const deptOf = { BCA: 'Computer Applications', BBA: 'Management', 'B.Com': 'Commerce', 'B.Sc': 'Science' };
const statuses = { enquiry: ['Open', 'Follow-up', 'Admitted', 'Closed'], fee: ['Paid', 'Part paid', 'Unpaid'] };
const sources = ['Walk-in', 'Website', 'Phone', 'Referral', 'WhatsApp'];
const modes = ['UPI', 'Bank transfer', 'Cash', 'Cheque'];

function build(kind) {
  const w = words[kind]; const school = kind === 'school';
  const out = { strength: [], attendance: [], fees: [], exams: [], enquiries: [], staff: [], transport: [], library: [], workload: [], hostel: [], placement: [], evidence: [], activity: [] };
  sessions.forEach((session, si) => {
    const r = seeded((school ? 1200 : 5400) + si * 77); const pick = (a) => a[Math.floor(r() * a.length)];
    const year = 2026 - si; const people = []; let no = school ? 2400 - si * 300 : 5100 - si * 300;
    w.units.forEach((unit, ui) => w.levels.forEach((level, li) => w.divs.forEach((div, di) => {
      const size = (school ? 11 : 9) + Math.floor(r() * 4) - si;
      for (let i = 0; i < size; i++) {
        const girl = r() < 0.5; const isNew = school ? (li === 0 ? r() < 0.7 : r() < 0.12) : di === 0;
        const x = { session, unit, level, div, dept: school ? '' : deptOf[level], adm: `${school ? 'MS' : 'MC'}${no++}`, name: `${pick(girl ? girls : boys)} ${pick(last)}`, gender: girl ? 'Girls' : 'Boys', type: isNew ? 'New admission' : 'Continuing',
          admitted: `${String(1 + Math.floor(r() * 27)).padStart(2, '0')} ${isNew ? 'Apr' : pick(['Apr', 'Jul'])} ${isNew ? year : year - 1 - Math.floor(r() * 2)}`, status: r() < 0.04 ? 'Withdrawn' : 'Active', care: 0.78 + r() * 0.2, able: 30 + r() * 54 + (ui ? -2 : 2) };
        x.isNew = isNew ? 1 : 0; x.active = x.status === 'Active' ? 1 : 0; x.gone = 1 - x.active;
        x.route = x.active && r() < 0.5 ? `Route ${ui * 3 + 1 + Math.floor(r() * 3)}` : 'No transport';
        x.hostel = !school && x.active && r() < 0.34 ? 'Resident' : 'Day scholar';
        people.push(x); out.strength.push(x);
      }
    })));
    const active = people.filter((x) => x.active); const base = (x) => ({ session, unit: x.unit, level: x.level, div: x.div, dept: x.dept, adm: x.adm, name: x.name });
    const heads = school ? [['Tuition fee', 3200, months], ['Transport fee', 1400, months], ['Examination fee', 900, ['Sep']], ['Activity fee', 1200, ['Apr']]] : [['Tuition fee', 21000, ['Jul', 'Oct']], ['Hostel fee', 5200, months], ['Examination fee', 1800, ['Nov']], ['Library fee', 1000, ['Jul']]];
    active.forEach((x) => {
      const half = r() < 0.1; const slow = r() < 0.2;
      months.forEach((month, m) => {
        const days = workingDays[m]; const off = Math.round(days * (1 - Math.min(0.99, x.care + (r() - 0.45) * 0.12))); const leave = Math.min(off, Math.floor(r() * 2.4));
        out.attendance.push({ ...base(x), month, days, present: days - off, leave, absent: off - leave });
      });
      heads.forEach(([head, amount, due]) => {
        if ((head === 'Transport fee' && x.route === 'No transport') || (head === 'Hostel fee' && x.hostel !== 'Resident')) return;
        due.forEach((month) => {
          const late = months.indexOf(month) / 7; const charged = amount + (head === 'Tuition fee' ? w.levels.indexOf(x.level) * (school ? 150 : 500) : 0); const concession = half && head === 'Tuition fee' ? charged * 0.2 : 0;
          const net = charged - concession; const p = r(); const got = p < (slow ? 0.45 : 0.9) - late * 0.12 ? net : p < 0.95 - late * 0.1 && slow ? Math.round(net / 2) : 0;
          out.fees.push({ ...base(x), month, head, charged, concession, net, received: got, due: net - got, status: got === net ? 'Paid' : got ? 'Part paid' : 'Unpaid', mode: got ? pick(modes) : 'Not paid' });
        });
      });
      w.subjects.forEach((subject, s) => ['Unit Test 1', 'Half-yearly'].forEach((exam, e) => {
        const marks = Math.max(14, Math.min(98, Math.round(x.able + [5, -9, -2, 3, 6][s] + e * 3 + (r() - 0.5) * 22)));
        out.exams.push({ ...base(x), subject, exam, marks, grade: grade(marks), pass: marks >= 33 ? 1 : 0, result: marks >= 33 ? 'Pass' : 'Needs support' });
      }));
    });
    for (let i = 0; i < 150 - si * 24; i++) {
      const source = pick(sources); const p = r() + (source === 'Referral' ? 0.14 : 0); const status = p > 0.66 ? 'Admitted' : p > 0.44 ? 'Follow-up' : p > 0.24 ? 'Open' : 'Closed';
      const girl = r() < 0.5; out.enquiries.push({ session, unit: pick(w.units), level: pick(w.levels), no: `E${year}${String(i + 1).padStart(3, '0')}`, name: `${pick(girl ? girls : boys)} ${pick(last)}`, source, status, month: pick(months.slice(0, 5)), counsellor: pick(['Anita Desai', 'Farhan Sheikh', 'Leena Thomas']), calls: 1 + Math.floor(r() * 4), admitted: status === 'Admitted' ? 1 : 0 });
    }
    w.units.forEach((unit, ui) => w.depts.forEach((dept, d) => { for (let i = 0; i < 4; i++) {
      const name = `${pick(i % 2 ? boys : girls)} ${last[(ui * 7 + d * 4 + i + si) % last.length]}`; const code = `T${year % 100}${ui}${d}${i}`; const me = { session, unit, dept, code, name, role: i ? 'Teacher' : 'Head of department' };
      months.forEach((month, m) => { const leave = Math.floor(r() * 2.5); const absent = r() < 0.12 ? 1 : 0; out.staff.push({ ...me, month, days: workingDays[m], present: workingDays[m] - leave - absent, leave, absent }); });
      const periods = 11 + Math.floor(r() * 13); out.workload.push({ ...me, periods, min: 14, max: 20, load: periods < 14 ? 'Below target' : periods > 20 ? 'Above target' : 'Balanced' });
    } months.forEach((month) => { if (r() < 0.6) out.activity.push({ session, unit, dept, month, kind: pick(['Seminar', 'Workshop', 'Faculty training', 'Field visit']), people: 18 + Math.floor(r() * 50), reports: r() < 0.7 ? 1 : 0, filed: '' }); }); }));
    w.units.forEach((unit, ui) => [1, 2, 3].forEach((n) => { const route = `Route ${ui * 3 + n}`; const riders = active.filter((x) => x.route === route).length; const seats = n === 2 ? 30 : 36; out.transport.push({ session, unit, route, bus: `Bus ${ui * 3 + n + 10}`, driver: `${boys[(ui * 3 + n) * 2 % 12]} ${last[(ui + n * 3) % 17]}`, seats, riders, free: seats - riders }); }));
    for (let i = 0; i < 110; i++) { const x = active[Math.floor(r() * active.length)]; const p = r(); const status = p < 0.5 ? 'Returned' : p < 0.82 ? 'Issued' : 'Overdue'; out.library.push({ ...base(x), book: pick(['Wings of Fire', 'Malgudi Days', 'The Blue Umbrella', 'Discovery of India', 'Gitanjali', 'Lilavati', 'Swami and Friends', 'Train to Pakistan']), status, month: pick(months), late: status === 'Overdue' ? 2 + Math.floor(r() * 25) : 0, out: status === 'Returned' ? 0 : 1, over: status === 'Overdue' ? 1 : 0 }); }
    if (!school) {
      w.units.forEach((unit, ui) => ['Girls', 'Boys'].forEach((g) => { const who = active.filter((x) => x.unit === unit && x.hostel === 'Resident' && x.gender === g); const rooms = Math.ceil(who.length / 2) + 2; for (let i = 0; i < rooms; i++) { const used = Math.max(0, Math.min(2, who.length - i * 2)); out.hostel.push({ session, unit, block: `${g} hostel`, room: `${g[0]}${ui + 1}${String(i + 1).padStart(2, '0')}`, beds: 2, used, free: 2 - used, state: used === 2 ? 'Full' : used ? 'One bed free' : 'Empty' }); } }));
      active.filter((x) => x.div === 'Sem 5').forEach((x) => { for (let i = 0; i < 1 + Math.floor(r() * 2); i++) { const p = r(); out.placement.push({ ...base(x), company: pick(['Kestrel Systems', 'Harbour Foods', 'Bluepine Finance', 'Orchid Labs', 'Trellis Retail']), stage: p < 0.28 ? 'Selected' : p < 0.6 ? 'Shortlisted' : p < 0.85 ? 'Applied' : 'Not selected', chosen: p < 0.28 ? 1 : 0 }); } });
      w.units.forEach((unit) => ['1 Curriculum', '2 Teaching', '3 Research', '4 Infrastructure', '5 Student support', '6 Governance', '7 Values'].forEach((criterion, c) => { for (let i = 1; i <= 5; i++) { const p = r(); const stage = p < 0.55 ? 'Verified' : p < 0.8 ? 'In review' : 'Missing'; out.evidence.push({ session, unit, criterion, item: `${c + 1}.${i}`, title: pick(['Policy document', 'Activity report', 'Feedback summary', 'Photographs with date', 'Minutes of meeting']), dept: pick(w.depts), stage, ok: stage === 'Verified' ? 1 : 0 }); } }));
    }
  });
  out.activity.forEach((x) => { x.filed = x.reports ? 'Report filed' : 'Report due'; });
  return out;
}
const cache = {}; export const store = (kind) => (cache[kind] ||= build(kind));

const T = (k, label, w = 14) => ({ k, label, w }); const N = (k, label, t = 'num', w = 9) => ({ k, label, t, w });
const count = (label) => ({ id: 'count', label, agg: 'count', t: 'num' }); const sum = (k, label, t = 'num') => ({ id: k, label, agg: 'sum', k, t });
const avg = (k, label) => ({ id: `avg-${k}`, label, agg: 'avg', k, t: 'avg' }); const pct = (k, of, label) => ({ id: `pct-${k}`, label, agg: 'pct', k, of, t: 'pct' });

// Every report: where its rows come from, which fields it has, how it can be grouped and what can be calculated.
export function reports(kind) {
  const w = words[kind]; const school = kind === 'school'; const place = [['unit', w.unit]]; const cls = [['level', w.level], ['div', w.div]]; const dept = school ? [] : [['dept', 'Department']];
  const who = [T('adm', 'Admission no.', 10), T('name', 'Student name', 17), T('level', w.level, 9), T('div', w.div, 7)]; const where = [T('unit', w.unit, 11), ...(school ? [] : [T('dept', 'Department', 17)]), T('session', 'Session', 8)];
  const list = [
    { id: 'strength', area: 'Students', name: 'Student strength', cols: [...who, T('type', 'Admission type', 12), T('admitted', 'Admission date', 11), T('status', 'Status', 9), T('route', 'Transport', 10), T('gender', 'Gender', 7), ...where], show: 7, dims: [...cls, ...place, ...dept, ['gender', 'Gender'], ['type', 'Admission type'], ['status', 'Status']], extra: ['status', 'type', 'gender'], ms: [sum('active', 'Active students'), count('All records'), sum('isNew', 'New admissions'), sum('gone', 'Withdrawals')], by: 'level', by2: 'gender' },
    { id: 'attendance', area: 'Attendance', name: school ? 'Student attendance' : 'Lecture attendance', cols: [...who, T('month', 'Month', 6), N('days', 'Days marked'), N('present', 'Present'), N('leave', 'Leave'), N('absent', 'Absent'), ...where], show: 9, dims: [['month', 'Month'], ...cls, ...place, ...dept, ['name', 'Student']], extra: [], ms: [pct('present', 'days', 'Attendance %'), sum('present', 'Days present'), sum('leave', 'Leave days'), sum('absent', 'Absent days')], by: 'level', by2: 'unit' },
    { id: 'fees', area: 'Accounts and fees', name: 'Fee collection and dues', cols: [...who, T('month', 'Month', 6), T('head', 'Fee head', 13), N('charged', 'Charged', 'money'), N('concession', 'Concession', 'money'), N('received', 'Received', 'money'), N('due', 'Outstanding', 'money'), T('status', 'Payment', 9), T('mode', 'Paid by', 11), ...where], show: 11, dims: [['month', 'Month'], ...cls, ['head', 'Fee head'], ['mode', 'Payment method'], ['status', 'Payment status'], ...place, ...dept, ['name', 'Student']], extra: ['head', 'status', 'mode'], ms: [sum('received', 'Collected', 'money'), sum('due', 'Outstanding', 'money'), sum('concession', 'Concession', 'money'), pct('received', 'net', 'Collected %')], by: 'level', by2: 'head' },
    { id: 'exams', area: 'Examinations', name: 'Examination results', cols: [...who, T('exam', 'Examination', 11), T('subject', 'Subject', 13), N('marks', 'Marks of 100'), T('grade', 'Grade', 6), T('result', 'Result', 11), ...where], show: 9, dims: [['subject', 'Subject'], ...cls, ['exam', 'Examination'], ['grade', 'Grade'], ...place, ...dept, ['name', 'Student']], extra: ['exam', 'subject', 'grade', 'result'], ms: [avg('marks', 'Average marks'), pct('pass', null, 'Pass %'), count('Papers marked'), sum('pass', 'Papers passed')], by: 'subject', by2: 'exam' },
    { id: 'enquiries', area: 'Admissions', name: 'Admission enquiries', cols: [T('no', 'Enquiry no.', 10), T('name', 'Student name', 17), T('level', `${w.level} wanted`, 11), T('source', 'Source', 10), T('month', 'Month', 6), T('status', 'Status', 10), T('counsellor', 'Counsellor', 14), N('calls', 'Follow-ups'), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 8, dims: [['source', 'Source'], ['status', 'Status'], ['level', w.level], ['counsellor', 'Counsellor'], ['month', 'Month'], ...place], extra: ['source', 'status', 'counsellor'], ms: [count('Enquiries'), sum('admitted', 'Admissions'), pct('admitted', null, 'Conversion %'), sum('calls', 'Follow-ups')], by: 'source', by2: 'status' },
    { id: 'staff', area: 'HR and faculty', name: 'Staff attendance and leave', cols: [T('code', 'Code', 8), T('name', 'Employee', 17), T('role', 'Designation', 15), T('dept', 'Department', 16), T('month', 'Month', 6), N('days', 'Days'), N('present', 'Present'), N('leave', 'Leave'), N('absent', 'Absent'), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 9, dims: [['dept', 'Department'], ['month', 'Month'], ...place, ['name', 'Employee']], extra: [], ms: [pct('present', 'days', 'Attendance %'), sum('leave', 'Leave days'), sum('absent', 'Absent days'), sum('present', 'Days present')], by: 'dept', by2: 'unit' },
    ...(school ? [{ id: 'transport', area: 'Transport', name: 'Routes and seats', cols: [T('route', 'Route', 9), T('bus', 'Bus', 8), T('driver', 'Driver', 16), N('seats', 'Seats'), N('riders', 'Students'), N('free', 'Free seats'), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 7, dims: [['route', 'Route'], ...place], extra: [], ms: [pct('riders', 'seats', 'Seats used %'), sum('riders', 'Students'), sum('seats', 'Seats'), sum('free', 'Free seats')], by: 'route', by2: 'unit' }] : [
      { id: 'workload', area: 'HR and faculty', name: 'Faculty workload', cols: [T('code', 'Code', 8), T('name', 'Faculty', 17), T('role', 'Designation', 15), T('dept', 'Department', 17), N('periods', 'Hours a week'), N('min', 'Minimum'), N('max', 'Maximum'), T('load', 'Load', 11), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 8, dims: [['dept', 'Department'], ['load', 'Load'], ...place], extra: ['load'], ms: [avg('periods', 'Average hours a week'), sum('periods', 'Hours a week'), count('Faculty')], by: 'dept', by2: 'load' },
      { id: 'hostel', area: 'Hostel', name: 'Hostel occupancy', cols: [T('block', 'Hostel', 12), T('room', 'Room', 8), N('beds', 'Beds'), N('used', 'Occupied'), N('free', 'Free'), T('state', 'State', 11), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 7, dims: [['block', 'Hostel'], ...place, ['state', 'Room state']], extra: ['block', 'state'], ms: [pct('used', 'beds', 'Beds occupied %'), sum('used', 'Residents'), sum('free', 'Free beds'), sum('beds', 'Beds')], by: 'block', by2: 'unit' },
      { id: 'placement', area: 'Placement', name: 'Placement applications', cols: [...who, T('company', 'Company', 15), T('stage', 'Stage', 11), ...where], show: 6, dims: [['company', 'Company'], ['stage', 'Stage'], ['level', w.level], ...place], extra: ['company', 'stage'], ms: [count('Applications'), sum('chosen', 'Selections'), pct('chosen', null, 'Selected %')], by: 'company', by2: 'stage' },
      { id: 'evidence', area: 'IQAC and NAAC', name: 'NAAC evidence status', cols: [T('item', 'Item', 6), T('criterion', 'Criterion', 16), T('title', 'Document', 20), T('stage', 'Stage', 10), T('dept', 'Department', 18), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 6, dims: [['criterion', 'Criterion'], ['stage', 'Stage'], ...place, ...dept], extra: ['criterion', 'stage'], ms: [pct('ok', null, 'Verified %'), count('Documents'), sum('ok', 'Verified')], by: 'criterion', by2: 'stage' }]),
    { id: 'activity', area: 'Departments', name: 'Department activity', cols: [T('dept', 'Department', 17), T('kind', 'Activity', 14), T('month', 'Month', 6), N('people', 'Participants'), T('filed', 'Report', 11), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 6, dims: [['dept', 'Department'], ['kind', 'Activity'], ['month', 'Month'], ['filed', 'Report'], ...place], extra: ['kind', 'filed'], ms: [count('Activities'), sum('people', 'Participants'), avg('people', 'Average participants'), sum('reports', 'Reports filed')], by: 'dept', by2: 'kind' },
    { id: 'library', area: 'Library', name: 'Library borrowing', cols: [T('book', 'Book', 18), T('name', 'Borrower', 17), T('level', w.level, 9), T('div', w.div, 7), T('month', 'Month', 6), T('status', 'Status', 9), N('late', 'Days overdue'), T('unit', w.unit, 11), T('session', 'Session', 8)], show: 7, dims: [['level', w.level], ['status', 'Status'], ['month', 'Month'], ['book', 'Book'], ...place], extra: ['status'], ms: [count('Loans'), sum('out', 'Books out'), sum('over', 'Overdue')], by: 'level', by2: 'status' },
  ];
  return list;
}
export const order = { gender: ['Girls', 'Boys'], month: months, session: sessions, status: [...statuses.enquiry, ...statuses.fee, 'Active', 'Withdrawn', 'Returned', 'Issued', 'Overdue'], grade: ['A', 'B', 'C', 'D', 'E'], stage: ['Verified', 'In review', 'Missing', 'Selected', 'Shortlisted', 'Applied', 'Not selected'], source: sources, load: ['Below target', 'Balanced', 'Above target'] };
