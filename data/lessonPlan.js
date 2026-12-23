// Content for /ai-lesson-plan-generator-school.
//
// Feature status was checked on 2026-12-23 against the EduBridge ERP code (lesson plan, syllabus breakup,
// department and assessment modules, the web screens and the staff app). Keep it in step with the code:
//   live    = working in the ERP or staff app today
//   setup   = built into the ERP engine, but not on every school's screen; switched on during setup
//   planned = not released; shown as a concept and never as a current feature
// Schools, people, numbers and lesson content below are samples.

export const definition = [
  'An AI lesson plan generator drafts a structured lesson plan from a few details, such as the class, subject and topic. The teacher then edits the draft and decides what to use.',
  'EduBridge does this inside a school ERP and LMS. The teacher picks a unit from the school’s approved syllabus breakup, and AI drafts the objectives, teaching method, activities, resources, assessment plan, homework, remedial support and enrichment. The finished plan stays linked to that syllabus unit, so progress can be followed after the lesson is taught.',
];
export const quickFacts = [
  ['Who uses it', 'Teachers write the plans. Coordinators, HODs and principals follow the progress.'],
  ['What AI needs', 'Class, subject, week and topic. A syllabus unit, sections and term can be added.'],
  ['Where it runs', 'In a web browser, and in the EduBridge staff app on Android and iOS.'],
  ['What stays with the teacher', 'Every word. A plan can be edited, hidden from students or deleted at any time.'],
];

