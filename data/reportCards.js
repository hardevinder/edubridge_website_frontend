// Copy and sample data for /custom-report-card-designer-school.
// Checked 2026-12-25 against the ERP: ReportCardVisualDesigner, ReportCardTemplateStudio, ReportCardGenerator,
// reportCardTemplateController, reportCardVisualAi.service, GradeSchemeManagement, StudentRemarksEntry,
// ReportCardHealthEntry, CoScholasticEntry and LessonPlanEvaluations.
//
// NOT in the ERP, so never claim it on the page:
//  - a ready-made gallery of these eight designs; line, ring, dot or wheel charts on a report card (the designer has bar charts)
//  - AI-written report card remarks (AI remarks exist only for class tests in lesson-plan evaluations)
//  - automatic learning gaps, improvement suggestions or remedial plans on a report card
//  - a report card screen for families in the app (the school adds the PDF to the child's documents)
// Every student, mark and remark below is fictional.

export const stages = [
  { id: 'pre', name: 'Pre-Primary', classes: 'Playway, Nursery, LKG & UKG', short: 'Nursery', designs: ['little', 'bright'], students: ['anaya', 'fateh'],
    title: 'Pre-primary report cards that celebrate growing up', text: 'At this age a report card should tell a story of progress, not a rank. Skills are shown as stages a child is moving through, in words a parent can read aloud.',
    points: ['Student photograph', 'Language and communication', 'Phonics and vocabulary', 'Number recognition and thinking', 'Storytelling, rhymes and creative work', 'Social and emotional development', 'Fine and gross motor skills', 'Activity participation', 'Developmental milestones', 'Attendance', 'Positive teacher observations'] },
  { id: 'primary', name: 'Primary', classes: 'Classes I to V', short: 'Primary', designs: ['primary', 'holistic', 'classic', 'minimal'], students: ['zoya', 'vihaan'],
    title: 'Primary report cards with colour and structure', text: 'Marks appear for the first time, beside the skills behind them: reading, writing, number work and the activities a child joined.',
    points: ['Subject-wise performance', 'Conceptual understanding', 'Reading and writing skills', 'Mathematics skills', 'Activity-based assessment', 'Art and creativity', 'Sports participation', 'Co-scholastic development', 'Learning progress charts', 'Attendance', 'Teacher feedback'] },
  { id: 'middle', name: 'Middle School', classes: 'Classes VI to VIII', short: 'Middle', designs: ['excellence', 'holistic', 'classic', 'minimal'], students: ['aarav', 'tara'],
    title: 'Middle school report cards that show direction', text: 'More subjects, more assessments and the first real comparisons between terms. The layout makes the trend as clear as the total.',
    points: ['Subject-wise marks and grades', 'Periodic assessments', 'Internal and external assessment', 'Term-wise comparison', 'Subject-wise growth charts', 'Scholastic and co-scholastic areas', 'Academic strengths', 'Areas to improve', 'Teacher recommendations'] },
  { id: 'secondary', name: 'Secondary', classes: 'Classes IX & X', short: 'Secondary', designs: ['classic', 'excellence', 'minimal'], students: ['ishita', 'armaan'],
    title: 'Secondary report cards with formal clarity', text: 'A CBSE-style theory and internal split, clear maximum marks and a layout that looks right in a file for years.',
    points: ['Maximum and obtained marks', 'Theory and internal assessment', 'Grades', 'Overall percentage', 'Examination-wise performance', 'Subject-wise progress', 'Attendance', 'Examination remarks', 'Your own assessment structure'] },
  { id: 'senior', name: 'Senior Secondary', classes: 'Classes XI & XII', short: 'Senior', designs: ['senior', 'classic', 'excellence', 'minimal'], students: ['rhea', 'kunal', 'sana', 'dev'],
    title: 'Senior secondary report cards for every stream', text: 'Science, Commerce, Humanities and Vocational students sit different papers. Theory, practical and internal columns follow the subject, and a paper without a practical says so.',
    points: ['Stream-specific subjects', 'Theory and practical marks', 'Internal assessment', 'Aggregate performance', 'Term-wise comparison', 'Subject-wise analysis', 'Academic progress', 'Teacher remarks', 'Suggested next steps'] },
];
export const stageOf = (id) => stages.find((s) => s.id === id);

