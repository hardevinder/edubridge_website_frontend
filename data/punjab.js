// Copy for /best-school-erp-punjab. Local facts come from data/locations.js, the contact page and /pricing.
// - The URL says "best", the page does not: it helps a school compare, and never calls EduBridge the best.
// - Punjabi and Hindi work only in the places listed in `languages` (checked in the ERP code, 26 Dec 2026).
//   The ERP has no language switcher, so do not write that its screens or menus are in Punjabi or Hindi.
// - Do not add client counts, school names or an on-site support promise without confirmation.
import { videos as allVideos } from './schoolSystem.js';

export const sections = [
  ['connected', 'One system'], ['mohali', 'Mohali team'], ['boards', 'Boards'], ['languages', 'Punjabi & Hindi'], ['cities', 'Cities'],
  ['choose', 'How to choose'], ['videos', 'Videos'], ['brochure', 'Brochure'], ['faq', 'FAQs'],
];

// Outline of Punjab simplified from Natural Earth 1:10m (public domain), drawn in a 520 x 580 box.
export const land = 'M246 80L249 68L256 58L255 54L246 45L261 44L270 40L270 45L279 51L291 37L297 33L311 31L316 27L319 20L337 10L346 29L324 44L316 53L298 60L298 71L305 72L292 93L312 97L341 113L355 138L349 140L348 145L372 190L386 233L393 239L400 237L405 238L408 231L412 230L413 219L419 216L432 240L436 239L440 243L445 242L448 249L453 245L455 254L462 256L458 264L458 272L461 277L459 284L460 292L485 315L490 324L495 327L492 337L481 336L475 339L473 342L487 359L498 358L500 364L505 368L505 384L508 389L506 394L506 416L501 418L495 406L482 405L478 407L477 414L480 417L479 420L447 442L450 445L455 440L464 448L462 460L447 471L441 470L434 467L428 453L426 451L423 453L424 458L421 464L415 460L413 465L410 467L395 461L394 465L401 470L396 472L396 476L389 497L392 505L397 511L374 524L367 532L353 536L342 534L336 524L327 519L316 523L314 529L311 530L296 531L271 523L254 546L254 550L250 551L246 556L247 566L238 570L236 570L226 546L232 542L232 535L237 534L229 518L224 520L222 526L214 519L213 511L215 504L213 500L209 508L197 511L188 504L185 496L172 493L168 489L151 493L141 503L98 494L17 490L19 480L31 461L32 453L31 449L27 448L21 429L18 424L10 420L12 416L20 412L19 407L24 407L36 390L45 386L47 371L54 364L62 361L67 351L79 337L77 332L84 328L87 317L91 316L101 317L107 307L120 304L127 296L130 289L143 281L136 275L123 275L118 264L122 240L136 210L126 181L115 163L122 151L125 141L144 126L149 117L163 119L170 103L177 106L180 102L191 102L196 96L203 95L202 90L205 89L215 93L220 90L226 91L226 87L230 84L238 80Z';
// x, y: position in the same box. side: where the name sits. bend: control point of the line from Mohali.
export const cities = [
  { slug: 'mohali-chandigarh', name: 'Mohali & Chandigarh', x: 480, y: 350, side: 'end', text: 'Our office is in SAS Nagar. The Tricity spans Punjab, Haryana and a Union Territory, so board and fee rules can differ between campuses.' },
  { slug: 'ludhiana', name: 'Ludhiana', x: 336, y: 316, side: 'left', bend: [410, 300], text: 'Large private schools and multi-branch groups, with big fee collections and long bus routes.' },
  { slug: 'amritsar', name: 'Amritsar', x: 177, y: 178, side: 'top', bend: [400, 170], text: 'Old institutions and new CBSE schools, many teaching in English and Punjabi side by side.' },
  { slug: 'jalandhar', name: 'Jalandhar', x: 292, y: 235, side: 'left', bend: [400, 250], text: 'A dense mix of schools across Doaba, where quick admission follow-up matters.' },
  { slug: 'patiala', name: 'Patiala', x: 424, y: 422, side: 'left', bend: [470, 400], text: 'A university town where schools need simple fee and report card work.' },
  { slug: 'bathinda', name: 'Bathinda', x: 190, y: 447, side: 'bottom', bend: [320, 350], text: 'Schools across Malwa that bring students from many surrounding villages by bus.' },
];

export const flows = [
  { id: 'bus', name: 'The bus leaves', steps: [['Driver starts the trip', 'The driver app shows the route, stops and student list.'], ['Parents follow the bus', 'They see its live location on a map in the app.'], ['An alert goes out', 'Families are told when the bus is near their stop.'], ['Attendance is marked', 'Pickup and drop records reach the transport office.']], saves: 'Helpful on foggy mornings, when families want to know where the bus is.', href: '/school-college-transport-management-software', label: 'Transport management' },
  { id: 'fee', name: 'A fee is paid', steps: [['Parent pays', 'Online or at the school counter.'], ['Receipt is issued', 'The payment goes into the student’s ledger.'], ['Dues update', 'The balance changes for the accounts team.'], ['Reports follow', 'Collections can be exported to PDF or Excel.']], saves: 'Reminders for remaining dues can go by app, SMS, email or WhatsApp.', href: '/school-fee-management-software', label: 'Fee management' },
  { id: 'attendance', name: 'Attendance is marked', steps: [['Teacher marks the class', 'On the web or in the staff app.'], ['The office sees it', 'Class-wise attendance is ready without a register.'], ['Parents can check', 'The day appears in the family’s app.'], ['The record stays', 'It can be shown on the report card.']], saves: 'One entry in the morning instead of a register, a list and a phone call.', href: '/school-attendance-management-software', label: 'Attendance management' },
  { id: 'exam', name: 'Marks are entered', steps: [['Teachers enter marks', 'By subject and component, on web or mobile.'], ['The school locks them', 'Authorised staff control later changes.'], ['Results are compared', 'By class, subject, student and exam.'], ['Report cards print', 'In the format your school designed.']], saves: 'The same marks serve the result meeting and the report card.', href: '/school-examination-management-software', label: 'Exam management' },
  { id: 'parent', name: 'Homework is given', steps: [['Teacher writes the diary', 'Homework and remarks for the class.'], ['Families see it', 'In the app on their own phone.'], ['Work is submitted', 'Students can upload assignments.'], ['Progress is shared', 'Published test results appear with feedback.']], saves: 'Parents get school updates in one place instead of several message groups.', href: '/parent-app-for-schools', label: 'Parent app' },
];

