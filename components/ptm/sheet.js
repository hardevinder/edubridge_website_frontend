// The A4 pages as a list of shapes. The preview and the PDF both draw this list.
import { people, stages } from '../../data/ptm';
import { calendar, domains, students } from '../../data/reportCards';
import { fit, plain, wide, wrap } from '../reports/files';
import { attendance, day, progress } from './model';

const W = 595; const H = 842; const M = 38; const wid = W - M * 2;
export const parts = [['marks', 'Progress'], ['att', 'Attendance'], ['wins', 'Achievements'], ['say', 'Remarks'], ['topics', 'Topics discussed'], ['act', 'Follow-up'], ['sign', 'Signature boxes']];
const kit = () => {
  const all = []; let o; const api = {
    all, page: () => { o = []; all.push(o); }, rect: (x, y, w, h, f) => o.push({ k: 'r', x, y, w, h, f }), img: (x, y, w, h, img) => o.push({ k: 'i', x, y, w, h, img }),
    text: (t, x, y, z = 9, { b, f = '#1a2530', a = 'l' } = {}) => { const v = plain(t); o.push({ k: 't', s: v, x: a === 'r' ? x - wide(v, z, b) : a === 'c' ? x - wide(v, z, b) / 2 : x, y, z, b, f }); },
    box: (x, y, w, h, f = '#6b7780') => { api.rect(x, y, w, 0.7, f); api.rect(x, y + h, w, 0.7, f); api.rect(x, y, 0.7, h, f); api.rect(x + w, y, 0.7, h + 0.7, f); },
    para: (t, x, y, max, z = 9.5, lines = 6, gap = 13) => { const l = wrap(plain(t || ''), z, 0, max).slice(0, lines); l.forEach((q, i) => api.text(q, x, y + i * gap, z)); return l.length * gap; },
  }; return api;
};
export const rateNames = ['Academic Progress', 'Behaviour / Discipline', 'Teacher-Parent Communication'];

// Follows the A4 form the ERP prints. `filled` puts the recorded words into the boxes.
export function formPages({ sid, rec, name, meet, filled, code }) {
  const x = students[sid]; const k = kit(); k.page(); const { text, box, rect } = k; const mid = W / 2; const ph = 'Sample with fictional data';
  text(fit(plain(name), 16, 1, wid), mid, 48, 16, { b: 1, a: 'c' }); text('PARENT TEACHER MEETING FEEDBACK FORM', mid, 72, 14, { b: 1, a: 'c' }); text(fit(plain(`${meet.title}  |  Date: ${day(meet.date)}  |  Venue: ${meet.venue}`), 9, 0, wid), mid, 91, 9, { a: 'c' }); text(fit(plain(`Agenda: ${meet.agenda}`), 8.5, 1, wid), mid, 104, 8.5, { b: 1, a: 'c' });
  box(W - 246, 116, 208, 42, '#111111'); text('FORM CODE', W - 142, 131, 9, { b: 1, a: 'c' }); text(code, W - 142, 147, 10.5, { b: 1, a: 'c' });
  [`Student Name: ${x.name}`, `Admission No.: ${x.adm}`, `Class/Section: ${people[sid].cls}`, `Roll No.: ${x.roll}`].forEach((t, i) => text(t, M, 124 + i * 18, 10)); text('Please tick one rating: 1 = Needs Improvement, 5 = Excellent', M, 208, 10, { b: 1 });
  rateNames.forEach((t, i) => { const y = 224 + i * 32; text(t, M, y + 14, 9); for (let n = 1; n <= 5; n += 1) { const bx = M + 205 + (n - 1) * 42; const on = filled && rec.rate[i] === n; if (on) rect(bx, y, 22, 22, '#1a2530'); box(bx, y, 22, 22, '#444444'); text(n, bx + 11, y + 14.5, 8, { a: 'c', f: on ? '#ffffff' : '#1a2530', b: on }); } });
  let y = 326; const words = (h, t, hh) => { box(M, y, wid, hh); text(h, M + 6, y + 14, 9, { b: 1 }); rect(M, y + 20, wid, 0.6, '#aaaaaa'); if (filled) k.para(t, M + 8, y + 36, wid - 16, 10, Math.floor((hh - 24) / 13)); y += hh + 11; };
  words('Parent Remarks', rec.parent, 92); words('Teacher Remarks', rec.teacher, 78); words('Agreed Action Points / Follow-up', rec.act, 78); const half = (wid - 12) / 2;
  [['Parent / Guardian Name & Relation', filled ? `${rec.who}, ${rec.rel}` : ''], ['Parent / Guardian Signature', ''], ['Class Incharge Signature', ''], ['Meeting Time', filled ? rec.time : '']].forEach(([h, t], i) => { const bx = M + (i % 2) * (half + 12); const by = y + Math.floor(i / 2) * 64; box(bx, by, half, 54); text(h, bx + 6, by + 14, 9, { b: 1 }); if (t) text(fit(plain(t), 10, 0, half - 16), bx + 8, by + 37, 10); });
  text('The scanned original remains attached to the ERP record. AI suggestions must be reviewed by the class incharge.', mid, H - 36, 7.5, { a: 'c', f: '#4b5a68' }); text(ph, mid, H - 24, 7.5, { a: 'c', f: '#4b5a68' }); return { W, H, pages: k.all };
}