export const terms = ['Term 1', 'Term 2', 'Term 3'];
const months = [['Apr', 'May', 'Jun', 'Jul'], ['Aug', 'Sep', 'Oct', 'Nov'], ['Dec', 'Jan', 'Feb', 'Mar']];
const working = [[20, 22, 12, 23], [22, 23, 18, 21], [18, 20, 21, 12]];
export const calendar = terms.map((_, t) => months[t].map((m, i) => [m, working[t][i]]));

const primary = [['Written', 60], ['Activity', 20], ['Oral', 20]];
const middle = [['Periodic', 20], ['Internal', 20], ['Term exam', 60]];
const board = [['Theory', 80], ['Internal', 20]];
const senior = ['Theory', 'Practical', 'Internal'];
export const columns = { primary, middle, secondary: board, senior: senior.map((n) => [n, null]) };

// Subject, percentage in each term, and (senior only) maximum marks per column. null = that paper does not exist.
const sub = (name, terms3, max) => ({ name, terms: terms3, max });
const lab = [70, 30, null]; const written = [80, null, 20]; const skill = [60, 40, null];

export const students = {
  anaya: { name: 'Anaya Kapoor', stage: 'pre', cls: 'Nursery - A', roll: 7, adm: 'EB-0412', dob: '12 Apr 2023', father: 'Rohit Kapoor', mother: 'Nisha Kapoor', teacher: 'Ms. Ritu Verma', away: [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 0]],
    look: { skin: '#e9b48d', hair: 'pigtails', color: '#2f1d18', shirt: '#ffd45c', bg: '#cfeaf5', age: 0 },
    skills: ['133 223 233', '122 233 123', '123 133 112', '233 123 233', '223 122 133', '233 123 223'],
    milestones: ['Shares toys without being asked', 'Tells a story from pictures', 'Counts objects up to 20'], joined: ['Rhyme time', 'Colour day', 'Sand play'],
    remark: 'Anaya arrives with a smile and a question. She loves story time, helps her friends tidy up, and now speaks to the whole class with confidence.' },
  fateh: { name: 'Fateh Gill', stage: 'pre', cls: 'UKG - B', roll: 14, adm: 'EB-0377', dob: '03 Sep 2021', father: 'Harpreet Gill', mother: 'Jasleen Gill', teacher: 'Ms. Ritu Verma', away: [[1, 0, 1, 0], [0, 0, 1, 1], [1, 0, 0, 0]],
    look: { skin: '#d99e74', hair: 'patka', color: '#23160f', wrap: '#ef6c35', shirt: '#86c98a', bg: '#fde7c7', age: 0 },
    skills: ['122 233 223', '112 122 123', '233 233 223', '112 233 122', '233 123 233', '233 233 123'],
    milestones: ['Ties his own shoelaces', 'Reads three-letter words', 'Waits for his turn in games'], joined: ['Building blocks', 'Sports morning', 'Puppet show'],
    remark: 'Fateh is a builder and a kind teammate. He enjoys numbers and patterns, and is becoming more patient with new words. Reading together at night will help.' },
  zoya: { name: 'Zoya Khan', stage: 'primary', cls: 'III - A', roll: 21, adm: 'EB-1043', dob: '19 Nov 2018', father: 'Imran Khan', mother: 'Farah Khan', teacher: 'Mr. Joel Dsouza', away: [[0, 1, 0, 2], [1, 1, 0, 0], [0, 1, 1, 0]],
    look: { skin: '#edbf98', hair: 'bob', color: '#3a2119', shirt: '#ffffff', tie: '#b7352d', bg: '#dcefd9', age: 1 },
    subjects: [sub('English', [82, 87, 91]), sub('Hindi', [76, 79, 84]), sub('Mathematics', [68, 74, 81]), sub('EVS', [85, 88, 90]), sub('Computer', [80, 86, 89]), sub('Art', [92, 94, 95])],
    levels: [['Reading', '233'], ['Writing', '223'], ['Number work', '122'], ['Understanding ideas', '233']], cosch: [['Art and craft', 'A'], ['Music', 'A'], ['Sports', 'B'], ['Teamwork', 'A']],
    remark: 'Zoya reads with expression and explains her ideas clearly. She has worked hard on number facts this term, and it shows. Ten minutes of tables practice a day will keep it going.' },
  vihaan: { name: 'Vihaan Rao', stage: 'primary', cls: 'V - B', roll: 32, adm: 'EB-0890', dob: '27 Jan 2016', father: 'Suresh Rao', mother: 'Kavya Rao', teacher: 'Ms. Leena Thomas', away: [[1, 1, 0, 0], [0, 2, 0, 1], [1, 0, 0, 1]],
    look: { skin: '#b97b52', hair: 'short', color: '#1c1310', shirt: '#ffffff', tie: '#1f5fa8', bg: '#e4e1f5', age: 1 },
    subjects: [sub('English', [70, 73, 78]), sub('Hindi', [74, 77, 79]), sub('Mathematics', [88, 91, 94]), sub('Science', [84, 86, 90]), sub('Social Studies', [69, 75, 77]), sub('Computer', [90, 92, 95])],
    levels: [['Reading', '122'], ['Writing', '122'], ['Number work', '333'], ['Understanding ideas', '233']], cosch: [['Art and craft', 'B'], ['Music', 'B'], ['Sports', 'A'], ['Teamwork', 'A']],
    remark: 'Vihaan solves problems his own way and enjoys explaining how. Reading a short chapter aloud every evening will bring the same confidence to his writing.' },
  aarav: { name: 'Aarav Nair', stage: 'middle', cls: 'VII - B', roll: 4, adm: 'EB-0655', dob: '08 Jun 2014', father: 'Manoj Nair', mother: 'Latha Nair', teacher: 'Ms. Pooja Arora', away: [[1, 0, 0, 1], [0, 1, 1, 0], [0, 0, 1, 0]],
    look: { skin: '#c98d62', hair: 'side', color: '#1d1412', shirt: '#ffffff', tie: '#0f5c57', blazer: '#17324d', glasses: true, bg: '#d8e8f2', age: 2 },
    subjects: [sub('English', [74, 78, 82]), sub('Hindi', [71, 70, 75]), sub('Mathematics', [81, 86, 90]), sub('Science', [79, 85, 88]), sub('Social Science', [66, 71, 76]), sub('Sanskrit', [72, 77, 80]), sub('Computer', [88, 90, 93])],
    cosch: [['Art education', 'A'], ['Health and PE', 'B'], ['Discipline', 'A'], ['Work education', 'A']],
    remark: 'Aarav asks thoughtful questions and has become a dependable lab partner. More regular map work and written practice will strengthen Social Science and Hindi.' },
  tara: { name: 'Tara Fernandes', stage: 'middle', cls: 'VIII - A', roll: 27, adm: 'EB-0521', dob: '15 Dec 2012', father: 'Neil Fernandes', mother: 'Maria Fernandes', teacher: 'Mr. Amit Saxena', away: [[0, 0, 1, 0], [1, 0, 0, 1], [0, 1, 0, 0]],
    look: { skin: '#dca57c', hair: 'curly', color: '#4a2a1c', shirt: '#ffffff', tie: '#7b2d4b', blazer: '#3a2440', bg: '#f3dfe0', age: 2 },
    subjects: [sub('English', [89, 91, 94]), sub('Hindi', [77, 80, 82]), sub('Mathematics', [70, 68, 76]), sub('Science', [78, 82, 85]), sub('Social Science', [86, 88, 91]), sub('French', [90, 92, 93]), sub('Computer', [81, 84, 87])],
    cosch: [['Art education', 'A'], ['Health and PE', 'A'], ['Discipline', 'A'], ['Work education', 'B']],
    remark: 'Tara writes beautifully and leads group work with patience. Setting out each step in algebra will turn good thinking into full marks.' },
  ishita: { name: 'Ishita Bose', stage: 'secondary', cls: 'X - A', roll: 11, adm: 'EB-0318', dob: '22 Feb 2011', father: 'Anirban Bose', mother: 'Madhuri Bose', teacher: 'Ms. Shalini Gupta', away: [[0, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 0]],
    look: { skin: '#e0ab82', hair: 'plait', color: '#221613', shirt: '#ffffff', tie: '#7a1f2b', blazer: '#1c2740', bg: '#e6e9ee', age: 3 },
    subjects: [sub('English', [84, 87, 90]), sub('Hindi', [80, 83, 85]), sub('Mathematics', [77, 82, 88]), sub('Science', [85, 89, 92]), sub('Social Science', [79, 84, 89])],
    cosch: [['Work education', 'A'], ['Art education', 'A'], ['Health and PE', 'B'], ['Discipline', 'A']],
    remark: 'Ishita is consistent, organised and calm under pressure. Timed papers in Mathematics will help her finish with minutes to spare.' },
  armaan: { name: 'Armaan Dhillon', stage: 'secondary', cls: 'IX - C', roll: 5, adm: 'EB-0409', dob: '30 Jul 2012', father: 'Gurdev Dhillon', mother: 'Simran Dhillon', teacher: 'Mr. Vivek Rana', away: [[1, 1, 0, 1], [0, 1, 0, 1], [1, 0, 1, 0]],
    look: { skin: '#cf9468', hair: 'turban', color: '#1e1512', wrap: '#1f3f77', shirt: '#ffffff', tie: '#7a1f2b', blazer: '#1c2740', bg: '#efe6d8', age: 3 },
    subjects: [sub('English', [68, 72, 77]), sub('Punjabi', [82, 85, 88]), sub('Mathematics', [59, 64, 71]), sub('Science', [66, 70, 74]), sub('Social Science', [75, 79, 83])],
    cosch: [['Work education', 'B'], ['Art education', 'B'], ['Health and PE', 'A'], ['Discipline', 'A']],
    remark: 'Armaan has improved in every subject since the start of the year. He should bring his doubts in Mathematics to class earlier, because he understands quickly once he asks.' },
  rhea: { name: 'Rhea Menon', stage: 'senior', stream: 'Science', cls: 'XII - Science', roll: 18, adm: 'EB-0102', dob: '11 May 2009', father: 'Prakash Menon', mother: 'Deepa Menon', teacher: 'Dr. Kavita Joshi', away: [[0, 1, 0, 1], [1, 0, 1, 0], [0, 0, 1, 0]],
    look: { skin: '#c78a60', hair: 'long', color: '#1b1210', shirt: '#ffffff', tie: '#2c4a7c', blazer: '#15203a', bg: '#dfe5ea', age: 4 },
    subjects: [sub('English Core', [83, 86, 89], written), sub('Physics', [76, 81, 86], lab), sub('Chemistry', [79, 84, 88], lab), sub('Mathematics', [85, 88, 93], written), sub('Computer Science', [90, 93, 95], lab)],
    cosch: [['Work experience', 'A'], ['General studies', 'A'], ['Health and PE', 'B']],
    remark: 'Rhea combines careful practical work with strong reasoning. Regular numerical practice in Physics will bring that paper level with her others.' },
  kunal: { name: 'Kunal Jain', stage: 'senior', stream: 'Commerce', cls: 'XII - Commerce', roll: 9, adm: 'EB-0117', dob: '02 Oct 2009', father: 'Sanjay Jain', mother: 'Ritu Jain', teacher: 'Ms. Anjali Mathur', away: [[1, 0, 0, 1], [0, 1, 0, 0], [1, 0, 0, 0]],
    look: { skin: '#e6b28a', hair: 'quiff', color: '#2a1a14', shirt: '#ffffff', tie: '#6b2431', blazer: '#15203a', bg: '#e9e3da', age: 4 },
    subjects: [sub('English Core', [75, 78, 82], written), sub('Accountancy', [82, 87, 91], written), sub('Business Studies', [80, 84, 88], written), sub('Economics', [73, 77, 83], written), sub('Applied Maths', [69, 74, 79], written)],
    cosch: [['Work experience', 'A'], ['General studies', 'B'], ['Health and PE', 'A']],
    remark: 'Kunal has a clear head for accounts and presents his work neatly. Using a diagram in each long Economics answer will lift his score further.' },
  sana: { name: 'Sana Mirza', stage: 'senior', stream: 'Humanities', cls: 'XI - Humanities', roll: 23, adm: 'EB-0204', dob: '17 Mar 2010', father: 'Adil Mirza', mother: 'Hina Mirza', teacher: 'Mr. Rahul Dey', away: [[0, 0, 0, 1], [1, 1, 0, 0], [0, 0, 1, 0]],
    look: { skin: '#e7b68f', hair: 'scarf', color: '#2a1a14', wrap: '#4f6f8f', shirt: '#ffffff', blazer: '#15203a', bg: '#ece7f0', age: 4 },
    subjects: [sub('English Core', [88, 90, 93], written), sub('History', [84, 88, 90], written), sub('Political Science', [81, 85, 89], written), sub('Geography', [74, 79, 84], lab), sub('Psychology', [86, 87, 91], lab)],
    cosch: [['Work experience', 'A'], ['General studies', 'A'], ['Health and PE', 'B']],
    remark: 'Sana argues from evidence and listens as well as she speaks. More map practice will help her Geography answers match the quality of her essays.' },
  dev: { name: 'Dev Thakur', stage: 'senior', stream: 'Vocational', cls: 'XI - Vocational', roll: 16, adm: 'EB-0231', dob: '25 Aug 2010', father: 'Mahesh Thakur', mother: 'Sunita Thakur', teacher: 'Ms. Neha Kulkarni', away: [[1, 1, 1, 0], [0, 1, 0, 1], [0, 1, 0, 0]],
    look: { skin: '#a86d47', hair: 'short', color: '#140e0c', shirt: '#ffffff', tie: '#2f6b4f', blazer: '#15203a', bg: '#dde8df', age: 4 },
    subjects: [sub('English Core', [67, 71, 75], written), sub('Information Tech.', [84, 89, 93], skill), sub('Retail', [80, 85, 88], skill), sub('Business Studies', [66, 70, 76], written), sub('Physical Education', [83, 86, 90], lab)],
    cosch: [['Work experience', 'A'], ['General studies', 'B'], ['Health and PE', 'A']],
    remark: 'Dev shines in practical work and finished his web project ahead of the class. Short daily writing practice will help him show that knowledge in theory papers.' },
};