// ---- Demo lessons. goals = [objective, outcome, question, answer] --------------
export const lessons = [
  {
    id: 'needs', cls: 'Class 8', section: 'A', subject: 'Science', chapter: 'Photosynthesis', topic: 'What a plant needs to make food', month: 'July', periods: 2,
    intro: 'A plant never eats lunch, yet it keeps growing. Students start with that puzzle and work out what the leaf takes in, what it makes and what it gives out.',
    before: ['Parts of a plant and what each one does', 'Plants, animals and people need energy to live', 'Air is a mixture that includes carbon dioxide and oxygen'],
    goals: [
      ['Name the four things a green leaf needs for photosynthesis', 'Lists sunlight, water, carbon dioxide and chlorophyll without help', 'Which four things does a green leaf need to make food?', 'Sunlight, water, carbon dioxide and chlorophyll.'],
      ['Explain what the leaf makes and what it releases', 'Describes glucose as the food made and oxygen as the gas released', 'A leaf makes food at noon. What does it make, and which gas does it release?', 'It makes glucose, stored mostly as starch, and releases oxygen.'],
      ['Write the word equation for photosynthesis', 'Writes the equation with inputs and products on the correct sides', 'Complete: carbon dioxide + water → ______ + ______', 'Glucose + oxygen, in the presence of sunlight and chlorophyll.'],
    ],
    methods: {
      activity: ['Build the leaf factory', 'Groups of five get cards for sunlight, water, carbon dioxide, chlorophyll, glucose and oxygen. They place each card at the factory gate, inside it or at the exit, then defend one choice to the next group.'],
      inquiry: ['What if one thing is missing?', 'Each group is given a plant with one missing need: no light, no water or no carbon dioxide. They predict what happens after a week and give a reason before the class compares answers.'],
      direct: ['Draw it with me', 'The teacher builds a labelled leaf diagram on the board one arrow at a time. Students copy each step and say what the arrow stands for before the next one is drawn.'],
    },
    aids: ['A potted plant or a fresh leaf for each group', 'Labelled leaf diagram', 'Set of six process cards', 'Textbook chapter'],
    recap: 'Cover the board. One student names an input, the next names where it comes from, and a third says what it helps to make.',
    homework: 'Look at two plants at home, one in bright light and one in shade. Draw a leaf from each and write three sentences on any difference you can see.',
    support: 'Give a half-filled diagram with the first letter of each label. Let students say the equation aloud before writing it.',
    stretch: 'Ask why most leaves are flat and thin, and how a cactus manages with hardly any leaves.',
  },
  {
    id: 'starch', cls: 'Class 8', section: 'A', subject: 'Science', chapter: 'Photosynthesis', topic: 'Testing a leaf for starch', month: 'July', periods: 2,
    intro: 'If leaves make food, there should be proof inside them. Students follow the iodine test and use the colour change as evidence.',
    before: ['What a plant needs to make food', 'A leaf stores much of its food as starch', 'Lab safety rules for heat and chemicals'],
    goals: [
      ['Describe the steps of the starch test in order', 'Puts the five steps in the correct order and gives a reason for each', 'Why is the leaf boiled in water before the other steps?', 'To soften it and stop the reactions going on in its cells.'],
      ['Explain what a blue-black colour shows', 'Links the blue-black colour to the presence of starch', 'Iodine turns a leaf blue-black. What does that tell you?', 'Starch is present, so the leaf has been making food.'],
      ['Compare a leaf kept in light with one kept in the dark', 'Uses the two results to say that light is needed', 'A leaf kept in the dark for two days stays brown with iodine. What can you conclude?', 'It has no starch, so light is needed to make food.'],
    ],
    methods: {
      activity: ['Order the evidence', 'The teacher demonstrates the test at the front. Pairs then arrange photo cards of the five steps and write one reason beside each card.'],
      inquiry: ['Light leaf, dark leaf', 'Students see the two leaves before the test and predict each colour. After the teacher’s demonstration they check the prediction and explain any surprise.'],
      direct: ['Guided demonstration', 'The teacher carries out each step and stops to ask what will happen next. Students fill in an observation table as they watch.'],
    },
    aids: ['Two leaves, one kept in the dark for 48 hours', 'Water bath, alcohol and iodine solution, handled by the teacher', 'Safety goggles', 'Observation table'],
    recap: 'Hold up each step card in the wrong order. Students correct it and give the reason in one sentence.',
    homework: 'Write the test as a six-line recipe for a younger student. Underline the step that must only be done by an adult.',
    support: 'Provide the observation table with the step names already filled in.',
    stretch: 'A leaf that is part green and part white is tested. Predict the pattern and explain it.',
  },
  {
    id: 'factor', cls: 'Class 10', section: 'B', subject: 'Mathematics', chapter: 'Quadratic Equations', topic: 'Solving by factorisation', month: 'August', periods: 3,
    intro: 'A garden is 3 m longer than it is wide and covers 40 square metres. How wide is it? The question gives a quadratic equation, and factorisation gives the answer.',
    before: ['Factorising expressions such as x² + 5x + 6', 'If a product is zero, at least one factor is zero', 'Writing an equation from a word problem'],
    goals: [
      ['Write a quadratic equation in the form ax² + bx + c = 0', 'Rearranges an equation correctly before solving', 'Write x(x + 3) = 40 in standard form.', 'x² + 3x − 40 = 0'],
      ['Solve a quadratic equation by splitting the middle term', 'Finds both roots and shows each step', 'Solve x² − 5x + 6 = 0.', '(x − 2)(x − 3) = 0, so x = 2 or x = 3.'],
      ['Decide which root makes sense in a real problem', 'Rejects a root with a reason, such as a negative length', 'The garden equation gives x = 5 or x = −8. Which is the width, and why?', '5 m. A width cannot be negative.'],
    ],
    methods: {
      activity: ['Root relay', 'Teams of four solve one equation together. Each student does one step: standard form, split, factorise, roots. The team checks by substituting before taking the next card.'],
      inquiry: ['Find the garden', 'Pairs try widths by guessing and record the area each time. They then compare their table with the equation and see why two answers appear.'],
      direct: ['Worked, shared, alone', 'The teacher solves one equation fully, solves the second with the class naming each step, and sets the third for students to try alone.'],
    },
    aids: ['Equation cards at three levels', 'Graph paper', 'Textbook exercise', 'Board and markers'],
    recap: 'Students write the four steps from memory, then swap and correct a partner’s list.',
    homework: 'Solve six equations: two that factorise at once, two that need rearranging and two from word problems. State which root you reject, and why.',
    support: 'Give a table of factor pairs next to each question, and begin with equations where a = 1.',
    stretch: 'Write a word problem whose equation has the roots 4 and −7, then swap with a partner.',
  },
  {
    id: 'disc', cls: 'Class 10', section: 'B', subject: 'Mathematics', chapter: 'Quadratic Equations', topic: 'Discriminant and nature of roots', month: 'August', periods: 2,
    intro: 'Some quadratic equations have two answers, some have one and some have none among real numbers. A single number tells you which, before you solve anything.',
    before: ['The quadratic formula', 'Square roots of positive numbers and zero', 'Reading a, b and c from an equation'],
    goals: [
      ['Calculate the discriminant b² − 4ac', 'Finds the discriminant with correct signs', 'Find the discriminant of 2x² − 4x + 3 = 0.', '16 − 24 = −8'],
      ['Use the discriminant to describe the roots', 'States two, one repeated or no real roots, with a reason', 'What kind of roots does x² − 6x + 9 = 0 have?', 'The discriminant is 0, so the roots are real and equal.'],
      ['Find an unknown coefficient from the nature of the roots', 'Sets up and solves the condition for equal roots', 'For which values of k does x² + kx + 16 = 0 have equal roots?', 'k² = 64, so k = 8 or k = −8.'],
    ],
    methods: {
      activity: ['Sort the equations', 'Groups sort twelve equation cards into three trays: two real roots, equal roots and no real roots. They may calculate only the discriminant.'],
      inquiry: ['Where does the graph cross?', 'Students look at three graphs and count how often each meets the x-axis. They calculate the discriminant for each and write the rule themselves.'],
      direct: ['Three cases on the board', 'The teacher works one example of each case side by side. Students add a fourth example to every column.'],
    },
    aids: ['Twelve equation cards', 'Three printed parabola graphs', 'Textbook exercise', 'Calculator, if your school allows it'],
    recap: 'Call out a discriminant value. Students show two, one or no fingers for the number of real roots.',
    homework: 'Find the nature of the roots for eight equations. Solve only the ones that have real roots.',
    support: 'Use a frame with boxes for a, b and c so that signs are copied before calculating.',
    stretch: 'Explain, without solving, why x² + 1 = 0 has no real roots. Use both the discriminant and the graph.',
  },
  {
    id: 'fayol', cls: 'Class 12', section: 'Commerce', subject: 'Business Studies', chapter: 'Principles of Management', topic: 'Fayol’s principles in practice', month: 'May', periods: 3,
    intro: 'Two managers give the same employee opposite instructions on the same morning. Students decide what went wrong and meet Fayol’s principles as answers to real problems.',
    before: ['Meaning and functions of management', 'Levels of management', 'Difference between authority and responsibility'],
    goals: [
      ['Explain five of Fayol’s principles in your own words', 'Explains each principle in a sentence without quoting the textbook', 'Explain unity of command in one sentence.', 'Each employee should receive orders from, and answer to, only one superior.'],
      ['Tell unity of command and unity of direction apart', 'Gives one correct example of each', 'One plan and one head for all advertising work. Which principle is this?', 'Unity of direction.'],
      ['Identify the principle that applies in a short case', 'Names the principle and quotes the line that shows it', 'A factory gives every tool a fixed place. Which principle does it follow?', 'Order: a place for everything, and everything in its place.'],
    ],
    methods: {
      activity: ['The confused canteen', 'Groups act a two-minute scene in which a school canteen breaks one principle. The class names the principle and suggests the fix.'],
      inquiry: ['Case detectives', 'Pairs read four short cases, underline the evidence and match a principle to each. They compare answers with another pair and settle any difference.'],
      direct: ['Principle, example, mistake', 'For each principle the teacher gives the meaning, one good example and one common mistake. Students complete a three-column table.'],
    },
    aids: ['Four printed case slips', 'Three-column note sheet', 'Textbook chapter', 'Board for the class table'],
    recap: 'Each student writes one principle on a slip. A partner explains it without using any word from its name.',
    homework: 'Visit or recall a local shop. Describe two principles you can see at work and one that is missing, with a reason for each.',
    support: 'Provide a word bank and work with three principles before adding the other two.',
    stretch: 'Find a case where centralisation would be a better choice than decentralisation, and defend it.',
  },
  {
    id: 'taylor', cls: 'Class 12', section: 'Commerce', subject: 'Business Studies', chapter: 'Principles of Management', topic: 'Taylor’s scientific management', month: 'May', periods: 2,
    intro: 'How long should it take to pack a lunch box? Students time the job, improve the method and see what Taylor was trying to do in factories.',
    before: ['Nature of management principles', 'Fayol’s principles', 'Meaning of productivity'],
    goals: [
      ['Explain what scientific management means', 'Contrasts a studied method with a rule of thumb', 'What does “science, not rule of thumb” mean?', 'Find the best method by study and measurement, not by habit or guesswork.'],
      ['Describe time study and motion study', 'States the purpose of each technique correctly', 'Which technique looks for unnecessary movements in a job?', 'Motion study.'],
      ['Compare the work of Taylor and Fayol', 'Gives two correct points of difference', 'Whose ideas began on the shop floor, and whose with top management?', 'Taylor’s on the shop floor, Fayol’s with top management.'],
    ],
    methods: {
      activity: ['Time the lunch box', 'Groups pack a lunch box three times while one student records the time and movements. They remove one wasted movement and test again.'],
      inquiry: ['Two workshops, one order', 'Students compare two descriptions of the same job done by habit and by study. They list what changed and who gained from it.'],
      direct: ['Technique by technique', 'The teacher explains each technique with a school example, then students match six situations to the right technique.'],
    },
    aids: ['Stopwatch or phone timer', 'Lunch box and six items for each group', 'Comparison table', 'Textbook chapter'],
    recap: 'The class builds a two-column table of Taylor and Fayol, one point per student.',
    homework: 'Choose a daily task at home. Record the time and steps, suggest one improvement and write what you would measure to prove it.',
    support: 'Give the comparison table with one column already complete.',
    stretch: 'Write a short argument on whether piece wages would be fair in a hospital.',
  },
];