export const steps = [
  ['Demo', 'See EduBridge with your own classes, fees and exam pattern, online or in person.'],
  ['Setup', 'We configure your board, classes, fee structures, exam schemes and branded apps.'],
  ['Data migration', 'Student, staff and fee records come in from Excel or your old software.'],
  ['Training', 'Admin staff, teachers and principals are trained for their own roles.'],
  ['Support', 'The Mohali team stays with you after launch for questions and changes.'],
];

export const boards = [
  ['PSEB schools', 'Set up subjects, terms, marks and report cards for Punjab School Education Board classes.', '/state-board-school-erp-lms', 'ERP for state board schools'],
  ['CBSE schools', 'Connect the syllabus, assessments, exams and report cards with the LMS.', '/cbse-school-erp-lms', 'CBSE school ERP and LMS'],
  ['ICSE schools', 'Define your own components, grades and formats for schools affiliated to CISCE.', '/custom-report-card-designer-school', 'Report card designer'],
];

export const languages = [
  { t: 'Test questions', x: 'Teachers can ask AI for questions on a lesson topic in Punjabi, Hindi or English, then edit them.', href: '/ai-lesson-plan-generator-school', link: 'AI lesson plans and tests' },
  { t: 'Admission questions', x: 'The website chatbot replies in the visitor’s language, including Punjabi in Gurmukhi or Roman script.', href: '/ai-chatbot', link: 'AI website chatbot' },
  { t: 'Field visits', x: 'Admission staff can speak a visit note in Punjabi, Hindi or English. The app drafts it for review.', href: '/fieldpro', link: 'EduBridge FieldPro' },
];

export const checks = [
  ['Who will support us, and from where?', 'Ask for the names, phone number and hours of the support team.'],
  ['Does it fit our board?', 'Bring last year’s report card and ask to see the same structure set up.'],
  ['Can parents follow the bus?', 'Look at the parent app and the driver app, not only the office screen.'],
  ['How are part payments and dues handled?', 'Test one student with a concession, a bus fee and a late instalment.'],
  ['Will our old data come across?', 'Ask which records are moved, who checks them and how long it takes.'],
  ['What does the price include?', 'Ask about apps, training, student limits and every extra charge, in writing.'],
];

export const videos = ['2RFH3EOK8Kc', '8um_6WRSo7s', 'CFQK358Nlr4', 'jX8am6fMDHk', 'JGlX1PpvmOI'].map((id) => allVideos.find((v) => v.id === id));

export const related = [
  ['/school-management-system', 'School management system guide'], ['/school-timetable-software', 'School timetable software'],
  ['/school-admission-management-software', 'School admission software'], ['/ai-school-management-software', 'AI tools for schools'],
  ['/ai-assessment-evaluation-school', 'AI assessment and evaluation'], ['/ai-entrance-exam-software', 'AI entrance exam software'],
  ['/college-erp', 'College ERP'], ['/case-studies', 'Case studies'],
];

export const faqs = [
  { q: 'Is EduBridge suitable for schools in Punjab?', a: 'Yes. EduBridge connects fees, attendance, academics, exams, transport and parent communication for schools in Punjab. Implementation and support are coordinated from our office in SAS Nagar, Mohali.' },
  { q: 'Which is the best school ERP in Punjab?', a: 'It depends on your school. Compare how each system handles your board, fees, transport and old data, who will support you after launch and what the price includes. Ask every company to show these with your own examples, and judge EduBridge the same way.' },
  { q: 'Can Punjab schools use EduBridge for both CBSE and state-board processes?', a: 'Yes. Academic and examination structures can be configured around the institution’s board, terms, subjects, grading and reporting requirements. A group with schools under different boards can set up each one separately.' },
  { q: 'Does EduBridge work in Punjabi and Hindi?', a: 'In some places. AI can write lesson questions in Punjabi, Hindi or English, the website chatbot replies in all three, and FieldPro accepts spoken notes in all three. The ERP screens are in English.' },
  { q: 'How much does school management software cost in Punjab?', a: 'EduBridge costs ₹10,000 per month for up to 1,000 students, with all modules and branded iOS and Android apps included. Larger schools and groups get a custom quote.' },
  { q: 'Can EduBridge be configured around our existing process?', a: 'Yes. Academic, administrative and operational workflows can be configured to suit the school’s structure, roles and policies.' },
  { q: 'Does EduBridge replace teacher judgement with AI?', a: 'No. AI prepares drafts and suggests marks. Teachers or authorised staff review the output and keep the final decision.' },
  { q: 'Does EduBridge include both ERP and LMS capabilities?', a: 'Yes. School operations, learning, assessments and academic planning are part of the same platform, with a workspace for each role.' },
];