export const domains = [
  { name: 'Language and communication', short: 'Talking', color: '#e4572e', soft: '#fdeae3', skills: ['Speaks in full sentences', 'Listens and responds', 'Enjoys stories'] },
  { name: 'Phonics and vocabulary', short: 'Sounds', color: '#0f7f8c', soft: '#dff3f4', skills: ['Knows letter sounds', 'Blends sounds', 'Learns new words'] },
  { name: 'Numbers and thinking', short: 'Numbers', color: '#6a4bc4', soft: '#ece7fa', skills: ['Recognises numbers', 'Sorts and matches', 'Follows patterns'] },
  { name: 'Rhymes and creative work', short: 'Creating', color: '#c02f74', soft: '#fbe4ee', skills: ['Sings rhymes', 'Draws and colours', 'Uses imagination'] },
  { name: 'Feelings and friendships', short: 'Feelings', color: '#a86400', soft: '#fdf0d5', skills: ['Shares with friends', 'Names feelings', 'Manages belongings'] },
  { name: 'Moving and making', short: 'Moving', color: '#2b7a3d', soft: '#e2f3e3', skills: ['Runs and balances', 'Holds a pencil', 'Threads and builds'] },
];

export const scales = {
  board: { name: 'A1 to E', stage: 'marks', bands: [[91, 'A1'], [81, 'A2'], [71, 'B1'], [61, 'B2'], [51, 'C1'], [41, 'C2'], [33, 'D'], [0, 'E']] },
  letters: { name: 'A+ to D', stage: 'marks', bands: [[90, 'A+'], [80, 'A'], [70, 'B+'], [60, 'B'], [50, 'C'], [0, 'D']] },
  words: { name: 'In words', stage: 'marks', bands: [[90, 'Outstanding'], [75, 'Very good'], [60, 'Good'], [45, 'Fair'], [0, 'Needs help']] },
  journey: { name: 'Beginning to Confident', stage: 'pre', bands: ['Beginning', 'Growing', 'Confident'] },
  abc: { name: 'C, B, A', stage: 'pre', bands: ['C', 'B', 'A'] },
  care: { name: 'With help to On my own', stage: 'pre', bands: ['With help', 'Sometimes', 'On my own'] },
};