export const methods = [['activity', 'Activity-based'], ['inquiry', 'Inquiry-led'], ['direct', 'Direct teaching with discussion']];
export const durations = [35, 40, 45, 60];
export const reflection = ['Which objective did most students reach?', 'Who needs another try, and with what?', 'What would I change next time?'];
export const planTabs = [['plan', 'Lesson Plan'], ['activities', 'Classroom Activities'], ['assessment', 'Assessment'], ['homework', 'Homework'], ['outcomes', 'Learning Outcomes']];

// Minutes for one period. Rounded parts always add up to the chosen duration.
export function timePlan(total) {
  const parts = [['Starter and link to last lesson', 0.12], ['Teach the idea', 0.28], ['Main activity', 0.34], ['Check understanding', 0.16]].map(([n, k]) => [n, Math.round(total * k)]);
  return [...parts, ['Recap and homework', total - parts.reduce((a, p) => a + p[1], 0)]];
}

// ---- From study material -------------------------------------------------------
export const materialSteps = [
  ['Learning material', 'The teacher picks the class, subject and syllabus topic, then adds a chapter PDF or a clear photo of the pages.', 'Chapter 5.pdf added'],
  ['AI-assisted analysis', 'AI reads the pages and keeps to the chosen topic, even when the chapter covers more.', 'Reading for “What a plant needs to make food”'],
  ['Structured lesson plan', 'Objectives, method, activities, resources, assessment, homework and support are filled in as a draft.', '12 fields drafted, nothing saved yet'],
  ['Teacher review', 'The teacher corrects, removes and adds. Anything AI was unsure about is listed as a warning.', 'Homework rewritten by the teacher'],
  ['Academic planning', 'The teacher saves the plan. It stays linked to its class, week and syllabus unit.', 'Saved for Class 8 A, 13 to 18 July'],
];
export const materialFeatures = [
  ['Draft from a syllabus topic', 'live', 'Choose a unit, topic and week. No file is needed.'],
  ['Add your own instructions by editing', 'live', 'Change any field, then save. You can also ask AI for a fresh draft with a new topic or subtopic.'],
  ['Draft from a chapter PDF or page photos', 'setup', 'PDF, JPG, PNG or WEBP up to 25 MB. The same material can also produce a short learning guide for students.'],
  ['Import a plan you have already written', 'setup', 'Reads typed or handwritten plans in English, Hindi and Punjabi into the form. Unclear handwriting is flagged for checking.'],
  ['Read a syllabus file into a syllabus breakup', 'live', 'Upload a PDF, scan or photo of the syllabus. AI prepares units, topics and periods for you to check.'],
];

