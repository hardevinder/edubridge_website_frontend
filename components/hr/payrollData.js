// Sample data for the HR & Payroll page. Formulas mirror the EduBridge payroll engine:
// working days = calendar days − Sundays − holidays; per-day gross = gross ÷ working days;
// LOP days = absent + 0.5 × half-day without pay + short leaves × short-leave fraction (default 0.25).

export const MONTH = 'April 2026';
export const WORKING_DAYS = 25; // 30 days − 4 Sundays − 1 holiday
export const SHORT_LEAVE_FRACTION = 0.25;

export const employees = [
  { name: 'Anita Verma', role: 'PGT Physics', gross: 62000, lop: 0, ded: 3900 },
  { name: 'Rahul Mehta', role: 'TGT Mathematics', gross: 48000, lop: 1, ded: 2700 },
  { name: 'Sunita Rao', role: 'Primary Teacher', gross: 36000, lop: 0.5, ded: 2000 },
  { name: 'Imran Khan', role: 'Accountant', gross: 34000, lop: 0, ded: 2000 },
  { name: 'Gurpreet Singh', role: 'Bus Driver', gross: 18000, lop: 2, ded: 1415 },
  { name: 'Meena Joshi', role: 'Lab Assistant', gross: 21000, lop: 0.25, ded: 1758 },
];

export const round = (n) => Math.round(n);
export const perDay = (gross) => gross / WORKING_DAYS;
export const netOf = (e) => round(e.gross - perDay(e.gross) * e.lop - e.ded);
export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

// One sample salary structure (components stored per employee in EduBridge).
export const structure = {
  earnings: [
    ['Basic salary', 25000],
    ['HRA', 10000],
    ['Conveyance allowance', 1600],
    ['Medical allowance', 1250],
    ['Special allowance', 10150],
  ],
  deductions: [
    ['PF (employee)', 1800],
    ['Professional tax', 200],
    ['TDS', 700],
  ],
};