export const designs = [
  { id: 'little', name: 'Little Learners', stage: 'pre', student: 'anaya', a: '#1b6f9c', b: '#f2a531', look: 'Picture-book header, six skill gardens and flowers that bloom as skills grow.' },
  { id: 'bright', name: 'Bright Beginnings', stage: 'pre', student: 'fateh', a: '#2b7a4b', b: '#f4b942', look: 'A learning path from seed to flower, with the child’s photo as a keepsake.' },
  { id: 'primary', name: 'Primary Achievement', stage: 'primary', student: 'zoya', a: '#d1462f', b: '#17768a', look: 'One bright tile for each subject, with skills and badges beside the marks.' },
  { id: 'holistic', name: 'Holistic Progress', stage: 'primary', student: 'vihaan', a: '#5b3fa8', b: '#e0792b', look: 'A wheel of every subject around the child, so no single number leads.' },
  { id: 'excellence', name: 'Academic Excellence', stage: 'middle', student: 'aarav', a: '#0f5c57', b: '#d98a1f', wide: true, look: 'Key figures first, then change since last term beside every subject.' },
  { id: 'classic', name: 'Classic School Report', stage: 'secondary', student: 'ishita', a: '#6d1a28', b: '#a9822f', look: 'Crest, ruled tables and serif type. Made to be signed and filed.' },
  { id: 'senior', name: 'Senior Secondary', stage: 'senior', student: 'rhea', a: '#1b2c52', b: '#b4722a', look: 'Theory, practical and internal columns with a subject-by-subject reading.' },
  { id: 'minimal', name: 'Modern Minimalist', stage: 'secondary', student: 'armaan', a: '#1a1a1a', b: '#d5432b', wide: true, look: 'One large result, thin rules and generous white space.' },
];
export const designOf = (id) => designs.find((d) => d.id === id);