// ---- Features, grouped by the job they do -------------------------------------
export const featureGroups = [
  { id: 'write', title: 'Write the plan', text: 'Start from an AI draft or from a blank page. Both use the same form.', items: [
    ['AI-assisted lesson plan generation', 'live', 'Drafts objectives, method, teaching aids, activities, resources, evaluation, homework, remedial and enrichment work.'],
    ['Manual lesson plan creation', 'live', 'Every field can be typed by hand. AI is optional.'],
    ['Learning objectives and teaching method', 'live', 'Separate fields, so a reviewer can find them at once.'],
    ['Remedial and enrichment planning', 'live', 'Two fields for students who need support and students who are ready for more.'],
  ] },
  { id: 'place', title: 'Place it in the year', text: 'A plan belongs to a class, a week and a syllabus unit. It is not a loose document.', items: [
    ['Class, section, subject, term and session', 'live', 'Teachers see the classes and subjects assigned to them. One plan can cover several sections.'],
    ['Unit, topic and subtopic from the syllabus', 'live', 'Picked from the school’s approved syllabus breakup.'],
    ['Planned periods', 'live', 'AI suggests how many periods a topic needs. The teacher sets the number.'],
    ['Completion: planned, partial or completed', 'live', 'Updated by the teacher after the lesson. It feeds syllabus tracking.'],
  ] },
  { id: 'check', title: 'Check the learning', text: 'Each lesson plan can carry its own short test, which EduBridge calls a lesson plan evaluation.', items: [
    ['AI questions from the lesson topic', 'live', 'Objective, subjective or mixed, at easy, medium or hard level, in English, Hindi or Punjabi.'],
    ['Marks, pass or fail and class analytics', 'live', 'Enter marks once to see the spread for the class.'],
    ['AI-suggested remarks for students', 'live', 'Drafted from the marks. The teacher edits them before saving.'],
    ['Printable question paper and result sheet', 'live', 'Download both as PDF.'],
  ] },
  { id: 'share', title: 'Share and find it again', text: 'Plans stay on record for the session.', items: [
    ['Publish to students', 'live', 'Students see published plans for their own class. Hide a plan again at any time.'],
    ['School-branded PDF', 'live', 'Download or print any plan with your school’s name and logo.'],
    ['Past plans by class, subject and term', 'live', 'Open an earlier plan to read or edit it.'],
    ['Create and edit from the staff app', 'live', 'Generate, review, save and publish from a phone.'],
  ] },
];
export const notBuiltIn = 'Not built in today: Bloom’s Taxonomy or competency tags, ready-made plan templates, one-click copying of an old plan, and AI drafts in languages other than English. Teachers can write a Bloom’s level or a competency code into the objectives, and can type plans in any language.';

