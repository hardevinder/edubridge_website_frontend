import { heads, inst, ledger, personOf } from '../../data/certificates';

export const SAMPLE = 'SAMPLE — NOT AN OFFICIAL DOCUMENT';
export const TODAY = '25 December 2026';
export const money = (n) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const small = ',One,Two,Three,Four,Five,Six,Seven,Eight,Nine,Ten,Eleven,Twelve,Thirteen,Fourteen,Fifteen,Sixteen,Seventeen,Eighteen,Nineteen'.split(','); const tens = ',,Twenty,Thirty,Forty,Fifty,Sixty,Seventy,Eighty,Ninety'.split(',');
// Indian numbering: crore, lakh, thousand, hundred.
export function words(n) {
  if (!n) return 'Zero'; if (n < 20) return small[n]; if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ` ${small[n % 10]}` : '');
  for (const [d, u] of [[1e7, 'Crore'], [1e5, 'Lakh'], [1000, 'Thousand'], [100, 'Hundred']]) if (n >= d) return `${words(Math.floor(n / d))} ${u}${n % d ? ` ${words(n % d)}` : ''}`;
  return '';
}
export const rupees = (n) => `Rupees ${words(n)} Only`;

export const feeStart = { keys: ['tuition', 'annual', 'exam', 'computer'], names: {}, group: [], groupName: 'School charges', concession: false };
/* The rows that print. A head appears once: on its own line, or inside the group. Amounts always come from the ledger. */
export function feeRows(id, session, o = feeStart) {
  const l = ledger[id][session]; const rows = []; let g = null;
  for (const [k, n] of heads) {
    const [paid, off] = l[k]; if (!o.keys.includes(k) || (!paid && !off)) continue;
    if (o.group.includes(k)) { if (!g) { g = { key: 'group', name: o.groupName.trim() || 'Grouped fees', paid: 0, off: 0 }; rows.push(g); } g.paid += paid; g.off += off; } else rows.push({ key: k, name: (o.names[k] || '').trim() || n, paid, off });
  }
  return { rows, paid: rows.reduce((a, r) => a + r.paid, 0), off: rows.reduce((a, r) => a + r.off, 0) };
}
// A simple sample month: HRA 24%, transport allowance 1,800; provident fund 12% of basic up to 15,000; professional tax 200.
export function pay(p) {
  const earn = [['Basic pay', p.basic], ['House rent allowance', Math.round(p.basic * 0.24)], ['Transport allowance', 1800]]; const cut = [['Provident fund', Math.round(Math.min(p.basic, 15000) * 0.12)], ['Professional tax', 200]];
  const gross = earn.reduce((a, x) => a + x[1], 0); const less = cut.reduce((a, x) => a + x[1], 0); return { earn, cut, gross, less, net: gross - less };
}
export const base = (doc = 'bonafide', person = 'aarav', x = {}) => { const i = inst[personOf(person).at]; return { doc, person, session: '2026-27', name: i.name, address: i.address, more: i.more, p: i.p, s: i.s, logo: '', heading: '', look: 'classic', wide: doc === 'award', hide: ['contact', 'address'], fee: feeStart, ...x }; };
export const titles = { tc: 'Transfer Certificate', bonafide: 'Bonafide Certificate', fee: 'Fee Certificate', award: 'Certificate of Achievement', character: 'Character Certificate', migration: 'Migration Certificate', appointment: 'Letter of Appointment', relieving: 'Relieving Letter', salary: 'Salary Certificate', payslip: 'Payslip', duty: 'Invigilation Duty Order', responsibility: 'Letter of Responsibility' };
export const numbers = { tc: 'TC/0054', bonafide: 'BON/0211', fee: 'FC/0087', award: 'OD/0308', character: 'OD/0312', migration: 'CERT/0026', appointment: 'OD/0291', relieving: 'OD/0295', salary: 'OD/0299', payslip: 'PAY/1126', duty: 'DUTY/0143', responsibility: 'OD/0304' };
export const reach = (session) => (session === '2026-27' ? ['1 April 2026', TODAY] : ['1 April 2025', '31 March 2026']);