export const palettes = [['Harbour', '#1b6f9c', '#f2a531'], ['Garden', '#2b7a4b', '#f4b942'], ['Brick', '#a5371f', '#17768a'], ['Maroon', '#6d1a28', '#a9822f'], ['Navy', '#1b2c52', '#b4722a'], ['Plum', '#5b3fa8', '#e0792b'], ['Ink', '#1a1a1a', '#d5432b']];

export const chartStyles = [['bars', 'Bars'], ['hbars', 'Side bars'], ['compare', 'Term by term'], ['dots', 'Change']];
export const fonts = [['auto', 'As designed'], ['sans', 'Modern'], ['serif', 'Formal'], ['round', 'Friendly']];

export const sectionsList = [
  ['photo', 'Student photograph'], ['admission', 'Admission number'], ['dob', 'Date of birth'], ['parents', 'Parents’ names'], ['marks', 'Marks'], ['grades', 'Grades'], ['chart', 'Charts'],
  ['cosch', 'Co-scholastic areas'], ['attendance', 'Attendance'], ['remarks', 'Teacher’s remarks'], ['signs', 'Signatures'], ['footer', 'Footer line'],
];

// data-part names in the templates, so choosing an option can light up its place on the card.
export const options = [
  ['header', 'School identity', 'Logo, name, address, contact details, headings and session, placed where you want them.'],
  ['student', 'Student details', 'Name, class, roll and admission number, parents, date of birth and the photo from the student’s record.'],
  ['marks', 'Assessment structure', 'Your exams, components and subject order. Add, rename or resize any column, and choose how a paper that does not apply is shown.'],
  ['grades', 'Grading scale', 'Your own bands, from minimum to maximum percentage, each with a grade and a description. Show marks, grades or both.'],
  ['cosch', 'Co-scholastic areas', 'Pick the areas for each class and enter a grade for every student, in every term.'],
  ['chart', 'Performance chart', 'A bar chart, upright or sideways, that reads each student’s own marks. Set its title, colours and range.'],
  ['attendance', 'Attendance and health', 'Days present and working days, with height, weight, vision and dental notes when you want them.'],
  ['remarks', 'Remarks and result', 'The teacher’s remark for each term, with the result declaration and its date.'],
  ['signs', 'Signatures and footer', 'Signature lines for the people who sign in your school, and your own closing text.'],
];