// ---- Syllabus tracker. evidence = [lesson taught, worksheet, test, class average] ----
export const mastery = 60;
export const syllabusUnits = [
  { id: 'u1', unit: 'Crop production', month: 'April', periods: 8, ev: [1, 1, 1, 74] },
  { id: 'u2', unit: 'Microorganisms', month: 'May', periods: 7, ev: [1, 1, 1, 52] },
  { id: 'u3', unit: 'Photosynthesis', month: 'July', periods: 6, ev: [1, 0, 0, null] },
  { id: 'u4', unit: 'Combustion and flame', month: 'August', periods: 7, ev: [0, 0, 0, null] },
];
export const yearFlow = [
  ['Academic calendar', 'Session, terms and holidays'], ['Syllabus breakup', 'Units, topics, periods and months'], ['Topic for the week', 'Picked from the approved breakup'], ['AI-assisted plan', 'A first draft in the form'],
  ['Teacher review', 'Edited and saved'], ['Teaching', 'Marked planned, partial or completed'], ['Assessment', 'Worksheet and test on the same unit'], ['Progress', 'Seen by unit, class and subject'],
];
export const standaloneCompare = [
  ['Topic', 'You type it each time', 'You pick it from your school’s syllabus'],
  ['Class and subject', 'The tool does not know them', 'Already assigned to the teacher'],
  ['After the draft', 'Copy, paste and file it yourself', 'Saved against the class, week and unit'],
  ['After the lesson', 'Nothing more happens', 'Completion, worksheets and tests build the progress picture'],
  ['For the coordinator', 'A folder of documents to collect', 'Progress by class, subject and teacher'],
];

