// Copy and demo data for /library. Checked against the ERP code (libraryController, LibraryManagement.jsx, library_screen.dart) on 2026-12-25.
// NOT in the product, so never claim it here: camera or QR scanning, label printing, renewal, reservations (only a "reserved" copy status),
// borrowing limits, bulk book import, issue/return/overdue notifications, fine payment entry or posting fines to fees, stock verification,
// purchase orders, e-books, catalogue search for students, popular-book / monthly-trend / class-wise / department-wise reports, exports.
// The API also holds language, edition, year, copy condition and "damaged" returns, but the librarian's screen has no fields for them.

export const START = '2027-01-11'; // demo "today", a Monday

// [accession, title, author, category, rack, shelf, price, copies, spine colour, spine height %]
export const books = [
  ['LIB-0101', 'Malgudi Days', 'R. K. Narayan', 'Indian fiction', 'A', '2', 250, 4, '#7d1d3f', 88],
  ['LIB-0102', 'The Blue Umbrella', 'Ruskin Bond', 'Young readers', 'A', '1', 175, 4, '#1f4e79', 70],
  ['LIB-0103', 'Wings of Fire', 'A. P. J. Abdul Kalam', 'Biography', 'B', '1', 350, 5, '#b4541a', 92],
  ['LIB-0104', 'Panchatantra Stories', 'Vishnu Sharma', 'Young readers', 'A', '1', 220, 3, '#2f6b4f', 76],
  ['LIB-0105', 'The Discovery of India', 'Jawaharlal Nehru', 'History', 'B', '3', 599, 3, '#3b3a5e', 98],
  ['LIB-0106', 'Gitanjali', 'Rabindranath Tagore', 'Poetry', 'A', '3', 199, 3, '#8a6a1c', 66],
  ['LIB-0107', 'A Brief History of Time', 'Stephen Hawking', 'Science', 'C', '1', 499, 3, '#20242f', 84],
  ['LIB-0108', 'Introduction to Algorithms', 'Cormen and others', 'Computer science', 'C', '2', 1450, 3, '#6b2737', 100],
].map(([acc, title, author, category, rack, shelf, price, copies, color, h]) => ({ acc, title, author, category, rack, shelf, price, copies, color, h }));

export const members = [
  { type: 'student', id: 'EB-2041', name: 'Aarav Mehta', detail: 'Class 6 - A' },
  { type: 'student', id: 'EB-2198', name: 'Meher Gill', detail: 'Class 7 - B' },
  { type: 'student', id: 'EB-1750', name: 'Kabir Nair', detail: 'Class 9 - A' },
  { type: 'student', id: 'EB-1822', name: 'Zoya Khan', detail: 'Class 10 - C' },
  { type: 'student', id: 'BC-3107', name: 'Rohan Das', detail: 'BCA - Semester 3' },
  { type: 'employee', id: 'EMP-031', name: 'Neha Verma', detail: 'TGT English' },
  { type: 'employee', id: 'EMP-044', name: 'Dr. Arjun Rao', detail: 'Assistant Professor' },
];
export const memberTypes = [['student', 'Student'], ['employee', 'Employee'], ['external', 'External']];

// [copy barcode, member id, issued, due, returned, fine per day, status]
export const seed = [
  ['LIB-0101-001', 'EB-2041', '2027-01-04', '2027-01-18', null, 2, 'issued'],
  ['LIB-0103-001', 'EB-1750', '2026-12-21', '2027-01-04', null, 2, 'issued'],
  ['LIB-0103-002', 'EMP-031', '2027-01-07', '2027-02-06', null, 0, 'issued'],
  ['LIB-0107-001', 'EB-1822', '2026-12-26', '2027-01-09', null, 5, 'issued'],
  ['LIB-0108-001', 'BC-3107', '2027-01-08', '2027-01-22', null, 5, 'issued'],
  ['LIB-0105-001', 'EMP-044', '2027-01-05', '2027-02-04', null, 0, 'issued'],
  ['LIB-0102-001', 'EB-2198', '2026-12-18', '2027-01-01', '2026-12-30', 2, 'returned'],
  ['LIB-0104-003', 'EB-2198', '2026-11-20', '2026-12-04', null, 2, 'lost'],
];

