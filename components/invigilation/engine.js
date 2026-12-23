// Demo-only invigilator matching for the public page. Fictional people, no ERP connection.
//
// Follows the rules of the ERP's matcher (pits-backend examSeatingController.js):
//   - a teacher with an overlapping duty is never offered, and nobody gets two halls in one shift
//   - tier 0: teaches a class in the hall, and not the subject being examined
//   - tier 1: the class preference is relaxed
//   - tier 2: the own-subject rule is relaxed, only as a last resort
//   - most halls covered first, then the fewest relaxations, then the fewest past duties
// Leave checks are a planned ERP feature and are labelled that way wherever the demo shows them.

export const teachers = [
  { id: 't1', name: 'Ms. Rao', subject: 'English', dept: 'Languages', classes: ['9', '10'], past: 2 },
  { id: 't2', name: 'Mr. Khan', subject: 'Mathematics', dept: 'Science & Maths', classes: ['9', '10', '11'], past: 1 },
  { id: 't3', name: 'Ms. Dutta', subject: 'Physics', dept: 'Science & Maths', classes: ['11', '12'], past: 3 },
  { id: 't4', name: 'Mr. Joseph', subject: 'Chemistry', dept: 'Science & Maths', classes: ['11', '12'], past: 1 },
  { id: 't5', name: 'Ms. Nair', subject: 'Biology', dept: 'Science & Maths', classes: ['9', '11'], past: 4 },
  { id: 't6', name: 'Mr. Sethi', subject: 'History', dept: 'Humanities', classes: ['9', '10'], past: 2 },
  { id: 't7', name: 'Ms. Pillai', subject: 'Hindi', dept: 'Languages', classes: ['9', '10'], past: 5 },
  { id: 't8', name: 'Ms. Fernandes', subject: 'Computer Science', dept: 'Science & Maths', classes: ['10', '12'], past: 1 },
  { id: 't9', name: 'Mr. Reddy', subject: 'Geography', dept: 'Humanities', classes: ['9'], past: 0 },
  { id: 't10', name: 'Ms. Kapoor', subject: 'Economics', dept: 'Commerce', classes: ['11', '12'], past: 2 },
];

export const slots = [
  {
    id: 'maths', subject: 'Mathematics', day: 'Monday', time: '9:00 AM – 12:00 PM', report: '8:30 AM', busy: { t6: 'Practical exam duty, Lab 2, 9:30 AM' }, leave: ['t4'],
    halls: [
      { id: 'A', name: 'Examination Hall A', classes: ['9', '10'], students: 24, capacity: 30 },
      { id: 'B', name: 'Examination Hall B', classes: ['10', '11'], students: 28, capacity: 30 },
      { id: '204', name: 'Room 204', classes: ['11', '12'], students: 22, capacity: 24 },
      { id: '207', name: 'Room 207', classes: ['9', '12'], students: 20, capacity: 24 },
    ],
  },
  {
    id: 'physics', subject: 'Physics', day: 'Wednesday', time: '9:00 AM – 12:00 PM', report: '8:30 AM', busy: { t10: 'Commerce paper, Room 101, 9:00 AM' }, leave: ['t1'],
    halls: [
      { id: 'A', name: 'Examination Hall A', classes: ['11', '12'], students: 26, capacity: 30 },
      { id: '204', name: 'Room 204', classes: ['11'], students: 22, capacity: 24 },
      { id: '207', name: 'Room 207', classes: ['12'], students: 18, capacity: 24 },
    ],
  },
  {
    id: 'english', subject: 'English', day: 'Friday', time: '1:00 PM – 4:00 PM', report: '12:30 PM', busy: { t8: 'Computer lab practical, 1:30 PM' }, leave: ['t5'],
    halls: [
      { id: 'A', name: 'Examination Hall A', classes: ['9', '10'], students: 30, capacity: 30 },
      { id: 'B', name: 'Examination Hall B', classes: ['9', '11'], students: 27, capacity: 30 },
      { id: '204', name: 'Room 204', classes: ['10', '12'], students: 21, capacity: 24 },
      { id: '207', name: 'Room 207', classes: ['11', '12'], students: 19, capacity: 24 },
    ],
  },
];

export const defaultRules = { ownSubject: true, sameClass: true, fairness: true, leave: true };