// ---- Leadership ----------------------------------------------------------------
export const tracker = [
  ['Class 8', 'Science', 'Ms. Rao', 5, 12, 9, 6, 71], ['Class 8', 'Mathematics', 'Mr. Bedi', 7, 14, 11, 8, 68], ['Class 9', 'Science', 'Ms. Rao', 4, 13, 7, 5, 64],
  ['Class 10', 'Mathematics', 'Ms. Iyer', 8, 14, 12, 9, 73], ['Class 10', 'English', 'Mr. Khan', 3, 11, 5, 3, 66],
];
export const approvalQueue = [
  { id: 'a1', title: 'Class 7, Hindi', who: 'Ms. Gill', info: '14 units, 126 periods, full year' },
  { id: 'a2', title: 'Class 9, Social Science', who: 'Mr. Khan', info: '18 units, 132 periods, full year' },
  { id: 'a3', title: 'Class 12, Business Studies', who: 'Ms. Dutta', info: '7 units, 64 periods, term 1' },
];
export const department = [['Ms. Rao', 'Class 8, 9', 18, 11, 2], ['Mr. Bedi', 'Class 8', 14, 12, 1], ['Ms. Iyer', 'Class 10', 16, 13, 2], ['Mr. Sahni', 'Class 6, 7', 9, 5, 2]];
export const askAi = [
  ['Show lesson plans for Class 8 Science', 'Found 18 lesson plans for Class 8 in Science: 15 submitted and 3 draft.', ['What a plant needs to make food, Ms. Rao, 13 to 18 July', 'Testing a leaf for starch, Ms. Rao, 20 to 25 July']],
  ['Which lesson plans are still drafts?', 'Found 9 draft lesson plans across the school.', ['Solving by factorisation, Ms. Iyer, Class 10', 'Fayol’s principles in practice, Ms. Dutta, Class 12']],
];
export const leadershipFeatures = [
  ['Syllabus completion by class, subject and teacher', 'live', 'Coordinators, principals and administrators, on the web.'],
  ['Approve or return a syllabus breakup with a reason', 'live', 'On the web and in the staff app.'],
  ['Department view of plans, completions and breakups', 'live', 'For HODs, teacher by teacher, on the web and in the app.'],
  ['Weekly plans and syllabus progress in teacher performance', 'live', 'Counted as two parts of a wider monthly picture. Your school sets the weightage.'],
  ['Approve or return a single lesson plan with comments', 'planned', 'Today a plan carries a status (draft, submitted, approved, returned) that its teacher sets. A reviewer’s screen is not released.'],
  ['Planned against actual periods', 'planned', 'Planned periods are recorded now. Actual periods are not yet on the form.'],
];

// ---- Improve a plan (concept). [criterion, before, after, why] ------------------
export const improvements = [
  ['Clear objectives', 'Students will know about photosynthesis.', 'Students can name the four things a leaf needs to make food.', '“Know about” cannot be checked. A verb you can observe can.'],
  ['Relevance to the topic', 'Start with the history of botany.', 'Start with a question: how does a plant grow without eating?', 'The opening should lead straight to today’s topic.'],
  ['Teaching method', 'Explain the chapter.', 'Explain with a leaf diagram drawn step by step.', 'Name the method so that a substitute could follow it.'],
  ['Class engagement', 'Students listen and copy notes.', 'Groups sort six process cards and defend one choice.', 'Everyone has something to do and to say.'],
  ['Time', 'Activity: remaining time.', 'Activity: 14 minutes. Recap: 4 minutes.', 'An open-ended slot often swallows the recap.'],
  ['Assessment match', 'Ask questions from the exercise.', 'Ask: which four things does a leaf need?', 'The question now tests the objective above.'],
  ['Learning outcome', 'Chapter completed.', 'Students write the word equation without help.', 'It describes what students can do, not what was covered.'],
  ['Room to improve', 'No support planned.', 'Half-filled diagram for students who need it.', 'A small support step keeps more students with you.'],
];

export const ecosystem = [
  ['Classroom activities', 'live', 'Drafted inside the plan itself.', '#demo', 'See them in the demo'],
  ['Worksheets', 'live', 'Create practice on the same syllabus unit.', '/ai-worksheet-generator-school', 'AI worksheet generator'],
  ['Question papers', 'live', 'Set papers by chapter, marks and difficulty.', '/ai-question-paper-generator-school', 'AI question paper generator'],
  ['Assignments', 'live', 'Set work for the class and track submissions.', '/modules/assignments', 'Assignments and homework'],
  ['Learning resources', 'live', 'List materials in the plan and share study material in the LMS.', '/lms', 'AI-powered LMS'],
  ['Smart assessments', 'live', 'Test the unit online or on paper, with AI-suggested marks to review.', '/ai-assessment-evaluation-school', 'AI assessment and evaluation'],
  ['Student performance', 'live', 'Test results show how well each unit was understood.', '/exam-result-analysis-software', 'Student performance analysis'],
];