export const reality = [
  ['Change names, colours, sections and layout and see the card update', 'Drag, resize and restyle every element on an A4 page, upright or sideways, over one or more pages'],
  ['Eight demonstration designs made for this page', 'Your own templates, built from a starter layout, a blank page or your existing report card, and assigned class by class'],
  ['Marks you type here, for one fictional student', 'Marks your teachers have entered, for every student in the class'],
  ['Four chart styles, growth lines and progress wheels', 'Bar charts, upright or sideways, that read live marks. Other chart types are custom work'],
  ['Prints one sample from your browser', 'One student or a whole section, with up to 250 report cards in a single PDF'],
];

export const flow = [
  ['Configure assessment', 'Set terms, components, weightage and grade bands once.', '/school-examination-management-software', 'Examination management'],
  ['Enter marks', 'Teachers enter marks and co-scholastic grades for their own classes.', '/school-exam-marks-entry-software', 'Marks entry'],
  ['Review results', 'Check class and subject results before anything is printed.', '/exam-result-analysis-software', 'Result analysis'],
  ['Select the design', 'The template assigned to that class is ready to choose.', '#studio', 'Design studio'],
  ['Generate report cards', 'Student details, photo, marks and remarks fill the template.', '/student-360-view', 'Student 360° view'],
  ['Print or share', 'Print the PDF, or add it to the child’s documents in the app.', '/parent-app-for-schools', 'Parent mobile app'],
];

