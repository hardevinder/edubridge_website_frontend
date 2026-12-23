// Sample questions for the /lms worksheet and question paper demos. Written by hand; no AI service is called.
// Worksheet bank: [type, level, question, answer]
export const worksheetBank = [
  { cls: 'Class 8', subject: 'Science', chapter: 'Photosynthesis', items: [
    ['mcq', 'easy', 'Which part of a leaf captures sunlight?\n(a) Stem  (b) Chlorophyll  (c) Root hair  (d) Petal', '(b) Chlorophyll'],
    ['mcq', 'medium', 'Which pair does a leaf take in?\n(a) Oxygen and glucose  (b) Water and carbon dioxide  (c) Starch and oxygen  (d) Salt and water', '(b) Water and carbon dioxide'],
    ['tf', 'easy', 'Photosynthesis needs light.', 'True'],
    ['tf', 'medium', 'A green leaf releases carbon dioxide as the product of photosynthesis.', 'False. It releases oxygen.'],
    ['blank', 'easy', 'Gases enter a leaf through tiny openings called ______.', 'stomata'],
    ['blank', 'medium', 'Carbon dioxide + water → ______ + oxygen', 'glucose'],
    ['short', 'easy', 'Name the four things a green leaf needs to make food.', 'Sunlight, water, carbon dioxide and chlorophyll'],
    ['short', 'hard', 'A potted plant is kept in a dark cupboard for two days. Why does its leaf fail the starch test?', 'Without light it cannot make food, and it uses up the starch it had stored.'],
    ['long', 'medium', 'Explain how water and carbon dioxide reach the leaf, and what the leaf makes from them.', 'Roots absorb water and the stem carries it. Carbon dioxide enters through stomata. The leaf uses light to make glucose and releases oxygen.'],
    ['long', 'hard', 'Plan a simple test to show that light is needed for photosynthesis. List the steps and the result you expect.', 'Destarch a plant, cover part of one leaf, keep it in light, then test with iodine. Only the uncovered part turns blue-black.'],
  ] },
  { cls: 'Class 10', subject: 'Mathematics', chapter: 'Quadratic equations', items: [
    ['mcq', 'easy', 'Which of these is a quadratic equation?\n(a) x + 5 = 0  (b) x² − 4 = 0  (c) x³ = 8  (d) 2x = 7', '(b) x² − 4 = 0'],
    ['mcq', 'medium', 'The roots of x² − 7x + 12 = 0 are\n(a) 3 and 4  (b) 2 and 6  (c) −3 and −4  (d) 1 and 12', '(a) 3 and 4'],
    ['tf', 'easy', 'x = 2 is a root of x² − 4 = 0.', 'True'],
    ['tf', 'medium', 'The equation x² + x + 1 = 0 has two different real roots.', 'False. The discriminant is −3.'],
    ['blank', 'easy', 'The standard form of a quadratic equation is ______ = 0, with a ≠ 0.', 'ax² + bx + c'],
    ['blank', 'medium', 'For x² − 6x + 9 = 0, the discriminant is ______.', '0'],
    ['short', 'easy', 'Solve x² − 5x + 6 = 0 by factorisation.', 'x = 2 or x = 3'],
    ['short', 'hard', 'Find k if x² + kx + 16 = 0 has equal roots.', 'k = 8 or k = −8'],
    ['long', 'medium', 'The product of two consecutive positive integers is 132. Find them.', 'n(n + 1) = 132 gives n = 11, so the integers are 11 and 12.'],
    ['long', 'hard', 'A rectangular park is 3 m longer than it is wide. Its area is 108 m². Find its length and width.', 'w(w + 3) = 108 gives w = 9, so it is 9 m wide and 12 m long.'],
  ] },
];
export const typeNames = { mcq: 'Multiple choice', tf: 'True or false', blank: 'Fill in the blank', short: 'Short answer', long: 'Long answer' };