export const roles = [
  { id: 'teacher', label: 'Teacher', head: 'Spend Sunday evening on something else', where: 'Web and staff app', does: ['Draft a plan with AI or write it by hand', 'Plan activities, aids, homework and extra support', 'Create a short test from the plan and record marks', 'Publish a plan to students and mark it completed'], next: ['This week', [['Class 8 A, Science', 'Completed'], ['Class 9 B, Science', 'Planned'], ['Class 8 B, Science', 'Partial']]] },
  { id: 'coordinator', label: 'Academic Coordinator', head: 'See which class is behind, and by how much', where: 'Web. Syllabus approvals also in the staff app', does: ['Assign syllabus teachers to classes and subjects', 'Approve a syllabus breakup, or return it with a reason', 'Follow completion by class, subject and unit', 'See worksheets, tests and class averages behind each unit'], next: ['Needs a look', [['Class 10 English', '3 of 11 units'], ['Class 7 Hindi breakup', 'To approve'], ['Microorganisms, Class 8', 'Average 52%']]] },
  { id: 'hod', label: 'Head of Department', head: 'Know what each teacher in the department is teaching', where: 'Web and staff app', does: ['See lesson plans and completions teacher by teacher', 'Check syllabus breakups for department subjects', 'Read recent plans and diary entries in one place', 'Assign department tasks and follow them up'], next: ['Science department', [['Ms. Rao', '11 of 18 taught'], ['Mr. Sahni', '5 of 9 taught'], ['Breakups approved', '6 of 7']]] },
  { id: 'principal', label: 'Principal', head: 'Ask one question and get the school’s answer', where: 'Web, with leadership views in the staff app', does: ['See syllabus completion for the whole school', 'Ask the AI assistant for plans by class, subject or status', 'Approve syllabus breakups', 'See planning alongside other teacher performance records'], next: ['Across the school', [['Units completed', '27 of 64'], ['Draft plans', '9'], ['Breakups to approve', '3']]] },
];

export const devices = [
  ['Create a plan with AI, edit, save and publish', 'Yes', 'Yes'], ['Lesson tests, marks and AI remarks', 'Yes', 'Yes'], ['Department view for HODs', 'Yes', 'Yes'], ['Approve or return a syllabus breakup', 'Yes', 'Yes'],
  ['Read published plans as a student', 'Yes', 'Yes'], ['Syllabus tracker for the school', 'Yes', 'Web only'], ['Import a syllabus file with AI', 'Yes', 'Web only'], ['Download a lesson plan as PDF', 'Yes', 'Web only'],
];

export const comparison = [
  ['First draft', 'Written from a blank page every week', 'Drafted by AI from the class, subject and topic, then edited'],
  ['Syllabus alignment', 'Checked against a printed syllabus', 'Unit and topic chosen from the approved breakup'],
  ['Learning objectives', 'Often copied from last year', 'Suggested for the topic, ready to sharpen'],
  ['Teaching resources', 'Remembered on the morning of the lesson', 'Listed in the plan under aids and resources'],
  ['Classroom activities', 'Depends on time and ideas that day', 'Suggested in the draft, adapted by the teacher'],
  ['Assessment planning', 'Added after the lesson is over', 'Part of the plan, with a test built from it'],
  ['Teacher review', 'The teacher writes and checks alone', 'The teacher checks and changes everything before use'],
  ['Coordinator monitoring', 'Registers collected and signed', 'Syllabus progress on screen, by class and teacher'],
  ['Lesson evaluation', 'Judged from memory', 'Test marks and class averages for the topic'],
  ['Progress tracking', 'A separate sheet to fill in', 'Built from completed plans, worksheets and tests'],
  ['ERP and LMS', 'Files sit apart from school records', 'Shares classes, subjects, teachers and sessions'],
];

export const related = [
  ['/school-management-system', 'School management system', 'How every department works from one record.'],
  ['/ai-school-management-software', 'AI-powered school management software', 'Every AI feature in EduBridge, in one place.'],
  ['/school-management-software', 'School ERP software and pricing', 'Modules, plans and what is included.'],
  ['/lms', 'Learning management system', 'Classes, assignments, tests and study material.'],
  ['/ai-syllabus-breakup-school', 'AI syllabus breakup', 'Turn a syllabus into units, periods and months.'],
  ['/modules/syllabus-monitoring', 'Syllabus monitoring', 'Assign, approve and track the syllabus.'],
  ['/questionforge', 'QuestionForge AI', 'Build question papers from a blueprint.'],
  ['/modules/ai-assistant', 'AI assistant for school leaders', 'Ask questions and get answers from live data.'],
  ['/school-examination-management-software', 'Examination management', 'Date sheets, seating, marks and report cards.'],
  ['/roles/hod', 'HOD and department management', 'Teachers, tasks and records for each department.'],
  ['/teacher-performance-appraisal-software', 'Teacher performance', 'Monthly records and supportive reviews.'],
  ['/school-timetable-software', 'School timetable', 'Periods, workload and substitutions.'],
];