// Every teacher for one hall: eligible ones ranked, blocked ones with the reason.
export function evaluate(slot, hall, rules = defaultRules, pool = teachers) {
  const eligible = [];
  const blocked = [];
  pool.forEach((t, order) => {
    if (slot.busy[t.id]) return blocked.push({ ...t, reason: `Overlapping duty: ${slot.busy[t.id]}` });
    if (rules.leave && slot.leave.includes(t.id)) return blocked.push({ ...t, reason: 'On approved leave that day' });
    const own = t.subject === slot.subject;
    const shared = t.classes.filter((c) => hall.classes.includes(c));
    const tier = rules.ownSubject && own ? 2 : rules.sameClass && !shared.length ? 1 : 0;
    const why = [
      own ? `Teaches ${slot.subject}, the paper being held` : `Teaches ${t.subject}, not ${slot.subject}`,
      shared.length ? `Knows Class ${shared.join(' and ')} in this hall` : 'Does not teach a class in this hall',
      `${t.past} earlier ${t.past === 1 ? 'duty' : 'duties'}`,
    ];
    return eligible.push({ ...t, tier, own, why, cost: tier * 1e6 * (tier === 2 ? 10 : 1) + (rules.fairness ? t.past * 100 : 0) + order });
  });
  eligible.sort((a, b) => a.cost - b.cost);
  return { eligible, blocked };
}

// Best one-teacher-per-hall plan: covers the most halls, then has the lowest total cost.
// The demo has at most four halls, so an exhaustive search over a short list is instant.
export function assign(slot, rules = defaultRules, pool = teachers) {
  const options = slot.halls.map((h) => evaluate(slot, h, rules, pool).eligible);
  let best = { covered: -1, cost: Infinity, picks: [] };
  const walk = (i, used, picks, covered, cost) => {
    if (i === options.length) {
      if (covered > best.covered || (covered === best.covered && cost < best.cost)) best = { covered, cost, picks: [...picks] };
      return;
    }
    options[i].forEach((c) => {
      if (!used.has(c.id)) walk(i + 1, new Set(used).add(c.id), [...picks, c.id], covered + 1, cost + c.cost);
    });
    walk(i + 1, used, [...picks, null], covered, cost);
  };
  walk(0, new Set(), [], 0, 0);
  return Object.fromEntries(slot.halls.map((h, i) => [h.id, best.picks[i]]));
}

// Problems in a plan, including changes the administrator made by hand.
export function findIssues(slot, plan) {
  const out = [];
  const seen = {};
  slot.halls.forEach((h) => {
    const t = teachers.find((x) => x.id === plan[h.id]);
    if (!t) return out.push({ hall: h.id, level: 'block', text: `${h.name} has no invigilator` });
    if (seen[t.id]) out.push({ hall: h.id, level: 'block', text: `${t.name} is already in ${seen[t.id]} for this shift` });
    seen[t.id] = h.name;
    if (slot.busy[t.id]) out.push({ hall: h.id, level: 'block', text: `${t.name} has an overlapping duty (${slot.busy[t.id]})` });
    if (slot.leave.includes(t.id)) out.push({ hall: h.id, level: 'warn', text: `${t.name} is on approved leave` });
    if (t.subject === slot.subject) out.push({ hall: h.id, level: 'warn', text: `${t.name} teaches ${slot.subject}, the paper being held` });
    return undefined;
  });
  return out;
}

const first = ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan', 'Isha', 'Vivaan', 'Anaya', 'Arjun', 'Sara', 'Neel', 'Tara', 'Dev', 'Riya', 'Yash', 'Naina'];
const last = ['S.', 'K.', 'M.', 'P.', 'D.', 'B.', 'J.'];

// Fictional students for a hall, alternating the hall's classes so neighbours differ.
export function hallStudents(hall) {
  return Array.from({ length: hall.students }, (_, i) => ({
    id: `${hall.id}-${i}`,
    cls: hall.classes[i % hall.classes.length],
    roll: Math.floor(i / hall.classes.length) + 1,
    name: `${first[(i * 5) % first.length]} ${last[i % last.length]}`,
    seat: `${String.fromCharCode(65 + Math.floor(i / 6))}-0${(i % 6) + 1}`,
  }));
}