export const catalogueFields = [
  ['Accession number', 'Unique for every title. The system refuses a duplicate.'],
  ['ISBN and publisher', 'Recorded with the title, so the right version is easy to find.'],
  ['Category', 'Your own words: Science, Biography, Young readers. Search picks them up.'],
  ['Rack, shelf and location', 'Where the book lives, so anyone at the desk can fetch it.'],
  ['Price', 'Kept with each copy for the day one goes missing.'],
  ['Number of copies', 'Enter five and five copies are created, each with its own barcode number.'],
];

export const statuses = [
  ['available', 'Available', 'On the shelf and ready to issue'],
  ['issued', 'Issued', 'With a borrower, against a due date'],
  ['reserved', 'Reserved', 'Set aside by the library, so it cannot be issued'],
  ['damaged', 'Damaged', 'Kept out of circulation'],
  ['lost', 'Lost', 'Marked from the loan it was lost on'],
  ['inactive', 'Inactive', 'Withdrawn, but its history stays'],
];

export const audiences = {
  school: {
    label: 'School', lead: 'From the Class 1 story corner to the board-year reference shelf.', shelf: ['LIB-0102', 'LIB-0104', 'LIB-0101', 'LIB-0106'],
    points: [
      ['Class and section beside every pupil', 'Search a name or admission number and see the class before you issue.'],
      ['Categories by reading level', 'You choose the category names, so “Young readers” or “Class 3 to 5” works from day one.'],
      ['Teachers borrow too', 'Staff are found by name or employee ID, with a loan period of your choice.'],
      ['Each pupil’s borrowing history', 'Every book taken, returned or lost stays on the record.'],
      ['Visible at home', 'Issued books, due dates and fines show in the student app under the pupil’s own login.'],
    ],
  },
  college: {
    label: 'College', lead: 'Expensive reference copies, long faculty loans and a clean exit in the final semester.', shelf: ['LIB-0108', 'LIB-0107', 'LIB-0105', 'LIB-0103'],
    points: [
      ['Copy-level control of costly titles', 'Three copies of one reference book are three separate records, each with a price.'],
      ['A loan period for each loan', 'Fourteen days for a student, a full term for faculty. You set it at the desk.'],
      ['Subject categories for reference books', 'Group titles under the categories your departments already use.'],
      ['Guest and external borrowers', 'Issue to a visiting scholar with a name and phone number, without creating an account.'],
      ['Library clearance before the degree', 'The library is one of the offices that clears a student in EduBridge’s graduation no-dues process.'],
    ],
  },
};

export const roles = [
  { id: 'librarian', label: 'Librarian', can: 'Runs the desk', where: 'Web, on a desktop, tablet or phone browser', does: ['Add titles and copies', 'Issue, return and mark a book lost', 'Work through the overdue and fine list', 'See the status of every copy'] },
  { id: 'principal', label: 'Principal or director', can: 'Sees everything, changes nothing', where: 'Web, view only', does: ['Titles, copies, issued, overdue and lost at a glance', 'Open any loan or book record', 'Ask the AI assistant which books are overdue'] },
  { id: 'teacher', label: 'Teacher or faculty', can: 'Sees own loans', where: 'My Library on the web and in the staff app', does: ['Books issued to them, with due dates', 'Past loans and returns', 'Any fine on their account'] },
  { id: 'student', label: 'Student', can: 'Sees own loans', where: 'My Library on the web and in the student app', does: ['Books on loan and when they are due', 'Returned, overdue and lost books', 'The fine so far, updated each day'] },
  { id: 'parent', label: 'Parent', can: 'Sees the child’s loans', where: 'The student app, signed in as the child', does: ['Which library books are at home', 'The date each one is due', 'A fine before it grows'] },
];

export const flow = [
  ['Add book', 'Enter the title once with its accession number and the number of copies.'],
  ['Catalogue', 'Author, category, ISBN, publisher, rack and shelf go on the same record.'],
  ['Search', 'Find it by title, author, accession number, ISBN, category or copy barcode.'],
  ['Issue', 'Pick the borrower, confirm the days and the fine, and the due date is set.'],
  ['Track', 'The copy shows as issued everywhere. After the due date it turns overdue.'],
  ['Return', 'One click closes the loan, works out the fine and frees the copy.'],
  ['Analyse', 'See what is available, issued, overdue and lost, and act on the list.'],
];

