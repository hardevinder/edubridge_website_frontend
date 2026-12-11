// Blog articles: /blog/[slug]
//
// One new article a month. Each one answers a question schools and colleges search for,
// and links to the product page that solves it (relatedPath).
// Block types: p (paragraph), h3, ul (bullets), ol (numbered steps), table ({ head, rows }), note.

export const articles = [
  {
    slug: 'admission-enquiry-management-guide',
    title: 'Admission Enquiry Management: How Schools and Colleges Can Stop Losing Leads',
    description:
      'Where admission enquiries get lost, and a simple system to capture, follow up and convert them: sources, owners, follow-up timing, stages and cost per admission.',
    date: '2026-12-11',
    readMinutes: 8,
    relatedPath: '/admission-crm',
    relatedLabel: 'Admission CRM for schools and colleges',
    sections: [
      { blocks: [
        { p: 'Every admission season, schools and colleges spend money on newspaper ads, hoardings, social media and school visits to bring in enquiries. Then many of those enquiries quietly disappear: a call nobody returned, a form that sat in an inbox, a parent who visited once and never heard back. The institution down the road followed up, and the parent went there.' },
        { p: 'You usually cannot see this loss, because nobody records the enquiries that went nowhere. This guide shows where enquiries leak and how to set up a simple system that catches them, whether you use a register, a spreadsheet or an admission CRM.' },
      ] },
      { h2: 'Where admission enquiries get lost', blocks: [
        { ul: [
          'Calls during busy hours that are never called back',
          'Website and social media forms that nobody checks daily',
          'Walk-in visitors whose details are written on paper and misplaced',
          'Enquiries with no clear owner, so everyone assumes someone else will follow up',
          'Follow-ups that stop after one call because nobody set a next date',
          'Parents or students who asked about fees or transport and never got an answer',
        ] },
        { p: 'None of these is a marketing problem. They are process problems, which is good news: they are cheap to fix.' },
      ] },
      { h2: 'Step 1: Put every enquiry in one list', blocks: [
        { p: 'Start by capturing every enquiry, from every source, in a single place. For each one, record at least:' },
        { ul: ['Name of the parent or student, and phone number', 'Class or programme they are interested in', 'Source: walk-in, phone, website, social media ad, newspaper, school visit, seminar, referral', 'Date of the enquiry', 'Who owns the follow-up', 'Next follow-up date'] },
        { p: 'The source field matters more than it looks. Without it you cannot tell later which advertising actually brought admissions.' },
        { p: 'A simple trick for events and campus visits is a QR code that opens a short registration form. Visitors fill in their own details, and the enquiry is created without anyone typing it in later.' },
      ] },
      { h2: 'Step 2: Give every enquiry an owner and a response time', blocks: [
        { p: 'Assign each enquiry to one person: an admission counsellor, the front office or a teacher on admission duty. One owner means one person is accountable.' },
        { p: 'Then agree on a response time. A good target is to contact every new enquiry on the same working day. The longer you wait, the more likely the family has already spoken to another institution.' },
      ] },
      { h2: 'Step 3: Follow a simple follow-up schedule', blocks: [
        { p: 'Most enquiries need more than one conversation. A schedule like this works for most schools and colleges:' },
        { table: { head: ['When', 'What to do'], rows: [
          ['Same day', 'First call. Answer questions and invite them to visit the campus.'],
          ['Day 2–3', 'Send the prospectus, fee details or programme information they asked for.'],
          ['Day 7', 'Second call. Book the campus visit or entrance test.'],
          ['After the visit', 'Thank them, answer any open questions and explain the next step.'],
          ['Before the deadline', 'Remind them of the last date for admission or the entrance test.'],
        ] } },
        { p: 'Record every conversation with a short remark and the next follow-up date. Anyone who picks up the enquiry later can see exactly what was said.' },
      ] },
      { h2: 'Step 4: Track each enquiry through clear stages', blocks: [
        { p: 'Use the same stages for every enquiry so you can see where families drop out:' },
        { ol: ['New enquiry', 'Contacted', 'Campus visit or counselling done', 'Entrance test or interaction done', 'Offer made', 'Admitted, or Lost (with a reason)'] },
        { p: 'When an enquiry is lost, write down why: fees, distance, transport, chose another institution, no response. After one season these reasons tell you what to fix, for example adding a bus route to an area many families come from.' },
      ] },
      { h2: 'Step 5: Measure which sources bring admissions', blocks: [
        { p: 'At the end of the season, compare sources by what they cost and how many admissions they brought. Two numbers are enough:' },
        { ul: ['Cost per enquiry = money spent on a source ÷ enquiries from that source', 'Cost per admission = money spent on a source ÷ admissions from that source'] },
        { p: 'Here is an illustration with made-up numbers:' },
        { table: { head: ['Source', 'Spend', 'Enquiries', 'Admissions', 'Cost per admission'], rows: [
          ['Newspaper ad', '₹1,00,000', '120', '10', '₹10,000'],
          ['Social media ads', '₹60,000', '200', '15', '₹4,000'],
          ['School seminars', '₹30,000', '50', '12', '₹2,500'],
          ['Parent referrals', '₹0', '40', '18', '₹0'],
        ] } },
        { p: 'In this example the newspaper ad brings many enquiries but the most expensive admissions, while referrals and seminars convert far better. Next season, the budget can move to what works.' },
      ] },
      { h2: 'Schools and colleges: what is different', blocks: [
        { p: 'Schools mostly deal with parents. Enquiries peak in a few months, campus visits matter a lot, and transport and fees are the most common questions. Entrance tests or interactions are common for some classes.' },
        { p: 'Colleges deal with students directly, across many programmes. They often have counsellor teams with targets, field staff visiting schools and coaching centres, and larger advertising budgets, so source tracking and counsellor workload matter more.' },
      ] },
      { h2: 'Review every week during admission season', blocks: [
        { p: 'Hold a short weekly review with the admission team. Look at new enquiries, enquiries with overdue follow-ups, stage-wise counts, admissions against target and lost reasons. Fix overdue follow-ups first: they are the enquiries you are about to lose.' },
      ] },
      { h2: 'When a register or spreadsheet is no longer enough', blocks: [
        { p: 'A register works for a few dozen enquiries. Once you have hundreds of enquiries, several counsellors and many sources, an admission CRM saves time and prevents losses: it reminds counsellors of follow-ups, creates leads from QR forms automatically, shows stage-wise reports and calculates cost per admission for you. When a student is admitted, their record moves straight into the school or college ERP.' },
      ] },
    ],
    faqs: [
      { q: 'How quickly should a school respond to an admission enquiry?', a: 'Aim to contact every new enquiry on the same working day. Families often enquire at several institutions at once, and the first helpful response makes a strong impression.' },
      { q: 'How many times should we follow up an enquiry?', a: 'Usually three to five times over the admission season: a first call, information sent, a second call to book a visit, a follow-up after the visit and a reminder before the deadline.' },
      { q: 'What is the best way to measure admission marketing?', a: 'Record the source of every enquiry, then calculate cost per admission for each source: money spent divided by admissions from that source.' },
      { q: 'Do we need an admission CRM?', a: 'Small schools can start with a well-kept register or spreadsheet. Once you have hundreds of enquiries, several counsellors or many advertising sources, an admission CRM saves time and prevents lost enquiries.' },
    ],
  },
  {
    slug: 'how-to-make-exam-seating-plan',
    title: 'How to Make an Exam Seating Plan for Your School or College (Step by Step)',
    description:
      'A practical step-by-step guide to exam seating plans: room capacity, mixed-class seating patterns, special cases, invigilators, printing charts and exam-day checks.',
    date: '2026-12-11',
    readMinutes: 7,
    relatedPath: '/exam-seating-plan-software',
    relatedLabel: 'Exam seating plan software',
    sections: [
      { blocks: [
        { p: 'A good exam seating plan does three things: it keeps exams fair by making copying hard, it uses every room fully, and it makes exam day calm because every student, teacher and invigilator knows where to go. A bad one leads to crowded rooms, students of the same class sitting together and confusion at the door.' },
        { p: 'Here is how to build one, step by step. The same method works for a 300-student school and a 5,000-student college.' },
      ] },
      { h2: 'Step 1: Collect what you need', blocks: [
        { ul: [
          'The exam date sheet: which class takes which paper, on which date and session',
          'Student lists for each class and section, with roll numbers',
          'Your exam rooms, with the number of benches or desks in each',
          'The staff available for invigilation in each session',
        ] },
        { p: 'Make the plan session by session. A morning session with Classes 6–10 needs a different plan from an afternoon session with Classes 11–12.' },
      ] },
      { h2: 'Step 2: Work out the capacity of each room', blocks: [
        { p: 'Count the benches in each room and decide how many students sit on each bench during exams, usually one or two. Room capacity is benches × students per bench. Then compare the total capacity of your rooms with the number of students sitting in that session.' },
        { table: { head: ['Room', 'Benches', 'Students per bench', 'Capacity'], rows: [
          ['Room 101', '20', '2', '40'],
          ['Room 102', '18', '2', '36'],
          ['Hall A', '60', '2', '120'],
        ] } },
        { p: 'If capacity is short, you can use more rooms, split the session or seat one student per bench only in some rooms. Leave a few spare seats for late additions.' },
      ] },
      { h2: 'Step 3: Choose a seating pattern that mixes classes', blocks: [
        { p: 'The most effective way to reduce copying is to make sure students sitting next to each other are not writing the same paper. Common patterns are:' },
        { ul: [
          'Two classes per bench: for example, a Class 7 student and a Class 9 student share each bench',
          'Alternate columns: column 1 is Class 8, column 2 is Class 10, column 3 is Class 8, and so on',
          'Roll-number order within each class, so students and invigilators find seats quickly',
        ] },
        { p: 'When only one class is writing in a session, seat students one per bench, or leave a gap between them.' },
      ] },
      { h2: 'Step 4: Plan for special cases', blocks: [
        { ul: [
          'Students with medical needs or disabilities who need a ground-floor room or extra space',
          'Students who need a scribe or extra time, seated where they will not disturb others',
          'Students added late or taking a different subject option',
          'Students known to be absent for the whole exam period',
        ] },
        { p: 'Mark these students first, then fill the rest of the plan around them.' },
      ] },
      { h2: 'Step 5: Assign invigilators', blocks: [
        { p: 'Assign at least one invigilator to every room, and two to large halls. Common practices that help:' },
        { ul: [
          'Avoid giving a teacher invigilation duty in the paper of their own subject',
          'Spread duties fairly across staff and sessions',
          'Keep one or two reserve invigilators for absences',
          'Share duty charts in advance and ask teachers to acknowledge their duty',
        ] },
      ] },
      { h2: 'Step 6: Print and display the plan', blocks: [
        { ul: [
          'A master list on the notice board showing each student’s room',
          'A seating chart outside every room showing the seat of each roll number',
          'An invigilator sheet for each room with a column to mark attendance',
        ] },
      ] },
      { h2: 'Step 7: On exam day and after', blocks: [
        { p: 'Invigilators check each student against the room list, mark attendance and verify identity. After the paper, answer scripts are counted room by room against the attendance before they are handed to the exam cell. A count that matches attendance is the easiest way to make sure no script goes missing.' },
      ] },
      { h2: 'Common mistakes to avoid', blocks: [
        { ul: [
          'Filling rooms beyond their real capacity',
          'Seating students of the same class side by side',
          'Forgetting students with special needs until exam day',
          'Last-minute changes that are not updated on the printed charts',
          'No reserve invigilator',
        ] },
      ] },
      { h2: 'Spreadsheet or seating plan software?', blocks: [
        { p: 'A spreadsheet works for a small school with a few rooms, but it takes hours for every exam and mistakes are easy to miss. Seating plan software builds the plan from your students, rooms and date sheet in minutes, mixes classes automatically, keeps rooms within capacity, assigns invigilators and prints all the charts. You still review and adjust any seat before publishing.' },
      ] },
    ],
    faqs: [
      { q: 'How do you stop copying in an exam seating plan?', a: 'Seat students so that neighbours are not writing the same paper, for example by mixing two classes on each bench or in alternate columns. When only one class is writing, use one student per bench or leave gaps.' },
      { q: 'How many students should sit in one exam room?', a: 'It depends on the room. Count the benches and multiply by the number of students per bench, usually one or two during exams, and leave a few spare seats.' },
      { q: 'How many invigilators are needed per room?', a: 'At least one per room and two for large halls, plus one or two reserves for the whole exam session.' },
      { q: 'How long does it take to make a seating plan?', a: 'By hand it can take several hours to a few days for a large school or college. Seating plan software builds it in minutes from the data you already have.' },
    ],
  },
  {
    slug: 'how-to-analyse-exam-results',
    title: 'How to Analyse Exam Results: Class-wise, Subject-wise, Student-wise and Teacher-wise',
    description:
      'A practical guide to exam result analysis for schools and colleges: which numbers to look at, how to compare classes, subjects, students and teachers fairly, and how to act on it.',
    date: '2026-12-11',
    readMinutes: 8,
    relatedPath: '/exam-result-analysis-software',
    relatedLabel: 'Exam result analysis software',
    sections: [
      { blocks: [
        { p: 'After every exam, schools and colleges have thousands of marks. Report cards go home, but the marks themselves are rarely studied. Yet they answer the most important academic questions: which classes need help, which subjects are weak, which students are slipping, and which teaching approaches are working.' },
        { p: 'This guide explains how to analyse results at four levels (class, subject, student and teacher), which numbers to use, and how to turn the analysis into action.' },
      ] },
      { h2: 'The numbers that matter', blocks: [
        { p: 'You do not need complicated statistics. Five measures cover most needs:' },
        { ul: [
          'Average percentage: the overall level of a class or subject',
          'Pass percentage: the share of students at or above your pass mark (for example 33%)',
          'Performance bands: how many students fall in each range of marks',
          'Highest and lowest marks: the spread within a group',
          'Change since the last exam: whether a class, subject or student is improving',
        ] },
        { p: 'Performance bands are especially useful because averages hide a lot. Two classes with the same average can look very different:' },
        { table: { head: ['Band', 'Class 9A', 'Class 9B'], rows: [
          ['90% and above', '6', '2'],
          ['75–89%', '8', '14'],
          ['60–74%', '10', '16'],
          ['33–59%', '9', '6'],
          ['Below 33%', '5', '0'],
        ] } },
        { p: 'In this made-up example, both sections could have a similar average, but 9A has five students below the pass mark who need urgent help, while 9B is more even.' },
      ] },
      { h2: 'Class-wise and section-wise analysis', blocks: [
        { p: 'Start with each class: average, pass percentage and bands. Then compare sections of the same class in the same subject. If one section is well behind the others in every subject, look at the section itself: timetable, attendance or class strength. If it is behind in only one subject, look at that subject.' },
        { p: 'Be careful with comparisons. Sections are not always alike: one may have more new admissions or a different subject mix. Use comparisons to ask questions, not to reach conclusions.' },
      ] },
      { h2: 'Subject-wise analysis', blocks: [
        { p: 'Look at each subject across all classes. A subject that is weak in one class suggests a class issue; a subject that is weak in every class suggests a syllabus, timetable or teaching-method issue for the department to discuss. Compare the same subject across exams, for example a periodic test and the half-yearly exam, to see whether gaps are closing.' },
      ] },
      { h2: 'Student-wise analysis', blocks: [
        { p: 'For each student, look at three things:' },
        { ol: [
          'Overall result and rank band: where the student stands',
          'Subject pattern: their strongest and weakest subjects',
          'Trend: how their marks changed since the last exam',
        ] },
        { p: 'A sharp drop, for example ten percentage points or more since the last exam, is often the earliest warning sign of a problem at home, with attendance or with a difficult topic. Flag these students for a conversation with the class teacher before the next exam, not after the final result.' },
        { p: 'Also look at the top. Students consistently above 90% may benefit from olympiads, enrichment work or leadership roles.' },
      ] },
      { h2: 'Teacher-wise analysis, done fairly', blocks: [
        { p: 'Teacher-wise analysis shows the results of the classes and subjects each teacher teaches. Used well, it helps teachers learn from each other: if one teacher’s sections do consistently well in a topic, others can borrow their approach.' },
        { p: 'Use it fairly. Results depend on the students, the class strength and the starting level as well as the teaching. Compare teachers of the same subject and class, look at improvement over time rather than one exam, and combine results with classroom observation. Results alone should not decide appraisals.' },
        { p: 'A simple and fair check is marks-entry completion: has every teacher entered marks on time? Delays here hold up report cards for the whole school.' },
      ] },
      { h2: 'Turning analysis into action', blocks: [
        { ul: [
          'Remedial groups for students below the pass mark, by subject',
          'Parent meetings for students with sharp drops',
          'Revision plans for subjects weak across a whole class',
          'Department discussions for subjects weak across all classes',
          'Enrichment for consistently high performers',
        ] },
        { p: 'Set a date to check again at the next exam. Analysis is only useful if you measure whether the actions worked.' },
      ] },
      { h2: 'A 30-minute result review meeting', blocks: [
        { ol: [
          'Overall school or college result compared with the last exam (5 minutes)',
          'Classes and sections that need attention (10 minutes)',
          'Subjects that are weak across classes (5 minutes)',
          'Students flagged for support, and who will follow up (10 minutes)',
        ] },
      ] },
      { h2: 'Doing it in a spreadsheet or with software', blocks: [
        { p: 'You can do all of this in a spreadsheet, but building class, subject, student and teacher views by hand after every exam takes days, so most schools stop doing it. Result analysis software builds every view automatically from the marks teachers already enter, compares exams, flags students who need support and summarises results for leadership.' },
      ] },
    ],
    faqs: [
      { q: 'What is the best way to analyse exam results?', a: 'Look at four levels: class, subject, student and teacher. For each, use the average, pass percentage, performance bands and change since the last exam, then turn the findings into specific actions.' },
      { q: 'How do you compare results between sections fairly?', a: 'Compare the same subject and exam, look at performance bands rather than only averages, and remember that sections can differ in students and class strength. Use comparisons to ask questions rather than draw conclusions.' },
      { q: 'Should teacher appraisals be based on results?', a: 'Results are one useful input, but they also depend on students and their starting level. Compare teachers of the same subject and class, look at improvement over time and combine results with classroom observation.' },
      { q: 'How can we find students who need help early?', a: 'Compare each student’s marks with their previous exam. A sharp drop, for example ten percentage points or more, is often the earliest warning sign and should lead to a conversation before the next exam.' },
    ],
  },
];

export const articleMap = Object.fromEntries(articles.map((a) => [a.slug, a]));
