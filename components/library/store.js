import { START, books, members, seed } from '../../data/library';

// The demo library. Same rules as the ERP: a copy must be available to be issued, the due date is
// issue date + days, and the fine is days late x the rate set on that loan.
const DAY = 86400000;
export const addDays = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
export const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '-');
export const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
export const byAcc = Object.fromEntries(books.map((b) => [b.acc, b]));
export const bookOf = (barcode) => byAcc[barcode.slice(0, 8)];
export const memberById = Object.fromEntries(members.map((m) => [m.id, m]));

export function initial() {
  const copies = {};
  for (const b of books) for (let i = 1; i <= b.copies; i += 1) copies[`${b.acc}-${String(i).padStart(3, '0')}`] = 'available';
  copies['LIB-0106-003'] = 'damaged';
  copies['LIB-0108-003'] = 'reserved';
  const loans = seed.map(([barcode, member, issued, due, returned, rate, status], i) => {
    if (status !== 'returned') copies[barcode] = status;
    return { id: i + 1, barcode, who: memberById[member], issued, due, returned, rate, status, fine: 0 };
  });
  return { today: START, copies, loans, note: '', fresh: null };
}

export const lateDays = (loan, today) => (loan.status === 'issued' ? Math.max(0, daysBetween(loan.due, today)) : 0);
export const fineOf = (loan, today) => (loan.status === 'issued' ? lateDays(loan, today) * loan.rate : loan.fine);

export function reducer(st, a) {
  if (a.type === 'reset') return { ...initial(), note: 'The demo library is back to the start.' };
  if (a.type === 'days') return { ...st, today: addDays(st.today, a.n), fresh: null, note: `The date is now ${fmt(addDays(st.today, a.n))}.` };
  if (a.type === 'issue') {
    if (st.copies[a.barcode] !== 'available') return { ...st, note: 'That copy is not available for issue.' };
    const id = Math.max(0, ...st.loans.map((l) => l.id)) + 1;
    const due = addDays(st.today, a.days);
    return { ...st, fresh: id, copies: { ...st.copies, [a.barcode]: 'issued' }, loans: [{ id, barcode: a.barcode, who: a.who, issued: st.today, due, returned: null, rate: a.rate, status: 'issued', fine: 0 }, ...st.loans], note: `${bookOf(a.barcode).title} is issued to ${a.who.name}. Due back on ${fmt(due)}.` };
  }
  const loan = st.loans.find((l) => l.id === a.id);
  if (!loan || loan.status !== 'issued') return st;
  const fine = fineOf(loan, st.today);
  const lost = a.type === 'lost';
  return {
    ...st, fresh: loan.id, copies: { ...st.copies, [loan.barcode]: lost ? 'lost' : 'available' },
    // As in the ERP, marking a book lost does not add the running overdue fine.
    loans: st.loans.map((l) => (l === loan ? { ...l, status: lost ? 'lost' : 'returned', returned: lost ? null : st.today, fine: lost ? 0 : fine } : l)),
    note: lost ? `${bookOf(loan.barcode).title}, copy ${Number(loan.barcode.slice(-3))}, is marked lost and out of circulation.` : `${bookOf(loan.barcode).title} is back on the shelf.${fine ? ` Fine for late return: ${inr(fine)}.` : ' No fine.'}`,
  };
}

export function totals(st) {
  const c = Object.values(st.copies);
  const n = (s) => c.filter((x) => x === s).length;
  return { titles: books.length, copies: c.length, available: n('available'), issued: n('issued'), overdue: st.loans.filter((l) => lateDays(l, st.today) > 0).length, lost: n('lost') };
}

const has = (q, ...f) => f.join(' ').toLowerCase().includes(q.trim().toLowerCase());
export const findBooks = (q) => books.filter((b) => has(q, b.acc, b.title, b.author, b.category));
export const findCopies = (st, q) => Object.keys(st.copies).filter((k) => st.copies[k] === 'available' && has(q, k, bookOf(k).title, bookOf(k).author, bookOf(k).category));
export const findMembers = (type, q) => members.filter((m) => m.type === type && has(q, m.name, m.id));
export const findLoans = (st, q) => st.loans.filter((l) => has(q, l.who.name, l.who.id, bookOf(l.barcode).title, l.barcode));