// Paper bank: each chapter has five 1-mark, two 2-mark, two 3-mark and one 5-mark question. [level, text]
const E = 'Easy', A = 'Average', D = 'Difficult';
export const paperBank = {
  'Quadratic equations': {
    1: [[E, 'Write the discriminant of x² − 4x + 4 = 0.'], [E, 'Is x = 3 a root of x² − 9 = 0?'], [A, 'Find the sum of the roots of x² − 8x + 15 = 0.'], [A, 'How many real roots does x² + 4 = 0 have?'], [D, 'If one root of x² − px + 10 = 0 is 2, find p.']],
    2: [[E, 'Solve x² − 9x + 20 = 0 by factorisation.'], [A, 'Find k if kx² − 12x + 9 = 0 has equal roots.']],
    3: [[A, 'Solve 2x² − 7x + 3 = 0 using the quadratic formula.'], [D, 'The sum of a number and its reciprocal is 5/2. Find the number.']],
    5: [[D, 'A train covers 360 km at a uniform speed. If the speed were 5 km/h more, it would take 1 hour less. Find the speed of the train.']],
  },
  'Arithmetic progressions': {
    1: [[E, 'Find the common difference of 5, 9, 13, …'], [E, 'Write the next term of 21, 18, 15, …'], [A, 'Find the 10th term of 2, 7, 12, …'], [A, 'Which term of 3, 8, 13, … is 48?'], [D, 'If k, 2k − 1 and 2k + 1 are in AP, find k.']],
    2: [[E, 'Find the sum of the first 10 terms of 3, 5, 7, …'], [A, 'How many two-digit numbers are divisible by 3?']],
    3: [[A, 'The 3rd term of an AP is 12 and the 7th term is 24. Find the first term and the common difference.'], [D, 'Find the sum of all multiples of 7 between 1 and 100.']],
    5: [[D, 'A sum of ₹700 is given as seven prizes. Each prize is ₹20 less than the one before it. Find the value of each prize.']],
  },
  'Trigonometry': {
    1: [[E, 'Write the value of sin 30°.'], [E, 'Write the value of tan 45°.'], [A, 'If sin A = 3/5 and A is acute, find cos A.'], [A, 'Find the value of sin² 20° + cos² 20°.'], [D, 'If tan θ = 1 and θ is acute, find the value of 2 sin θ cos θ.']],
    2: [[E, 'Evaluate 2 tan² 45° + cos² 30° − sin² 60°.'], [A, 'If 15 cot A = 8 and A is acute, find sin A.']],
    3: [[A, 'Prove that (1 + tan² A)(1 − sin A)(1 + sin A) = 1.'], [D, 'If tan (A + B) = √3 and tan (A − B) = 1/√3, with A > B and A + B ≤ 90°, find A and B.']],
    5: [[D, 'From a point 30 m from the foot of a tower, the angle of elevation of the top is 30°. Find the height of the tower. If the observer moves 20 m closer, find the tangent of the new angle.']],
  },
};
// Marks → number of questions of each kind. Every row adds up to its total.
export const patterns = { 20: [[1, 5], [2, 2], [3, 2], [5, 1]], 40: [[1, 10], [2, 4], [3, 4], [5, 2]] };
const order = { easier: [E, A, D], balanced: null, harder: [D, A, E] };

// Take questions chapter by chapter so every chosen chapter is covered; `swap` moves one slot to the next free question.
export function buildPaper(chapters, total, level, swaps = {}) {
  return patterns[total].map(([marks, count], si) => {
    const rank = order[level];
    const lists = chapters.map((c) => { const l = paperBank[c][marks].map(([lv, text]) => ({ chapter: c, level: lv, text })); return rank ? l.sort((a, b) => rank.indexOf(a.level) - rank.indexOf(b.level)) : l; });
    const pool = [];
    for (let i = 0; i < 5; i += 1) lists.forEach((l) => l[i] && pool.push(l[i]));
    const spare = pool.slice(count);
    const items = pool.slice(0, count).map((q, i) => { const n = swaps[`${si}-${i}`]; return n && spare.length ? { ...q, ...(n % 2 ? spare[i % spare.length] : q) } : q; });
    return { name: 'ABCD'[si], marks, items, canSwap: spare.length >= count };
  });
}