export const contexts = [
  ['print', 'Printed A4', 'The page is designed at true A4 size, so what you approve on screen is what comes out of the printer.'],
  ['desktop', 'On a computer', 'The examination team checks the exact page in the designer’s preview before generating the class.'],
  ['phone', 'In the parent app', 'Your school adds the finished PDF to the child’s documents. Families open it in the EduBridge app and can zoom in.'],
  ['pdf', 'As a PDF', 'Text and charts stay as text and shapes, so the page is sharp at any zoom and small enough to send.'],
];

export const links = [
  ['/school-exam-marks-entry-software', 'Marks entry', 'Where every figure on the card begins'],
  ['/case-studies/custom-report-card-school', 'Report card case study', 'How one school kept its own format'],
  ['/college-examination-management-software', 'College grade cards', 'SGPA, CGPA and semester transcripts'],
  ['/school-examination-management-software', 'Examination management', 'Schemes, date sheets, seating and results'],
  ['/exam-result-analysis-software', 'Exam result analysis', 'Class, subject and student comparisons'],
  ['/ai-result-analyzer-for-schools', 'AI Result Analyzer', 'Report cards and analysis from an Excel file'],
  ['/student-360-view', 'Student 360° view', 'One record behind every report card'],
  ['/parent-app-for-schools', 'Parent mobile app', 'Where families find results and documents'],
  ['/ai-assessment-evaluation-school', 'AI assessments', 'Class tests, evaluation and feedback'],
  ['/school-management-system', 'School management system', 'The platform all of this belongs to'],
];

// Carried over from the old report card software page (merged December 2026), after a check against the ERP.
// Left out: 'whole school in one PDF' (the limit is 250 cards) and automatic publishing to parents.
export const software = [
  ['Filled from exam records', 'A dynamic report card takes its marks, totals, grades, attendance and remarks from the ERP. If a mark is corrected, generate the card again and the new figure is there.'],
  ['A format for each class and term', 'Give Nursery, Class V and Class X their own layouts. Clone last year’s template, rename it and adjust what has changed.'],
  ['CBSE-style or your own structure', 'Set up theory, practical, oral, internal and graded components, with scholastic and co-scholastic areas on the same page.'],
  ['Grades from your own scale', 'The percentage picks the grade from the bands your school has set, so nobody looks it up in a table.'],
  ['Promotion and signatures', 'Print the class a student is promoted to, and leave signature lines for the class teacher, principal and parent.'],
  ['One student or a whole section', 'Generate a single PDF or up to 250 report cards together, ready to print or add to each child’s documents.'],
];