export const connections = [
  ['/student-information-system-school', 'Student records', 'Borrowers come from your admission register. There is no second member list to maintain.'],
  ['/school-hr-payroll-software', 'Staff records', 'Teachers and faculty are found by name, phone, designation or employee ID.'],
  ['/parent-app-for-schools', 'Parent and student app', 'My Library shows loans, due dates and fines on the phone.'],
  ['/ai-school-management-software', 'AI assistant for principals', 'Ask about issued or overdue books and get the live list.'],
  ['/college-alumni-management-software', 'Graduation no-dues', 'The library gives its clearance before a college student leaves.'],
  ['/lms', 'LMS', 'Digital notes and study material live in the LMS, beside the physical library.'],
  ['/school-college-inventory-management-software', 'Inventory', 'Furniture, lab items and stores stay in their own stock register.'],
  ['/roles/library', 'Librarian role', 'What the library login can open across EduBridge.'],
];

export const features = ['Book catalogue with accession numbers and ISBN', 'Multiple copies with individual barcode numbers', 'Rack, shelf and location records', 'Book and borrower search', 'Book issue and return', 'Due dates and overdue tracking', 'Overdue fine calculation', 'Lost book records', 'Student, staff and external borrowers', 'Borrowing history', 'Copy status report', 'My Library for students and teachers'];

export const faqs = [
  { q: 'What is library management software?', a: 'It is a system that keeps a library’s catalogue, copies, borrowers and loans in one place. It replaces the accession register, borrower cards and fine notebook, so anyone at the desk can see where a book is and when it is due.' },
  { q: 'How does school library management software work?', a: 'The librarian adds each title once and says how many copies there are. Books are then issued to students or staff who already exist in the ERP. The system sets the due date, marks the copy as issued, flags it when it is late and works out the fine on return.' },
  { q: 'Can colleges use EduBridge library software?', a: 'Yes. Colleges use the same library module for students, faculty and external borrowers, with a loan period set for each loan. The library is also one of the offices that clears a student in the graduation no-dues process.' },
  { q: 'How are books issued and returned?', a: 'To issue, search for the book and the borrower, check the number of days and the fine per day, and confirm. The default loan is 14 days and can be changed each time. To return, click Return beside the loan. The copy becomes available at once.' },
  { q: 'Can librarians track overdue books?', a: 'Yes. A loan is marked overdue the day after its due date and is counted on the dashboard. The Fines screen lists only overdue loans, with the borrower, the due date and the fine so far.' },
  { q: 'Can we manage multiple copies of the same book?', a: 'Yes. A title can have any number of copies. Each copy has its own barcode number and its own status, so you know which one is with whom.' },
  { q: 'Does the library module support barcode or QR scanning?', a: 'Every copy has a unique barcode number, and the desk can find or issue a copy by that number. Camera scanning, QR codes and label printing are not part of the module today. If you use a handheld barcode scanner, ask us to check it with you during the demo.' },
  { q: 'Can students search for available books?', a: 'Not at present. Students see their own loans, due dates, history and fines in My Library. Searching the full catalogue and checking availability is done by library staff, administrators and teachers with access.' },
  { q: 'Can library fines be managed digitally?', a: 'The fine is calculated for you: days late multiplied by the rate set when the book was issued. It is shown to the librarian and the borrower and saved when the book comes back. Collecting the money and adding it to the fee bill are not part of the library screen today.' },
  { q: 'Does the system send return reminders?', a: 'The library module does not send automatic reminders today. Due dates and overdue books are visible in My Library, and the librarian has a ready list of overdue borrowers to follow up.' },
  { q: 'Does the library connect with the school ERP?', a: 'Yes, it is part of the ERP. Borrowers come from student and employee records, access follows user roles, and students and teachers see their loans in the EduBridge app.' },
  { q: 'What happens when a book is lost?', a: 'The librarian marks the loan as lost. The copy leaves circulation, the loss is counted on the dashboard, and the record keeps the borrower and dates. The price stored with the copy helps you decide the replacement cost.' },
  { q: 'Is the library software accessible on mobile devices?', a: 'Yes. The librarian’s screens open in any modern browser, including on a tablet or phone. Students and teachers also have My Library in the Android and iOS apps.' },
  { q: 'How can our institution request a demo?', a: 'Use Book a Free Demo on this page, or call or WhatsApp us on +91 94178 73297. We will walk through your library’s way of working and show the module live.' },
];