export const faqs = [
  { q: 'What is an AI lesson plan generator?', a: 'It is a tool that drafts a structured lesson plan from details such as the class, subject and topic. A good draft covers objectives, teaching method, activities, resources, assessment and homework. The teacher edits it and decides what to use.' },
  { q: 'How does AI help teachers prepare lesson plans?', a: 'It removes the blank page. AI suggests a first version of each part of the plan, including activities and support for different learners. The teacher spends the time on improving the lesson and fitting it to the class.' },
  { q: 'Can AI generate syllabus-based lesson plans?', a: 'Yes. In EduBridge the teacher picks a unit and topic from the school’s approved syllabus breakup, and AI drafts the plan for that topic. This works for CBSE, state boards and other boards, because the syllabus comes from your school. EduBridge does not add board or competency codes by itself.' },
  { q: 'Can teachers create lesson plans from chapter PDFs?', a: 'The EduBridge engine can draft a plan from a chapter PDF or clear page photos up to 25 MB. This is enabled during setup, so ask to see it in your demo. Drafting from a class, subject and topic needs no file and is available now.' },
  { q: 'Can teachers edit AI-generated lesson plans?', a: 'Yes. Every field can be changed, cleared or rewritten. AI-generated plans are saved as drafts and are not shown to students until the teacher publishes them.' },
  { q: 'Can EduBridge create lesson plans for different classes and subjects?', a: 'Yes. Teachers can plan for any class and subject assigned to them, and one plan can cover several sections. As with any AI, subject content should be checked by the teacher, especially facts, formulas and examples.' },
  { q: 'Can academic coordinators review lesson plans?', a: 'Coordinators and principals can approve or return the syllabus breakup and follow completion by class, subject and teacher. HODs can see their department’s lesson plans. A screen for approving each lesson plan with comments is planned and not released yet.' },
  { q: 'How does lesson planning connect with syllabus completion?', a: 'Each plan can be linked to a syllabus unit. When the teacher marks the lesson completed, EduBridge also looks for a worksheet, a test and evaluated results on that unit. The unit counts as complete once the class average reaches the target set for your school, which is 60% by default.' },
  { q: 'Can AI suggest classroom activities and learning outcomes?', a: 'Yes. The draft includes classroom activities, specific objectives, teaching aids and an assessment plan. Objectives describe what students should be able to do, so they also serve as learning outcomes. The current form has one field for both.' },
  { q: 'Can lesson plans be connected with worksheets and assessments?', a: 'Yes. Lesson plans, worksheets and tests can all be linked to the same syllabus unit, so they appear together in the syllabus tracker. Teachers can also create a short test directly from a lesson plan.' },
  { q: 'Can teachers access their lesson plans on mobile devices?', a: 'Yes. In the staff app on Android and iOS, teachers can draft a plan with AI, edit, save and publish it, and manage its test. The school-wide syllabus tracker, syllabus file import and lesson plan PDF are on the web.' },
  { q: 'Does EduBridge evaluate and improve lesson plans?', a: 'EduBridge evaluates the learning, not the teacher’s writing. Each plan can have a test with marks, class analytics and AI-suggested remarks. Teachers can edit a plan or ask for a new draft. An AI review that comments on the quality of a plan is planned, not available today.' },
  { q: 'Does AI replace teachers?', a: 'No. AI prepares a draft. The teacher knows the students, checks the content, runs the lesson and makes every decision about it.' },
  { q: 'What is the difference between a standalone AI lesson plan generator and an AI-powered school ERP?', a: 'A standalone tool gives you text to copy. An AI-powered school ERP already knows the class, subject, teacher and syllabus, saves the plan against them, and connects it with worksheets, tests and progress tracking for the coordinator and principal.' },
  { q: 'How can schools request a live demonstration?', a: 'Choose “Request a Live Demo” on this page and share your name, phone number and school. The EduBridge team will arrange a demo. Bring a chapter from your own syllabus and ask to see it planned.' },
];
