// Sample class used by the result analysis demos. Illustrative only, never customer data.
export const EXAMS = ['PT-1', 'PT-2', 'Half-Yearly'];
export const SUBJECTS = [
  { id: 'eng', name: 'English', teacher: 'Ms. Kaur' },
  { id: 'math', name: 'Maths', teacher: 'Mr. Sharma' },
  { id: 'sci', name: 'Science', teacher: 'Dr. Mehta' },
  { id: 'sst', name: 'Social Science', teacher: 'Ms. Arora' },
];

// percent per subject per exam: [eng, math, sci, sst]
export const STUDENTS = [
  { roll: 1, name: 'Aarav Sharma', m: { 'PT-1': [82, 74, 78, 80], 'PT-2': [85, 81, 84, 79], 'Half-Yearly': [88, 86, 89, 83] } },
  { roll: 2, name: 'Diya Patel', m: { 'PT-1': [94, 91, 95, 92], 'PT-2': [93, 95, 96, 90], 'Half-Yearly': [96, 97, 98, 94] } },
  { roll: 3, name: 'Kabir Singh', m: { 'PT-1': [68, 55, 61, 70], 'PT-2': [64, 48, 57, 66], 'Half-Yearly': [61, 39, 52, 63] } },
  { roll: 4, name: 'Meher Gill', m: { 'PT-1': [76, 62, 70, 74], 'PT-2': [79, 70, 75, 77], 'Half-Yearly': [83, 78, 80, 81] } },
  { roll: 5, name: 'Rohan Verma', m: { 'PT-1': [58, 44, 49, 61], 'PT-2': [60, 51, 55, 60], 'Half-Yearly': [63, 58, 61, 64] } },
  { roll: 6, name: 'Ananya Bansal', m: { 'PT-1': [88, 84, 86, 90], 'PT-2': [84, 79, 82, 86], 'Half-Yearly': [80, 72, 77, 82] } },
  { roll: 7, name: 'Ishaan Jain', m: { 'PT-1': [45, 32, 38, 50], 'PT-2': [48, 36, 41, 52], 'Half-Yearly': [52, 41, 46, 55] } },
  { roll: 8, name: 'Simran Kaur', m: { 'PT-1': [91, 87, 89, 93], 'PT-2': [92, 90, 91, 94], 'Half-Yearly': [94, 92, 93, 95] } },
  { roll: 9, name: 'Arjun Mehra', m: { 'PT-1': [72, 69, 66, 75], 'PT-2': [70, 63, 64, 71], 'Half-Yearly': [66, 57, 58, 68] } },
  { roll: 10, name: 'Navya Rao', m: { 'PT-1': [79, 81, 77, 76], 'PT-2': [82, 85, 80, 79], 'Half-Yearly': [86, 88, 84, 82] } },
  { roll: 11, name: 'Yuvraj Sidhu', m: { 'PT-1': [62, 58, 60, 65], 'PT-2': [61, 59, 63, 64], 'Half-Yearly': [64, 60, 62, 66] } },
  { roll: 12, name: 'Tanvi Arora', m: { 'PT-1': [85, 78, 83, 87], 'PT-2': [87, 83, 86, 88], 'Half-Yearly': [89, 85, 88, 90] } },
];

// Same bands as the ERP's Class Performance Analytics.
export const BANDS = [
  { label: '90–100%', min: 90, color: '#25b586' },
  { label: '75–89%', min: 75, color: '#3987f5' },
  { label: '60–74%', min: 60, color: '#e9b925' },
  { label: '40–59%', min: 40, color: '#ff9748' },
  { label: 'Below 40%', min: -1, color: '#ec5767' },
];

export const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
export const overall = (s, exam) => avg(s.m[exam]);
export const bandOf = (v) => BANDS.findIndex((b) => v >= b.min);
export const subjectAvg = (i, exam) => avg(STUDENTS.map((s) => s.m[exam][i]));
export const fmt = (v) => (Math.round(v * 10) / 10).toFixed(1);
