// Default content for /fieldpro. The admin panel (/admin/fieldpro) can override any of it at
// runtime; overrides are saved outside git (see lib/cms/fieldproStore.js) and merged over these.
//
// Features were verified on 2026-12-17 against ~/EduBridge-Admissions-CRM (mobile/lib/features,
// backend controllers, FEATURE_PARITY_MATRIX.md, SECURITY_AND_PRIVACY.md, KNOWN_LIMITATIONS.md):
// Android only, no iOS; not yet on Google Play (release signing pending), so no download link;
// location is read once at check-in / check-out only, never in the background.

export const FIELDPRO_PATH = '/fieldpro';

const shot = (file, alt) => ({ src: `/images/fieldpro/${file}.webp`, alt, w: 540, h: 1140 });

export const fieldproDefaults = {
  seo: {
    title: 'Admission Field Force Management Software | EduBridge FieldPro',
    description: 'Manage admission field teams with EduBridge FieldPro: AI student register scanning, field visits, enquiries, targets, approvals and Android mobile apps.',
    ogImage: '/images/fieldpro/og-fieldpro.jpg',
  },
  hero: {
    brand: 'EduBridge FieldPro',
    heading: 'AI-Powered Admission Field Force Management Software',
    subheading: 'Empower Your Field Executives. Enable Your Managers. Transform Your Admissions.',
    description: 'EduBridge FieldPro gives schools, colleges and universities two connected Android apps for their admission field teams. Executives scan handwritten student registers with AI, record visits, follow up enquiries and submit expenses. Managers plan activities, set targets, approve scanned records and expenses, and see the whole team’s performance, all in the same Admissions CRM.',
  },
  ctas: {
    demoLabel: 'Book a Live Demo',
    callbackLabel: 'Request a Callback',
    teamLabel: 'Talk to Our Team',
    crmLabel: 'Explore Admissions CRM',
    crmHref: '/admission-crm',
    videoLabel: 'Watch Product Demo',
  },
  downloads: {
    // Empty until the apps are published. When set, a "Get it on Google Play" button appears.
    android: '',
  },
  videos: {
    executive: {
      url: 'https://www.youtube.com/shorts/QiGTKprG8Sk',
      title: 'AI Field Executive App for School & College Admissions | EduBridge FieldPro CRM',
      summary: 'See a field executive scan a handwritten student register with AI, verify the records, check in at a school and follow up enquiries.',
      // Verified from YouTube on 2026-12-17. Required for VideoObject structured data.
      uploadDate: '2026-12-16T22:51:02-08:00',
      duration: 'PT57S',
    },
    manager: {
      url: '',
      title: 'EduBridge FieldPro Field Manager App',
      summary: 'See a field manager plan visits, set targets, approve scanned records and expenses, and review team performance.',
      uploadDate: '',
      duration: '',
    },
  },
  screenshots: {
    executive: [
      shot('executive-home', 'Field Executive app home: quick actions for new enquiry, scan student register, scan form, voice enquiry, record field visit, and monthly stats'),
      shot('executive-enquiries', 'Field Executive app enquiry list with search, overdue and due-today filters, and hot, warm and cold priorities (synthetic data)'),
      shot('executive-enquiry-detail', 'Enquiry detail in the Field Executive app with call, WhatsApp, follow-up and status actions and a timeline'),
      shot('executive-offline-followup', 'Recording a follow-up offline in the Field Executive app: call, WhatsApp, meeting, campus visit, email, with next follow-up date'),
      shot('executive-visit-checked-in', 'Field visit in progress at a school with a Check out and report button'),
    ],
    manager: [
      shot('manager-home', 'Field Manager app dashboard: quick actions including approvals, and team enquiries, field visits, admissions and expenses this month'),
      shot('manager-team', 'Field Manager app My team screen: executives in the field now and a monthly leaderboard with enquiries, admissions, visits and conversion'),
    ],
  },
  executiveFeatures: [
    { key: 'dashboard', icon: 'LayoutDashboard', title: 'Executive dashboard', text: 'A personal “My day” home screen with everything for today.', points: ['Monthly enquiries, visits and admissions with conversion', 'Today’s and overdue follow-ups', 'Today’s planned activities', 'AI-suggested priorities: who to contact next', 'One-tap quick actions for every main task'] },
    { key: 'smartscan', icon: 'ScanLine', title: 'AI SmartScan: bulk student register scanning', text: 'Turn a handwritten student register into verified enquiries in minutes instead of hours of typing.', points: ['Capture register pages with the camera or upload photos, PDFs or Excel/CSV', 'Scan many pages in one batch', 'On-device quality check flags blurry or dark pages before upload', 'AI extracts many student records from each page', 'Unclear values are highlighted against the page image', 'Edit any field, then verify or skip each record', 'Possible duplicates flagged against existing enquiries', 'Manager approval before a controlled import into the CRM', 'Scans queue offline and upload when you are back online'] },
    { key: 'formscan', icon: 'FileScan', title: 'Individual form scanning', text: 'Scan one handwritten or printed enquiry form, or a business card.', points: ['AI reads the form', 'Pre-fills a new enquiry', 'Review and correct before saving'] },
    { key: 'voice', icon: 'Mic', title: 'Voice-powered enquiries', text: 'Speak instead of typing after a meeting.', points: ['English, Hindi and Punjabi', 'Creates a draft enquiry, follow-up or visit note', 'Review every field before saving', 'Asks for consent first; never records calls'] },
    { key: 'enquiries', icon: 'Users', title: 'Enquiry management', text: 'Every enquiry the executive created or owns, on the phone.', points: ['Create enquiries with a duplicate warning', 'Search by name, phone, email or city', 'Filters: overdue, due today, new; sort options', 'Update status (field roles cannot mark Admitted)', 'Hot, warm and cold priority', 'Follow-ups by call, WhatsApp, meeting, campus visit or email', 'Timeline of all contact history and documents', 'Follow-up reminders on the phone'] },
    { key: 'visits', icon: 'MapPin', title: 'Field visit management', text: 'Check in when you arrive, check out with a report when you leave.', points: ['Check-in and check-out, with location read once only if you choose', 'School, college and coaching institute visits', 'Outcome: positive, follow-up required, not interested, completed', 'Students met and discussion remarks', 'Next visit date (required when a follow-up is needed)', 'Visit history and visit reports'] },
    { key: 'planner', icon: 'CalendarCheck', title: 'Field activity planner', text: 'The day’s plan, set by the executive or their manager.', points: ['School, college and coaching visits, principal meetings, presentations, education fairs, counselling and follow-ups', 'Objective and expected enquiries for each activity', 'Status: planned, in progress, completed, postponed or cancelled', 'Upcoming activities at a glance'] },
    { key: 'qr', icon: 'QrCode', title: 'QR-based student registration', text: 'Collect enquiries at schools, seminars and education fairs.', points: ['Create a QR code for an event or visit', 'Students or parents fill in their own enquiry after giving consent', 'Share the link on WhatsApp or copy it', 'Registrations arrive in your enquiry list, linked to you', 'Switch registrations on or off'] },
    { key: 'expenses', icon: 'Receipt', title: 'Expense management', text: 'Claim field expenses without paper.', points: ['Travel (with distance in km), food, accommodation, printing, event, communication and other', 'Photograph the receipt', 'Save as draft or submit', 'Track submitted, approved and rejected claims', 'Edit and resubmit rejected claims'] },
    { key: 'targets', icon: 'Target', title: 'Targets and achievements', text: 'Know exactly where you stand this month.', points: ['Enquiry, visit and admission targets', 'Progress for the current period', 'Earlier periods for comparison', 'Personal performance view'] },
    { key: 'insights', icon: 'Sparkles', title: 'AI insights', text: 'Advisory suggestions; the AI never changes a status or approves anything.', points: ['Who to contact next, with the reasons', 'Overdue follow-up alerts', 'New enquiries not contacted for 2+ days', 'Possible duplicate phone numbers', 'Scores use follow-up timing, stage, priority and recency, never personal attributes'] },
    { key: 'utilities', icon: 'Settings', title: 'Daily report & utilities', text: 'The small things that keep a field team running.', points: ['Daily report with an AI summary', 'Notifications and local follow-up reminders', 'Profile, sessions and “sign out everywhere”', 'Sync status screen', 'Offline mode: encrypted cache and outbox, synced when back online'] },
  ],
  managerFeatures: [
    { key: 'dashboard', icon: 'LayoutDashboard', title: 'Manager dashboard', text: 'An operational command centre for the whole field team.', points: ['Team enquiries, field visits, admissions and conversion this month', 'Team expenses', 'Pending approvals', '“Attention needed” alerts', 'Today’s team activity', 'Quick actions: new enquiry, scans, voice, approvals, follow-ups'] },
    { key: 'team', icon: 'UsersRound', title: 'Team management', text: 'See every executive at a glance.', points: ['Executives in the team and who is in the field now', 'Where an executive is checked in, and since when', 'Monthly leaderboard', 'Enquiries, admissions, visits and conversion per executive', 'Today’s visits, enquiries and follow-ups', 'Last login time'] },
    { key: 'enquiries', icon: 'Users', title: 'Team enquiry management', text: 'All of the team’s enquiries in one list.', points: ['Search and filter team enquiries', 'Monitor progress and follow-up priorities', 'Spot overdue opportunities', 'Re-assign the field owner', 'Allocate a counsellor', 'Create new enquiries'] },
    { key: 'approvals', icon: 'ShieldCheck', title: 'SmartScan approval management', text: 'Nothing scanned enters the CRM without review.', points: ['Review records submitted from AI scans', 'Check extracted values against the page image', 'Review possible duplicates', 'Approve or reject the import', 'Per-record, repeat-safe import into the Admissions CRM'] },
    { key: 'expenses', icon: 'Receipt', title: 'Expense approval management', text: 'Approve claims from the phone.', points: ['Pending claims with category and description', 'Travel distance where recorded', 'View the uploaded receipt', 'Approve or reject', 'Pending and past claims'] },
    { key: 'planning', icon: 'CalendarCheck', title: 'Team field activity planning', text: 'Plan the team’s week, institution by institution.', points: ['Create activity plans and choose the executive', 'School, college and coaching visits, meetings, presentations, fairs and counselling', 'Date and time, objective, expected enquiries', 'Postpone or cancel activities', 'Planned vs completed activities, expected vs actual enquiries'] },
    { key: 'targets', icon: 'Target', title: 'Target management', text: 'Set targets for the team and for each executive.', points: ['Team targets and individual targets', 'Enquiry, visit and admission targets', 'Target period with start and end dates', 'Progress and achievement'] },
    { key: 'regional', icon: 'Map', title: 'Regional analytics', text: 'Find where admissions come from.', points: ['City-wise enquiries and visits', 'District-wise performance', 'Source-wise enquiries', 'Course-wise enquiries'] },
    { key: 'reports', icon: 'BarChart3', title: 'Reports and performance', text: 'Daily and monthly views for the manager.', points: ['Daily team report with an AI summary', 'Monthly performance overview', 'Field visit reporting', 'Enquiry pipeline and admission progress', 'Team expense totals'] },
    { key: 'alerts', icon: 'BellRing', title: 'Smart management alerts', text: 'The app tells you what needs attention.', points: ['Overdue follow-ups', 'New enquiries not contacted for 2+ days', 'Enquiries with no update for 14 days', 'Executives with no visits logged in 3 days', 'Expense claims awaiting approval', 'Scanned registers awaiting import approval'] },
    { key: 'more', icon: 'Settings', title: 'Everything executives have, too', text: 'Managers can do field work themselves.', points: ['Institutions directory and outreach', 'QR registration, also for an executive', 'SmartScan and voice entry', 'Notifications, profile and sync status'] },
  ],
  faqs: [
    { q: 'What is EduBridge FieldPro?', a: 'EduBridge FieldPro is the field force part of EduBridge Admissions CRM. It is a native Android app with two role-based experiences: the Field Executive app for staff who visit schools, colleges and coaching institutes, and the Field Manager app for the people who lead them. Both work on the same enquiries, visits, targets and approvals as the web Admissions CRM.' },
    { q: 'What is admission field force management software?', a: 'It is software that helps an educational institution run its admission outreach team: planning visits to schools and coaching institutes, capturing student enquiries in the field, following them up, tracking targets and expenses, and giving managers a clear view of what each executive is doing. FieldPro does this on Android phones, connected to the Admissions CRM.' },
    { q: 'What is the difference between the Field Executive and Field Manager apps?', a: 'Field executives see their own enquiries, visits, plans, expenses and targets. Field managers see their whole team: performance and leaderboard, team enquiries with re-assignment and counsellor allocation, activity planning for each executive, targets, regional analytics, and approval of expenses and scanned registers. Both use the same Android app; what you see depends on your role.' },
    { q: 'Can FieldPro scan handwritten student registers?', a: 'Yes. AI SmartScan reads photos or PDFs of handwritten registers, as well as Excel or CSV files, and extracts many student records from each page. The app checks each photo for blur and darkness first. Unclear values are highlighted against the page image so the executive can correct them before verifying each record.' },
    { q: 'Can it detect potentially duplicate student enquiries?', a: 'Yes. New enquiries show a duplicate warning, SmartScan flags records that may already exist, and AI insights list phone numbers that appear on more than one enquiry. Duplicates are handled during review; nothing is merged automatically.' },
    { q: 'Can managers approve AI-scanned student records?', a: 'Yes. Verified records from a scan wait for manager approval. The manager reviews them, including possible duplicates, and approves or rejects the import into the Admissions CRM. The import is per record and safe to repeat.' },
    { q: 'Can field executives record school visits?', a: 'Yes. Executives check in on arrival at a school, college or coaching institute and check out with a visit report: the outcome, the number of students met, remarks and, when a follow-up is needed, the next visit date.' },
    { q: 'Does FieldPro support location-based check-in and check-out?', a: 'Yes. At check-in and check-out the app can attach one location reading, only when the executive taps the button with location switched on. FieldPro has no background location and does not track staff continuously. Managers see where an executive is checked in and since when.' },
    { q: 'Can managers assign field activities?', a: 'Yes. Managers create activity plans for an executive: a school, college or coaching visit, a principal meeting, a presentation, an education fair, counselling or a follow-up, with date and time, objective and expected enquiries. Activities can be postponed or cancelled.' },
    { q: 'Can institutions set individual admission targets?', a: 'Yes. Managers set team or individual targets for enquiries, visits and admissions for a chosen period, and both managers and executives see progress.' },
    { q: 'Can field executives submit expenses with receipts?', a: 'Yes. Executives record travel (with distance), food, accommodation, printing, event, communication and other expenses, photograph the receipt and submit the claim. Managers approve or reject it, and executives can correct and resubmit rejected claims.' },
    { q: 'Can students register through QR codes?', a: 'Yes. An executive or manager creates a QR code for a school visit, seminar or education fair. Students or parents scan it, give consent and fill in their own enquiry, which arrives in the executive’s enquiry list in the CRM.' },
    { q: 'Does FieldPro integrate with EduBridge Admissions CRM?', a: 'FieldPro is part of the Admissions CRM: both apps use the same backend and data as the web CRM, so an enquiry captured in the field is immediately visible to counsellors and management. Director dashboards, marketing budgets, campaigns, call management and reception work stay in the web CRM.' },
    { q: 'Is FieldPro suitable for colleges and universities?', a: 'Yes. Colleges and universities with outreach teams use it to visit schools and coaching institutes, collect course-wise enquiries, run seminar QR registrations and track admissions by city, district, source and course. Schools and educational groups use it in the same way.' },
    { q: 'How is student information protected?', a: 'Access is role-based and limited to your institution and team. Scanned documents are encrypted and deleted after the retention period your institution sets (90 days by default). The app keeps its offline data encrypted, wipes it at sign-out and excludes it from cloud backups. Images are re-encoded to remove hidden metadata, and important actions are recorded in an audit log.' },
    { q: 'Does FieldPro support offline functionality?', a: 'Yes. Executives can view cached enquiries, add enquiries and follow-ups, and queue scans without a connection. Changes are stored in an encrypted outbox and synced when the phone is back online, with the same permission checks as online changes and conflict handling.' },
    { q: 'How can an institution book a live demo?', a: 'Use the “Book a Live Demo” form on this page, request a callback, or call or WhatsApp +91 94178 73297. We will show both apps with sample data and how they connect to your Admissions CRM.' },
  ],
};
