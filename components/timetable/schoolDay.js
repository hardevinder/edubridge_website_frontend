// Sample school day used by the live timetable demos (illustrative data only).
export const periods = [
  { id: 1, name: 'P1', start: 480, end: 520 },
  { id: 2, name: 'P2', start: 520, end: 560 },
  { id: 3, name: 'P3', start: 560, end: 600 },
  { id: 'b', name: 'Break', start: 600, end: 620, rest: true },
  { id: 4, name: 'P4', start: 620, end: 660 },
  { id: 5, name: 'P5', start: 660, end: 700 },
  { id: 6, name: 'P6', start: 700, end: 740 },
  { id: 'l', name: 'Lunch', start: 740, end: 770, rest: true },
  { id: 7, name: 'P7', start: 770, end: 810 },
  { id: 8, name: 'P8', start: 810, end: 850 },
];

export const DAY_START = 480;
export const DAY_END = 850;

// [subject, teacher, substitute?] per teaching period, P1..P8. Ms. Kaur is on leave today.
export const classes = [
  { name: '6-A', cells: [['English', 'Ms. Rao'], ['Maths', 'Mr. Gill'], ['Science', 'Ms. Das'], ['Hindi', 'Mr. Khan'], ['Social', 'Ms. Bedi'], ['Games', 'Mr. Singh'], ['Maths', 'Mr. Gill'], ['Hindi', 'Mr. Khan']] },
  { name: '7-B', cells: [['Science', 'Ms. Das'], ['English', 'Ms. Rao'], ['Maths', 'Ms. Iyer'], ['Social', 'Ms. Bedi'], ['Punjabi', 'Mr. Khan'], ['Maths', 'Ms. Iyer'], ['Computer', 'Mr. Singh'], ['Science', 'Ms. Das']] },
  { name: '8-A', cells: [['Maths', 'Mr. Verma'], ['Science', 'Ms. Das'], ['English', 'Ms. Rao'], ['Computer', 'Mr. Singh'], ['English', 'Ms. Rao'], ['Maths', 'Ms. Kaur', 'Mr. Gill'], ['Social', 'Ms. Bedi'], ['Maths', 'Mr. Verma']] },
  { name: '8-B', cells: [['Hindi', 'Mr. Khan'], ['Social', 'Ms. Bedi'], ['Social', 'Ms. Bedi'], ['Maths', 'Ms. Kaur', 'Mr. Verma'], ['Science', 'Ms. Das'], ['English', 'Ms. Rao'], ['Punjabi', 'Mr. Khan'], ['English', 'Ms. Rao']] },
  { name: '9-A', cells: [['Computer', 'Mr. Singh'], ['Maths', 'Ms. Kaur', 'Ms. Iyer'], ['Hindi', 'Mr. Khan'], ['English', 'Ms. Rao'], ['Maths', 'Mr. Verma'], ['Social', 'Ms. Bedi'], ['Science Lab', 'Ms. Das'], ['Games', 'Mr. Singh']] },
  { name: '10-A', cells: [['Maths', 'Ms. Iyer'], ['Physics', 'Mr. Singh'], ['Computer', 'Mr. Singh'], ['Chemistry', 'Ms. Das'], ['Physics', 'Mr. Singh'], ['Hindi', 'Mr. Khan'], ['English', 'Ms. Rao'], ['Maths', 'Ms. Iyer']] },
];

export function clock(min) {
  const h = Math.floor(min / 60);
  const m = Math.floor(min % 60);
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export function currentSlot(min) {
  return periods.findIndex((p) => min >= p.start && min < p.end);
}

// Index of a teaching period inside a class's cells array (skips break and lunch).
export function teachingIndex(slot) {
  if (slot < 0 || periods[slot].rest) return -1;
  return periods.slice(0, slot).filter((p) => !p.rest).length;
}