export const faqs = [
  ['What is school report card software?', 'It is software that turns the marks, grades, attendance and remarks already recorded in your school into finished report cards. In EduBridge it includes a custom report card designer, so the same system prepares the result and controls how the page looks.'],
  ['What is a dynamic report card?', 'It is a report card that fills itself from exam records instead of being typed by hand. When a mark is corrected in the ERP, you generate the card again and it shows the new total and grade.'],
  ['Can schools customize their existing report card format?', 'Yes. The visual designer lets your examination team move, resize, recolour, add or remove every element on the page, including the marks table and its columns. Changes are made on the template, so every student’s card follows.'],
  ['Can our existing report card format be configured?', 'Yes, in three ways. You can upload the PDF or image as a page background and place live fields over it, upload a PDF, Word file or picture and let AI rebuild it as an editable design, or ask our team to set it up. An AI-built layout is a starting point that your team checks before use.'],
  ['Can different classes have different report card designs?', 'Yes. Each template is assigned to the classes it is for, and can be tied to a session or reused every year. Nursery, Class VII and Class XII can each have their own design.'],
  ['Does EduBridge support Nursery and Kindergarten assessments?', 'Yes. Pre-primary formats can show development areas such as language, numbers, creative work and physical skills with grades in place of marks, together with attendance, health details and the teacher’s remarks.'],
  ['Can schools configure their own grading system?', 'Yes. You define the bands with a minimum and maximum percentage, the grade and a description. Co-scholastic areas have their own separate grades.'],
  ['Can student photographs and school logos be included?', 'Yes. The logo comes from your school profile and the photograph comes from the student’s record, so nobody has to place images one by one.'],
  ['Can report cards include performance graphs?', 'Yes. The designer has a subject-wise bar chart that reads each student’s own marks. You can set it upright or sideways and choose its colours, title and range. Other chart types shown in this demo, such as growth lines and progress wheels, are custom design work.'],
  ['Are theory and practical marks supported?', 'Yes. Theory, practical, internal and periodic components each have their own column with their own maximum marks. If a subject has no practical, that cell can be shaded, marked N/A or shown as a dash.'],
  ['Can report cards include co-scholastic grades, attendance and promotion?', 'Yes. Co-scholastic grades, attendance and the teacher’s remarks can appear beside the marks, and the final report card can show the class a student is promoted to.'],
  ['Can report cards be generated in bulk?', 'Yes. Choose the session, class and section, select the students and generate one PDF with up to 250 report cards.'],
  ['Can teachers add personalized remarks?', 'Yes. Teachers write a remark for each student in each term, and it prints on the report card. EduBridge’s AI can draft remarks for class tests, which teachers can edit. It does not write report card remarks by itself.'],
  ['Can parents view report cards on mobile devices?', 'Yes, once your school adds the finished PDF to the child’s documents. Families can then open it in the EduBridge mobile app. The app does not have a separate report card designer or report card screen for families.'],
  ['Can report cards be downloaded as PDFs?', 'Yes. The ERP creates print-ready A4 PDFs, upright or sideways, for one student or a whole section.'],
  ['Is this suitable for CBSE schools?', 'Yes. Report cards can follow a CBSE-style structure with theory, internal and co-scholastic areas. Your school decides the exact pattern, and other boards can be configured in the same way.'],
  ['Does it work for colleges?', 'Colleges use a separate semester grade card with credits, SGPA and CGPA, produced in the college examination module. The report card designer on this page is made for school classes, from Nursery to Class XII.'],
  ['Are the designs on this page included with the ERP?', 'They are demonstrations, made to show what is possible. In the ERP you begin with a starter layout, a blank page or your own format. If you like one of these designs, tell us in the demo and we will explain what it takes to set it up.'],
];
