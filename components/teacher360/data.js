// Sample data for the Teacher 360° page. Components, default weights and the scoring rule mirror
// the EduBridge teacher performance engine (teacherPerformanceScoring.service.js):
// final score = Σ(score × weight) ÷ Σ(weight) over applicable, enabled components.

export const teacher = { name: 'Simran Kaur', initials: 'SK', role: 'PGT Physics', extra: 'Class teacher · 10 - A', dept: 'Science department' };

export const components = [
  { code: 'ATTENDANCE', label: 'Attendance', weight: 15, score: 96, reasons: ['23 of 24 expected days present.', '1 approved leave day excluded from scoring.'] },
  { code: 'DIARY', label: 'Diary Compliance', weight: 10, score: 88, reasons: ['Diary posted for 44 of 50 expected class-subject days.'] },
  { code: 'LESSON_PLAN', label: 'Lesson Planning', weight: 15, score: 92, reasons: ['11 of 12 expected weekly class-subject plans credited.'] },
  { code: 'SYLLABUS', label: 'Syllabus Progress', weight: 15, score: 81, reasons: ['17 of 21 syllabus items due by now are completed.'] },
  { code: 'ASSESSMENT', label: 'Assessments & Results', weight: 15, score: 100, reasons: ['4 assessments due; all 4 evaluated or published on time.'] },
  { code: 'STUDENT_PROGRESS', label: 'Teaching Result & Student Growth', weight: 15, score: 78, reasons: ['3 class/section/subject groups show +4.2 percentage points of weighted learning growth.'] },
  { code: 'SUBSTITUTION', label: 'Substitution Duties', weight: 5, score: 100, reasons: ['6 substitutions assigned; 6 completed.'] },
  { code: 'DUTY', label: 'Other Duties', weight: 5, score: 90, reasons: ['Average of 2 approved duty ratings.'] },
  { code: 'ACHIEVEMENT', label: 'Achievements & Contribution', weight: 5, score: null, reasons: ['No approved achievement/contribution rating was recorded, so this part is not counted.'] },
];

export function finalScore(rows) {
  let weighted = 0;
  let total = 0;
  rows.forEach((c) => {
    if (c.score == null || c.weight <= 0) return;
    weighted += c.score * c.weight;
    total += c.weight;
  });
  return total ? weighted / total : 0;
}

// Management overview: for support and appraisal review, not a public leaderboard.
export const team = [
  { name: 'Simran Kaur', role: 'PGT Physics', score: 89.8, teaching: 78.0, growth: 4.2, pass: 96.4, coverage: 95, support: 'Teaching Result & Student Growth' },
  { name: 'Rahul Mehta', role: 'TGT Mathematics', score: 84.1, teaching: 74.5, growth: 2.8, pass: 91.2, coverage: 100, support: 'Syllabus Progress' },
  { name: 'Anita Verma', role: 'PGT Chemistry', score: 91.3, teaching: 82.6, growth: 5.1, pass: 98.0, coverage: 94, support: 'Diary Compliance' },
  { name: 'Kabir Nair', role: 'TGT English', score: 76.8, teaching: 70.2, growth: -1.4, pass: 88.5, coverage: 89, support: 'Lesson Planning' },
];
