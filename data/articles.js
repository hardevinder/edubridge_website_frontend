// Blog articles: /blog/[slug]
//
// One new article a month. Each one answers a question schools and colleges search for,
// and links to the product page that solves it (relatedPath).
// Block types: p (paragraph), h3, ul (bullets), ol (numbered steps), table ({ head, rows }), note.
// Text in a block can link to another page: [link text](/path). Titles and FAQs are plain text.
// seoTitle (optional) replaces the title in search results when the title is too long. Newest article first.

export const articles = [
  {
    slug: 'improve-school-fee-collection-track-pending-dues',
    title: 'How Schools Can Improve Fee Collection and Track Pending Dues',
    seoTitle: 'Improve School Fee Collection and Track Dues | EduBridge',
    description:
      'A practical plan for school accounts teams: clear fee schedules, a follow-up calendar, ageing of pending dues, daily matching and a short weekly review.',
    date: '2026-12-26',
    readMinutes: 9,
    relatedPath: '/school-fee-management-software',
    relatedLabel: 'School fee management software',
    sections: [
      { blocks: [
        { p: 'Most late fees are not a refusal to pay. A parent missed the circular, was unsure of the amount, thought the bus fee was included, or was waiting for a concession to be approved. Meanwhile the accounts office is working from last week’s list and calls a family that paid on Monday.' },
        { p: 'Better collection starts with better information: the right amount, a known due date and a list of dues that is correct today. This guide sets out a routine a school can start this month, on paper, in a spreadsheet or in software.' },
      ] },
      { h2: 'Step 1: Separate the four numbers people call “pending”', blocks: [
        { p: 'Ask three people how much is pending and you may get three answers, because each is counting something different. Agree on these four figures first:' },
        { table: { head: ['Figure', 'What it means', 'Example'], rows: [
          ['Expected for the session', 'All fees for the year, after concessions', '₹1,20,00,000'],
          ['Due to date', 'Instalments whose due date has passed', '₹60,00,000'],
          ['Received', 'Money collected against those instalments', '₹51,00,000'],
          ['Overdue', 'Due to date minus received', '₹9,00,000'],
        ] } },
        { p: 'In this made-up example, ₹69 lakh of the session’s fees has not come in yet, but only ₹9 lakh is late. The other ₹60 lakh is not due. Follow up the ₹9 lakh, and use the larger figure only for planning cash flow.' },
        { note: 'Keep advance payments separate. If a parent pays the next instalment early, adding it to “received” makes this instalment look better than it is.' },
      ] },
      { h2: 'Step 2: Make the fee schedule impossible to misread', blocks: [
        { p: 'Before the session begins, give every family one page that answers these questions:' },
        { ul: [
          'What is the amount for each instalment, by fee head: tuition, transport, examination and so on?',
          'What is the last date for each instalment?',
          'How can they pay, and how will they get a receipt?',
          'Is there a late fee? From which day, and how much?',
          'Whom do they contact if the amount looks wrong?',
        ] },
        { p: 'Settle concessions, sibling discounts, fee-exempt seats and transport changes before the first due date. A bill that is wrong will not be paid on time, and the parent is right to wait. Record who approved each [concession](/modules/concession-management) and why, so the same discussion does not come back next term.' },
        { p: 'Fee rules, including those on increases and late fees, differ from state to state. Check yours before you publish the schedule.' },
      ] },
      { h2: 'Step 3: Make paying easier than postponing', blocks: [
        { p: 'Watch how a payment happens at your school today. If a working parent has to take leave to stand in a queue, delay is built into the process. A few changes help:' },
        { ul: [
          'Offer more than one way to pay, including an [online payment](/modules/online-fee-payments) option',
          'Keep the counter open late, or on a Saturday, in the week of the due date',
          'Give a receipt for every payment, including part payments',
          'Show the balance after the payment on the receipt or in the parent’s app',
          'Avoid due dates that fall before most salaries are paid',
        ] },
      ] },
      { h2: 'Step 4: Follow a reminder calendar', blocks: [
        { p: 'Reminders work best when they are expected and polite, and when they stop as soon as the fee is paid. Decide the dates once and use them for every instalment:' },
        { table: { head: ['When', 'Action', 'Who'], rows: [
          ['7 days before', 'Message to all families with the amount, date and payment options', 'Accounts office'],
          ['On the due date', 'Short reminder to unpaid families only', 'Accounts office'],
          ['3 days after', 'Second message, asking whether there is a problem with the bill', 'Accounts office'],
          ['10 days after', 'Phone call. Note the reason and the date the parent promises to pay', 'Named staff member'],
          ['30 days after', 'Private meeting to agree on a written payment plan', 'Accounts head or principal'],
        ] } },
        { p: 'Refresh the unpaid list just before each message goes out. Nothing annoys a parent more than a reminder for a fee already paid.' },
        { h3: 'A reminder you can copy' },
        { note: 'Dear Parent, the second instalment for Aarav (Class 6 B) is ₹15,000 and was due on 10 July. You can pay online or at the fee counter, 8:30 am to 2 pm. If you have already paid, or the amount looks wrong, please reply or call the accounts office so that we can correct it. Thank you.' },
        { p: 'It names the child, the amount, the date and the way to pay, and it leaves room for a mistake on the school’s side. Send it to the parent, never to a class group, and do not ask a child about fees in front of others.' },
      ] },
      { h2: 'Step 5: Sort pending dues by age and reason', blocks: [
        { p: 'One total tells you how big the problem is, but not what to do on Monday morning. Group overdue fees by how late they are. Here is the same ₹9 lakh, again with made-up numbers:' },
        { table: { head: ['Days overdue', 'Families', 'Amount', 'Next step'], rows: [
          ['1–15', '70', '₹4,20,000', 'Messages only; many will pay'],
          ['16–30', '38', '₹2,40,000', 'Phone call and a promised date'],
          ['31–60', '21', '₹1,50,000', 'Meeting and a payment plan'],
          ['More than 60', '9', '₹90,000', 'Principal reviews each case'],
        ] } },
        { p: 'Now 30 families, not 138, need a personal conversation. Next to each name, write a reason: bill disputed, concession awaited, temporary difficulty, student has left, or no response. Each reason has a different owner. A disputed bill is for the accounts office to fix; a family in difficulty needs a plan, not a fourth reminder.' },
        { p: 'Bring forward last year’s unpaid balances as a separate, checked [opening balance](/modules/opening-balances). Mixed into this year’s fees, they cause arguments that nobody can settle.' },
      ] },
      { h2: 'Step 6: Match the money every day', blocks: [
        { p: 'The list of dues is only as good as yesterday’s entries. Before closing the day, the accounts office should:' },
        { ol: [
          'Count the cash and match it with cash receipts',
          'List cheques received, deposited, cleared and returned',
          'Match online payments with the gateway or bank statement, noting any that settle on a later day',
          'Check each cancelled receipt for a reason and an approval',
          'Have a second person look at the day’s total',
        ] },
        { p: 'If a cheque is returned, put the amount back in the student’s dues the same day.' },
      ] },
      { h2: 'Step 7: Hold a 20-minute review every week', blocks: [
        { p: 'The principal and the accounts head need only one page:' },
        { ul: [
          'Collected so far as a share of what is due to date. In our example, ₹51 lakh of ₹60 lakh is 85%',
          'Overdue amount by age, compared with last week',
          'Classes or bus routes where dues are concentrated',
          'Promised payment dates that have passed',
          'Bills and concessions still waiting for a decision',
        ] },
        { p: 'End with names and dates. “Accounts to follow up” is not an action. “Ms. Rana calls the 12 families in Class 9 by Thursday” is.' },
      ] },
      { h2: 'Where fee management software helps', blocks: [
        { p: 'A spreadsheet can manage a small school with one fee structure. It becomes hard to trust when there are several instalments, transport months, concessions and online payments, and more than one person editing the file.' },
        { p: '[EduBridge fee management](/school-fee-management-software) keeps fee structures, collections, concessions and student ledgers together. The accounts team can see expected, received and pending fees for the session or up to a chosen date, and send individual or bulk reminders by app, email, SMS and WhatsApp. [Fee reports](/modules/fee-reports) by day, class, fee head and payment mode export to PDF and Excel. If bus fees are a large part of your dues, see how [transport management](/school-college-transport-management-software) handles month-wise charges.' },
        { p: 'Software gives you a correct list. The phone calls, fair decisions and weekly review still belong to your team.' },
      ] },
      { h2: 'Your first week', blocks: [
        { ol: [
          'Monday: agree on the four figures and calculate them for today',
          'Tuesday: sort overdue fees by age',
          'Wednesday: correct disputed bills and pending concessions',
          'Thursday: send a clear reminder to families who are overdue',
          'Friday: call the families more than 30 days late and hold your first review',
        ] },
      ] },
    ],
    faqs: [
      { q: 'What is the difference between pending and overdue fees?', a: 'Pending usually means everything not yet received for the session, including instalments that are not due. Overdue means only the instalments whose due date has passed. Follow up overdue fees, and use the full pending figure for cash-flow planning.' },
      { q: 'How often should a school send fee reminders?', a: 'A simple pattern is one message a week before the due date, one on the date, one three days later and a phone call after about ten days. Stop as soon as the fee is paid.' },
      { q: 'How should a school handle parents who cannot pay on time?', a: 'Meet them privately, agree on smaller amounts with dates, put the plan in writing and name one person to follow it up. Keep the child out of the conversation.' },
      { q: 'What should a pending fee report show?', a: 'It should show the student, class, fee head, amount, due date, days overdue, last contact, reason for the delay and promised payment date. Sort it by days overdue so the oldest dues are seen first.' },
    ],
  },
  {
    slug: 'how-to-create-balanced-school-timetable',
    title: 'How to Create a Balanced School Timetable: A Practical Guide',
    seoTitle: 'How to Create a Balanced School Timetable | EduBridge',
    description:
      'Build a fair school timetable step by step: count periods, check teacher load, place labs and shared teachers first, spread subjects and test before publishing.',
    date: '2026-12-26',
    readMinutes: 9,
    relatedPath: '/school-timetable-software',
    relatedLabel: 'School timetable software',
    sections: [
      { blocks: [
        { p: 'A timetable can be free of clashes and still be a bad one. Class 8 has Mathematics in the last period four days a week. One teacher has six periods on Tuesday and two on Wednesday. The computer lab is empty all morning, then two classes arrive together.' },
        { p: 'A balanced timetable is fair to three groups at once: students, teachers and the rooms they share. The method below works on paper, in a spreadsheet or in software. The order of the steps matters, because the hardest things to place must go in first.' },
      ] },
      { h2: 'Step 1: Agree on what “balanced” means', blocks: [
        { p: 'Write your rules on one page before anyone fills in a period. Divide them into two lists.' },
        { h3: 'Rules that cannot be broken' },
        { ul: [
          'A teacher is in one place at a time',
          'Every subject gets its weekly number of periods',
          'Labs and the sports ground are never double-booked',
          'Part-time and shared teachers are used only when they are available',
        ] },
        { h3: 'Rules to follow as far as possible' },
        { ul: [
          'No more than three periods in a row for a teacher',
          'At least one free period a day for every teacher',
          'Demanding subjects do not always fall at the end of the day',
          'A subject is spread across the week, not packed into two days',
          'First and last periods rotate among teachers',
        ] },
        { p: 'The numbers are yours to choose. When two wishes conflict, the written order of priority decides, not the person who complains first.' },
      ] },
      { h2: 'Step 2: Count the periods for each class', blocks: [
        { p: 'Multiply working days by teaching periods. Six days of eight periods gives 48 a week, and the subjects must add up to exactly that. This is a sample for Class 8; follow your own board’s requirements for the real figures:' },
        { table: { head: ['Subject', 'Periods a week'], rows: [
          ['Mathematics', '8'],
          ['Science, including practicals', '8'],
          ['English', '7'],
          ['Social Science', '6'],
          ['Hindi', '6'],
          ['Third language', '4'],
          ['Physical Education', '3'],
          ['Computer', '2'],
          ['Art and Music', '2'],
          ['Library', '1'],
          ['Class teacher period', '1'],
          ['Total', '48'],
        ] } },
        { p: 'If the total comes to 50, settle it now. Two extra periods cannot be hidden later. An approved [syllabus breakup](/ai-syllabus-breakup-school) helps here, because it shows which subjects truly need the time.' },
      ] },
      { h2: 'Step 3: Check the teacher load before you place anyone', blocks: [
        { p: 'For each subject, multiply sections by weekly periods. Suppose Classes 6, 7 and 8 have two sections each, and every section has eight Mathematics periods:' },
        { note: '6 sections × 8 periods = 48 periods of Mathematics a week. Two teachers would take 24 each. One teacher would need all 48 slots in the week, so the plan cannot work with one, however cleverly it is arranged.' },
        { p: 'Make a load table for all staff, with teaching periods, class teacher duty, labs, clubs and exam work. Two teachers with 28 periods do not have the same load if one also runs the science lab. Move sections between teachers at this stage, while it is still a change on one line.' },
      ] },
      { h2: 'Step 4: Place the most difficult items first', blocks: [
        { p: 'Fill in the timetable in this order:' },
        { ol: [
          'Fixed events: assembly, lunch, and any weekly activity period',
          'Teachers who are part-time or shared with another branch',
          'Labs and other double periods that need consecutive slots',
          'Combined groups, such as languages or electives, where several teachers are needed together',
          'Subjects with many periods: Mathematics, Science, languages',
          'Subjects with one or two periods, which can fit into the gaps',
        ] },
        { p: 'Many timetables fail because the easy periods went in first. By the time the lab was considered, no two consecutive slots were left.' },
        { p: 'Keep a separate chart for each shared space, with the days across and the periods down. Two classes in one lab will not show up as a teacher clash if they have different teachers.' },
      ] },
      { h2: 'Step 5: Spread subjects across the day and week', blocks: [
        { p: 'Look at a class’s whole week, not one day at a time. Compare two ways to place six Social Science periods in Class 8:' },
        { table: { head: ['Day', 'Uneven plan', 'Balanced plan'], rows: [
          ['Monday', 'Periods 7 and 8', 'Period 3'],
          ['Tuesday', 'None', 'Period 6'],
          ['Wednesday', 'Periods 7 and 8', 'Period 2'],
          ['Thursday', 'None', 'Period 5'],
          ['Friday', 'Periods 7 and 8', 'Period 7'],
          ['Saturday', 'None', 'Period 4'],
        ] } },
        { p: 'Both plans have six periods. In the second, students meet the subject every day, at different times, and one holiday costs one lesson instead of two.' },
        { p: 'For subjects with eight periods in a six-day week, plan one each day and use the extra two for a practical, problem-solving or a test. Avoid placing Physical Education straight after lunch if you can.' },
      ] },
      { h2: 'Step 6: Read the timetable from the teacher’s side', blocks: [
        { p: 'Class timetables hide teacher problems. Turn the same data around and print one page for each teacher. Then look for:' },
        { ul: [
          'Four or more periods without a break',
          'One very heavy day beside a very light one',
          'No free period before lunch all week',
          'The same teacher always in the last period',
          'Long walks between buildings with no gap',
        ] },
        { p: 'Fix these by swapping, not by starting again. If Mrs. Verma has six periods on Tuesday and three on Wednesday, look for a Tuesday period in one class that can change places with a Wednesday period in the same class. Then check that both teachers are free in their new slots.' },
      ] },
      { h2: 'Step 7: Test it before you publish', blocks: [
        { ol: [
          'Add up each class’s subjects and compare them with the table from Step 2',
          'Check each teacher for double booking in every period',
          'Check the chart for each lab and shared space',
          'Ask one teacher from each department to look for practical problems',
          'Walk through one full day: who is where in Period 1, Period 2 and so on',
          'Imagine two teachers absent on your busiest day. Is anyone free to cover?',
        ] },
        { p: 'Share a draft and give staff a fixed date for comments. Ask for reasons, not preferences: “I cannot reach the lab in time from the primary block” is useful, “I prefer mornings” may not be possible.' },
      ] },
      { h2: 'Step 8: Plan for absences and mid-session changes', blocks: [
        { p: 'Decide now how cover will be arranged. A common order is a free teacher of the same subject, then a free teacher who knows the class, then anyone free with a light day. Keep a count of covers so that the same helpful person is not asked every time. Our page on [teacher substitution](/teacher-substitution-management-software) explains one way to apply such rules.' },
        { p: 'When a teacher leaves or a section is added, give the new timetable a start date and keep the old one. In March you may need to know who taught Class 9 Science in August.' },
      ] },
      { h2: 'What timetable software can and cannot do', blocks: [
        { p: 'Software is good at the checking that people find tiring. In [EduBridge school timetable software](/school-timetable-software), the coordinator arranges classes, subjects and teachers period by period. It flags a teacher booked in two places before saving, suggests fixes and shows each teacher’s load. Class and teacher timetables print as PDFs, and later changes take effect from a chosen date.' },
        { p: 'It does not generate the full timetable by itself, so your priorities from Step 1 still guide the work. Keep your lab and room chart beside it. Colleges have different needs, such as semesters, electives and lecture, lab and tutorial hours; these are covered under [college timetable software](/college-timetable-software).' },
      ] },
      { h2: 'Quick checklist', blocks: [
        { ul: [
          'Written rules, in order of priority',
          'Subject periods that add up for every class',
          'A load table for every teacher',
          'Labs, shared teachers and combined groups placed first',
          'Subjects spread across the week',
          'Teacher-wise view checked and corrected',
          'Draft tested, reviewed and published with a start date',
          'A fair method for covering absences',
        ] },
        { p: 'Exam weeks need a plan of their own. When they come around, use our guide to [making an exam seating plan](/blog/how-to-make-exam-seating-plan).' },
      ] },
    ],
    faqs: [
      { q: 'What is the first step in making a school timetable?', a: 'Write down your rules, then count the weekly periods for every class and subject. Check that you have enough teachers for those periods before you place anything.' },
      { q: 'How do you avoid clashes in a school timetable?', a: 'Place shared teachers, labs and combined groups first. Then check the timetable teacher by teacher and room by room, because a class-wise view does not show double bookings.' },
      { q: 'Should difficult subjects always be in the morning?', a: 'Not always. There are only a few morning periods, and every subject would like them. Rotate them, so that no subject or class is always left with the last period of the day.' },
      { q: 'How many periods should a teacher have in a day?', a: 'It depends on your staffing, the length of a period and any rules that apply to your school. Set a daily limit and a limit on periods in a row, protect at least one free period, and count duties such as labs and exam work too.' },
    ],
  },
  {
    slug: 'naac-iqac-documentation-guide-for-colleges',
    title: 'How Colleges Can Organise NAAC and IQAC Documentation',
    seoTitle: 'NAAC and IQAC Documentation Guide for Colleges | EduBridge',
    description:
      'Organise NAAC and IQAC documentation through the year: metric owners, file names, evidence packs, verification, action taken records and a monthly review.',
    date: '2026-12-26',
    updated: '2026-12-28',
    readMinutes: 9,
    relatedPath: '/naac-record-keeping-software',
    relatedLabel: 'NAAC record keeping software',
    sections: [
      { blocks: [
        { p: 'The seminar took place. Eighty students attended, the speaker was excellent and there were photographs. Two years later, the IQAC coordinator needs proof and finds one undated picture in a WhatsApp group. The attendance sheet was with a lecturer who has since moved to another city.' },
        { p: 'That is how most documentation trouble begins. The work was done, but nobody saved the record on the day. This guide shows how a college can collect evidence as a normal part of the year, so that writing a report means selecting records, not hunting for them.' },
      ] },
      { h2: 'What each term means', blocks: [
        { ul: [
          'NAAC: the National Assessment and Accreditation Council, which assesses and accredits higher education institutions in India',
          'IQAC: the Internal Quality Assurance Cell, the college’s own team that plans, records and reviews quality work through the year',
          'AQAR: the Annual Quality Assurance Report, prepared by an accredited institution for each year',
          'SSR: the Self Study Report, prepared by the institution when it applies for assessment',
        ] },
        { p: 'All of them draw on the same daily records. Collect a record once, label it well, and you can use it wherever it is needed.' },
        { note: 'Check the current rules first. NAAC has announced a move to Basic Accreditation and Maturity-Based Graded Levels, and formats and dates can change. Use the manual and deadlines published on naac.gov.in for your type of institution. The method below does not depend on one framework.' },
      ] },
      { h2: 'Step 1: Turn the manual into a list of owners', blocks: [
        { p: 'Take the manual that applies to you and make one row for each metric. A metric without a named owner will be empty when you need it.' },
        { table: { head: ['Area', 'Record needed', 'Owner', 'Checked by', 'Due'], rows: [
          ['Teaching and learning', 'Student strength by programme', 'Registrar', 'IQAC coordinator', '30 September'],
          ['Research', 'Publications with links', 'Research coordinator', 'HOD', 'Every quarter'],
          ['Extension', 'NSS activity reports', 'NSS officer', 'IQAC coordinator', '7 days after each event'],
          ['Student progression', 'Placement offers and joining', 'Placement officer', 'Principal’s nominee', '30 June'],
          ['Governance', 'Faculty training certificates', 'HR office', 'IQAC coordinator', 'Every quarter'],
        ] } },
        { p: 'These rows are examples. Write a person’s name beside each post, and choose a second person to check. The one who prepares a record should not be the only one to approve it.' },
      ] },
      { h2: 'Step 2: Use one folder plan and one way to name files', blocks: [
        { p: 'Arrange folders in the same order for every year: academic year, then criterion, then metric, then department. Agree on a file name that makes sense even when it is outside its folder:' },
        { note: '2026-27_Extension_Commerce_BloodDonationCamp_2026-09-18_Report.pdf' },
        { p: 'Anyone can read the year, area, department, event, date and document type. Names such as “final new 2.pdf” tell you nothing.' },
        { ul: [
          'Keep one master copy and share a link to it, not more copies',
          'If a record supports two metrics, store it once and refer to it twice',
          'Limit who can delete or replace files',
          'Keep a backup in a second place',
          'Use an official college account, never a staff member’s personal drive',
        ] },
      ] },
      { h2: 'Step 3: Collect a complete evidence pack for each event', blocks: [
        { p: 'Give departments a short list and a deadline of seven days after the event, while details are fresh:' },
        { ol: [
          'Approval or notice, with the date',
          'Programme or brochure',
          'Attendance sheet with names, classes and signatures',
          'One-page report: purpose, date, place, speaker, number of participants and outcome',
          'Two or three dated photographs with captions',
          'Feedback summary, if feedback was collected',
          'Sample certificate or letter of thanks',
        ] },
        { p: 'Check that the pack agrees with itself. If the report says 80 participants and the sheet has 64 names, correct it that week. After two years nobody will know which number was right.' },
        { p: 'Attendance sheets, feedback and student cases contain personal information. Restrict who can open them, and hide phone numbers and similar details before you publish anything on the college website.' },
      ] },
      { h2: 'Step 4: Make IQAC minutes lead to action', blocks: [
        { p: 'Many minutes record what was discussed and stop there. The next meeting then discusses it again. End each set of minutes with a table, and open the next meeting with it:' },
        { table: { head: ['Decision', 'Owner', 'Due', 'Action taken', 'Evidence'], rows: [
          ['Add remedial classes in Accountancy', 'HOD, Commerce', '15 October', 'Eight classes held for semester 3', 'Schedule and attendance'],
          ['Review student feedback on the library', 'Librarian', '30 October', 'Reading room now open until 6 pm', 'Notice and feedback summary'],
          ['Start peer learning in two departments', 'IQAC coordinator', '20 January', 'In progress', 'Plan approved'],
        ] } },
        { p: 'This is the heart of an Action Taken Report. It shows a complete loop: a problem was found, somebody acted, and there is a record of what changed. Keep the agenda, attendance, signed minutes and action table together for each meeting.' },
      ] },
      { h2: 'Step 5: Verify records while they can still be corrected', blocks: [
        { p: 'Uploading is not the same as verifying. For each file, the checker should ask:' },
        { ul: [
          'Does it prove this metric, or only mention it?',
          'Does it belong to the right academic year?',
          'Is it readable, complete and signed where it should be?',
          'Do its figures match the data sheet and other offices?',
          'Does the link open from a computer outside the college?',
        ] },
        { p: 'Use a few plain statuses: Pending, Uploaded, Needs correction, Verified. When you return a file, say exactly what is missing. “Attendance sheet has no date” gets a faster result than “incomplete”.' },
        { p: 'Also agree on one source for every number. Student strength should come from the registrar and placements from the placement cell. If the website, the report and the data sheet show three different totals, expect questions.' },
      ] },
      { h2: 'Step 6: Spread the work across the year', blocks: [
        { table: { head: ['Time', 'What to do'], rows: [
          ['Start of the year', 'Read the current manual, confirm owners, create folders, plan IQAC meetings'],
          ['Every month', 'Collect event packs and review overdue records for 30 minutes'],
          ['Every quarter', 'Hold the IQAC meeting, update actions, check research and training records'],
          ['End of each semester', 'Add results, feedback analysis and action taken'],
          ['End of the year', 'Freeze the figures, verify remaining files, draft the annual report'],
          ['Before submission', 'Test every link, match every number, get the approvals your college needs'],
        ] } },
        { p: 'In the monthly review, look only at three lists: records that are overdue, files returned for correction and actions past their date. Send each HOD their own list, not the whole college’s.' },
      ] },
      { h2: 'If you are already behind', blocks: [
        { ol: [
          'List every metric and mark it green (verified), amber (partly ready) or red (nothing found)',
          'Start with records held by people who may leave or retire soon',
          'Collect from central offices first: admissions, examinations, HR, accounts and library',
          'Ask departments for their five most important events, then complete the rest',
          'Where a record does not exist, say so and fix the process for next year',
        ] },
        { p: 'Never create or backdate a document to fill a gap. An honest gap can be explained. A false record puts the credibility of all the others at risk.' },
      ] },
      { h2: 'Where a college ERP helps', blocks: [
        { p: 'Shared folders can work well for a small college with a disciplined coordinator. As departments and years add up, the difficult part is knowing who owes what and which files have been checked.' },
        { p: 'With [EduBridge NAAC record keeping](/naac-record-keeping-software), a college can set up its own criteria and metrics, give each one an owner and target date, and collect files or links as evidence. A coordinator accepts each file or returns it with a remark. Some counts, such as student strength, publications and [placements](/college-placement-management-software), can be read from the ERP. The [IQAC workspace](/iqac-management-software) records meetings, audits, action taken and review dates, and the [HOD workspace](/roles/hod) supports department records.' },
        { p: 'There are limits. EduBridge can export SSR and AQAR preparation drafts compiled from saved records, but these are not in NAAC’s official format. It does not submit the reports, it is not endorsed by or integrated with NAAC, and it cannot promise a grade. Your team still completes the final reports, working from records that are easier to find and trust.' },
      ] },
      { h2: 'Start with one department this week', blocks: [
        { p: 'Choose one willing department and its last three events. Build three evidence packs, name the files properly and have a second person verify them. Note what was missing, adjust your checklist and then share it with the whole college. A small working example will teach more than a long circular.' },
      ] },
    ],
    faqs: [
      { q: 'What is the difference between NAAC and IQAC?', a: 'NAAC is the national body that assesses and accredits higher education institutions. The IQAC is a team inside the college that plans, records and reviews quality work, and usually leads the preparation of the AQAR.' },
      { q: 'What documents should a college keep for each event?', a: 'Keep the approval or notice, programme, signed attendance sheet, a one-page report, dated photographs with captions, a feedback summary and a sample certificate, all under one clear file name.' },
      { q: 'Who should be responsible for NAAC documentation?', a: 'The coordinator manages the process, but each metric should have a named owner in the department or office where the work happens, and a second person to verify the record.' },
      { q: 'Can software prepare the AQAR or SSR for us?', a: 'EduBridge can export a preparation draft of either report, compiled from the records you have saved. It is a starting point, not the finished report. Your college reviews and completes the reports and submits them as NAAC requires.' },
    ],
  },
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