// The progress report exists on this page only.
export function reportPages({ sid, rec, name, color, logo, photo, meet, on, teacher }) {
  const x = students[sid]; const e = people[sid]; const st = stages.find((q) => q.kids.includes(sid)); const k = kit(); const { text, box, rect } = k; let y;
  const top = (first) => { k.page(); rect(0, 0, W, first ? 10 : 5, color); if (!first) { text(fit(plain(`${name}, ${x.name}`), 9, 0, wid), M, 30, 9, { f: '#4b5a68' }); y = 50; return; } let lx = M; if (logo) { const q = Math.min(50 / logo.h, 96 / logo.w); k.img(M, 28, logo.w * q, logo.h * q, logo); lx += logo.w * q + 14; } else { rect(M, 28, 50, 50, color); text(plain(name).split(/\s+/).filter((w) => /^\w/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'ID', M + 25, 60, 20, { b: 1, a: 'c', f: '#ffffff' }); lx += 64; }
    text(fit(plain(name), 17, 1, W - M - lx - 90), lx, 48, 17, { b: 1 }); text('Parent-teacher meeting report', lx, 67, 11, { f: '#4b5a68' }); if (photo) k.img(W - M - 72, 28, 72, 90, photo); else box(W - M - 72, 28, 72, 90, '#b9c6d1');
    text(x.name, M, 104, 19, { b: 1, f: color }); text(`${e.cls}, roll ${x.roll}, admission no. ${x.adm}`, M, 120, 9.5); rect(M, 132, wid, 36, '#eef4f6'); [['Meeting', meet.title], ['Date', day(meet.date)], ['Venue', meet.venue], ['Class teacher', teacher]].forEach(([a, b], i) => { const bx = M + 10 + i * (wid / 4); text(a, bx, 146, 8, { f: '#4b5a68' }); text(fit(plain(b), 9, 1, wid / 4 - 12), bx, 160, 9, { b: 1 }); }); y = 186; };
  const room = (h) => { if (y + h > H - 42) top(false); }; const head = (t, h) => { room(h); text(t, M, y + 10, 12, { b: 1, f: color }); rect(M, y + 16, wid, 0.8, '#c9d5da'); y += 24; }; top(true);
  if (on.marks) {
    if (st.id === 'pre') { head('How the child is growing', 210); domains.forEach((d, i) => { const cx = M + (i % 2) * (wid / 2 + 6); const cy = y + Math.floor(i / 2) * 54; text(d.name, cx, cy + 8, 9.5, { b: 1 }); d.skills.forEach((q, j) => { const v = +x.skills[i].split(' ')[j][1]; text(q, cx, cy + 21 + j * 12, 8.5); [1, 2, 3].forEach((n) => rect(cx + 128 + n * 13, cy + 14 + j * 12, 11, 8, n <= v ? d.color : '#d5dee1')); text(['Beginning', 'Growing', 'Confident'][v - 1], cx + 184, cy + 21 + j * 12, 8); }); }); y += 3 * 54 + 2; } else { const p = progress(x); head('Subjects, first and second term', 46 + p.length * 25); rect(M + 118, y - 4, 8, 8, '#a9bfc6'); text('Term 1', M + 130, y + 3, 8); rect(M + 172, y - 4, 8, 8, color); text('Term 2', M + 184, y + 3, 8); y += 12; p.forEach((q) => { const full = wid - 118 - 74; text(fit(plain(q.name), 9.5, 1, 112), M, y + 13, 9.5, { b: 1 }); rect(M + 118, y + 1, (q.was / 100) * full, 6, '#a9bfc6'); rect(M + 118, y + 8, (q.now / 100) * full, 9, color); text(`${q.was}%, now ${q.now}%`, W - M, y + 13, 9, { a: 'r', b: 1 }); y += 25; }); y += 6; }
  }
  if (on.att) { const at = attendance(x, calendar); const h = at.reduce((n, a) => n + a.here, 0); const all = at.reduce((n, a) => n + a.n, 0); head(`Attendance, April to October: ${h} of ${all} days`, 84); const w = wid / at.length; at.forEach((a, i) => { const bx = M + i * w; rect(bx, y, w - 8, 24, '#e3eaec'); const v = 24 * (a.here / a.n); rect(bx, y + 24 - v, w - 8, v, '#1b6e52'); text(`${a.m} ${a.here}/${a.n}`, bx + (w - 8) / 2, y + 37, 8, { a: 'c' }); }); y += 52; }
  if (on.wins) { head('Achievements and activities', 66); [['Achievement', e.win], ['Takes part in', e.join.join(', ')], ['Sport', e.sport]].forEach(([a, b]) => { text(a, M, y + 6, 9, { f: '#4b5a68' }); text(b, M + 90, y + 6, 9.5); y += 15; }); y += 8; }
  if (on.say) { head('What was said', 60); [['Class teacher', rec.teacher || 'No remark yet.'], [rec.who ? `${rec.who}, ${rec.rel.toLowerCase()}` : 'Parent or guardian', rec.parent || 'No remark yet.']].forEach(([a, b]) => { const n = wrap(plain(b), 9.5, 0, wid - 12).slice(0, 8).length; room(24 + n * 13); rect(M, y - 4, 3, 16 + n * 13, color); text(a, M + 12, y + 5, 9, { b: 1 }); y += 18 + k.para(b, M + 12, y + 18, wid - 12, 9.5, 8) + 4; }); y += 6; }
  if (on.topics && rec.topics.length) { head('Topics discussed', 44); y += k.para(rec.topics.join(', '), M, y + 6, wid, 9.5, 3) + 10; }
  if (on.act) { head('What we agreed to do', 60); const n = k.para(rec.act || 'Nothing to follow up.', M, y + 6, wid, 10, 6); y += n + 8; if (rec.act) { text(`Look again on ${day(rec.review)}. At home: ${e.home}`, M, y + 4, 9, { b: 1 }); y += 18; } y += 4; }
  if (on.sign) { room(56); const w = (wid - 24) / 3; ['Parent or guardian', 'Class teacher', 'Principal'].forEach((t, i) => { const bx = M + i * (w + 12); box(bx, y, w, 42, '#8a979e'); text(t, bx + w / 2, y + 54, 8.5, { a: 'c', f: '#4b5a68' }); }); y += 70; }
  const all = k.all; all.forEach((p, i) => { p.push({ k: 'r', x: M, y: H - 36, w: wid, h: 0.6, f: '#b9c6d1' }, { k: 't', s: 'Sample with a fictional student. Not a school record.', x: M, y: H - 23, z: 8, f: '#4b5a68' }, { k: 't', s: `Page ${i + 1} of ${all.length}`, x: W - M - 45, y: H - 23, z: 8, f: '#4b5a68' }); }); return { W, H, pages: all };
}
