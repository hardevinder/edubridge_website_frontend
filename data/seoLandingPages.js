const commonFeatures = [
  'ERP + LMS in one connected platform',
  'AI-assisted lesson planning, assessments and academic workflows',
  'Examinations, marks, report cards and result workflows',
  'Fees, online payments, admissions and finance operations',
  'Student and staff attendance with role-based dashboards',
  'Transport, route, bus and pickup/drop workflows',
  'Branded web, Android and iOS experiences',
  'Multi-branch and multi-campus institution support',
];

const commonFaq = [
  {
    q: 'Can EduBridge be configured around an institution’s existing process?',
    a: 'Yes. EduBridge is designed around configurable academic, administrative and operational workflows so implementation can be aligned with the institution’s structure, roles and policies.',
  },
  {
    q: 'Does EduBridge replace teacher judgement with AI?',
    a: 'No. EduBridge uses AI as an assistive layer. Important academic outputs remain reviewable and teachers or authorized staff retain final control.',
  },
  {
    q: 'Does EduBridge include both ERP and LMS capabilities?',
    a: 'Yes. EduBridge connects school or college ERP operations with learning, assessments, academic planning and role-based digital experiences in one ecosystem.',
  },
];

export const seoLandingPages = {
  // Used only for cross-links; the page itself is pages/school-substitution-management-software.jsx.
  "school-substitution-management-software": {
  "path": "/school-substitution-management-software",
  "eyebrow": "Smart Substitution Management",
  "title": "Teacher Substitution Management Software | EduBridge",
  "h1": "Smart Teacher Substitution Management for Schools",
  "description": "Arrange teacher substitutions in minutes: EduBridge finds free teachers, ranks them by subject fit, workload and fairness, alerts them on the app and hands over the lesson plan.",
  "intro": "When a teacher is absent, coordinators need to arrange classroom cover with confidence. EduBridge Smart Substitution Management brings subject matching, timetable availability, teaching load and recent substitution history together, helping staff review recommended teachers before confirming a replacement.",
  "audience": "Academic coordinators arranging daily cover, principals checking teacher availability and teachers receiving substitution duties.",
  "coverageHeading": "From teacher absence to confirmed classroom cover",
  "substitutionVideo": true,
  "highlights": [
    "Subject matching to help find a suitable replacement teacher",
    "Timetable availability checks for the affected period",
    "Current teaching load and recent substitution history considered together",
    "Smart Pick recommendations with reasons for the selection",
    "Visibility into why other teachers were excluded",
    "Coordinator confirmation before assigning a substitute",
    "Mobile notifications with class and period details",
    "AI-assisted teacher availability checks for principals and daily substitution reports"
  ],
  "keywords": [
    "school substitution management software",
    "teacher substitution management",
    "substitute teacher scheduling",
    "school period arrangement software",
    "teacher absence management",
    "Smart Pick teacher substitution"
  ],
  "detailHeading": "How smart substitution management works",
  "detailSections": [
    {
      "title": "1. Start with the absent teacher and period",
      "text": "Identify the teacher absence and the affected date and periods. Use the existing timetable to review the class, subject and available staff for each replacement.",
      "href": "/school-timetable-software",
      "label": "Explore school timetable planning"
    },
    {
      "title": "2. Review the Smart Pick recommendation",
      "text": "Compare subject fit, timetable availability, current teaching load and recent substitution history. Smart Pick explains recommended choices and lets coordinators see why other teachers were excluded. The coordinator reviews the options and confirms the assignment.",
      "href": "/modules/teacher-substitution",
      "label": "Explore the substitution module"
    },
    {
      "title": "3. Notify the selected teacher",
      "text": "After confirmation, the selected teacher receives a mobile notification with class and period details. Teachers can review their substitution duties alongside their schedule.",
      "href": "/modules/teacher-app",
      "label": "Explore the teacher mobile app"
    },
    {
      "title": "4. Review availability and daily coverage",
      "text": "Principals can use AI to check teacher availability. Coordinators can generate daily substitution reports to review classroom cover and communicate arrangements.",
      "href": "/roles/principal",
      "label": "Explore principal workflows"
    }
  ],
  "faqs": [
    {
      "q": "What is school substitution management software?",
      "a": "It helps schools arrange replacement teachers when scheduled teachers are unavailable. EduBridge connects the absence, affected periods, substitute selection, notification and daily reporting workflow."
    },
    {
      "q": "How does EduBridge Smart Pick recommend substitute teachers?",
      "a": "Smart Pick considers subject matching, timetable availability, current teaching load and recent substitution history. Coordinators can review the recommendation reasons and why other teachers were excluded."
    },
    {
      "q": "Are substitutes assigned without coordinator review?",
      "a": "The coordinator reviews the available options and confirms the substitute assignment. Smart Pick supports that decision with recommendations and explanations."
    },
    {
      "q": "How does a teacher know about a substitution assignment?",
      "a": "Once the assignment is confirmed, the selected teacher receives a mobile notification with the class and period details."
    },
    {
      "q": "Can principals check availability and coordinators generate reports?",
      "a": "Yes. Principals can use AI to check teacher availability, while coordinators can generate daily substitution reports."
    }
  ],
  "videos": []
},
  'school-management-system': {
    exactTitle: true,
    topLink: { href: '/school-management-software', label: 'Looking for software? See EduBridge School Management Software' },
    detailHeading: "How information moves between school departments",
    detailSections: [
      {
            "title": "Admissions: from enquiry to student records",
            "text": "The admissions team tracks enquiries and admission activity; student information then provides the foundation for class assignments and academic records. Map the fields your office collects and decide who can create, verify and update each record.",
            "href": "/admission-crm",
            "label": "Explore admissions CRM"
      },
      {
            "title": "Accounts: from fee setup to collection reports",
            "text": "Accounts staff work with fee structures, dues, receipts and payments. Define your fee categories, concessions and approval responsibilities before configuration, then check that a sample student\u2019s charges and receipts match the school\u2019s records.",
            "href": "/school-fee-management-software",
            "label": "See fee collection workflows"
      },
      {
            "title": "Teachers: from daily attendance to learning activities",
            "text": "Teachers need the correct class and subject assignments to record attendance and manage learning activities. Review timetables, attendance responsibilities, homework and assessment access with academic coordinators before introducing the system to staff.",
            "href": "/school-attendance-management-software",
            "label": "Explore attendance management"
      },
      {
            "title": "Examinations: from scheme setup to report cards",
            "text": "The examination team defines the approved assessment structure; teachers enter marks and authorized staff review results. Validate subjects, components, grading and a sample report card before publishing results to families.",
            "href": "/school-report-card-software",
            "label": "Review report-card workflows"
      },
      {
            "title": "Families: role-based access to school information",
            "text": "Parent and student experiences connect families with school information and communication. During evaluation, check what each role can see and how staff control updates so access matches your school\u2019s communication policy.",
            "href": "/parent-app-for-schools",
            "label": "Explore the parent app"
      },
      {
            "title": "Rollout: prepare, validate and introduce each workflow",
            "text": "Inventory existing records and remove duplicates before migration planning. Assign owners for configuration and validation, pilot agreed scenarios with staff, and confirm a support process before wider rollout. Discuss feasibility and timing with the implementation team.",
            "href": "/school-management-software",
            "label": "Evaluate EduBridge school management software"
      }
],

    path: '/school-management-system',
    eyebrow: 'School Management System',
    title: "What Is a School Management System? Guide for Indian Schools",
    h1: 'How a Connected School Management System Works',
    description:
      "How a school management system connects admissions, academics, exams, fees and transport, and what to check before you buy one.",
    intro:
      'A modern school management system should do more than maintain student records. EduBridge connects the school office, teachers, examination team, accounts, transport staff, students and parents through coordinated workflows so information moves across departments without repeated manual entry.',
    audience: 'Schools replacing disconnected software, spreadsheets or manual processes with a centralized school management system.',
    highlights: [
      'Central student, parent, teacher and institutional information management',
      'Attendance, leave, timetable and day-to-day academic operations',
      'Fee collection, dues, online payments and financial reporting',
      'Examination setup, marks, grading, seating, invigilation and report cards',
      'Integrated LMS for content, homework, worksheets, lesson planning and assessment',
      'Transport assignment, stops, routes, tracking and pickup/drop visibility',
      'Communication and quick notifications for important school updates',
      'Management dashboards and role-based access across departments and campuses',
    ],
    keywords: ['school management system', 'school management system India', 'school information system', 'school administration system', 'school ERP system', 'school LMS ERP'],
    faqs: [
      { q: 'What does a school management system manage?', a: 'A complete system can manage student information, academics, attendance, fees, examinations, staff, transport, communication, LMS activities and reporting through connected role-based workflows.' },
      { q: 'Can EduBridge support more than one branch or campus?', a: 'Yes. EduBridge supports multi-branch and multi-campus institution structures with role-based visibility and management.' },
      ...commonFaq,
    ],
    videos: ['Mrq-GG5RZnQ', 'JGlX1PpvmOI'],
  },
  'school-college-transport-management-software': {
    path: '/school-college-transport-management-software',
    eyebrow: 'School Bus Tracking · Driver App · Parent App',
    title: 'School & College Transport Management Software | EduBridge',
    h1: 'School & College Transport Management Software',
    coverageHeading: 'Live GPS tracking, driver navigation, bus arrival alerts, routes, fees and expenses in one system.',
    description:
      'School and college transport software with live GPS bus tracking, driver navigation, bus arrival alerts, routes, attendance, fees and expenses. Book a demo.',
    intro:
      'EduBridge runs school, college and university transport from the first pickup to the final drop, with three mobile apps on one system. Transport admins watch every bus on a live map and get delay alerts. Drivers follow real-time navigation to each stop, see who to pick up and mark pickup and drop attendance. Students and parents track their bus live and get an alert when it is about to reach their stop. Routes, stops, transport fees, month-wise skips, fuel and other expenses, and vehicle documents are managed in the same ERP.',
    audience: 'Schools, colleges, universities and multi-campus groups that want safer, better-run transport with live information for transport admins, drivers, students and parents.',
    transportApps: [
      ['Transport admin app', 'Run the whole fleet from your phone.', [
        'Live map of every bus and its route progress',
        'On-time and delayed bus status with AI daily summaries',
        'Pickup and drop attendance reports, bus by bus',
        'Routes, stops, vehicles, drivers and student assignments',
        'Fuel and expense entries with odometer and receipt photos to review',
        'Vehicle document and driver licence expiry reminders',
      ]],
      ['Driver app', 'Everything the driver needs for each trip.', [
        'Assigned bus, route and numbered stops',
        'Real-time navigation along the mapped route to each stop',
        'Start and end trip, sharing live GPS location while driving',
        'Student pickup and drop list for every stop',
        'Mark pickup and drop attendance on the bus',
        'Log fuel with odometer and receipt photos',
      ]],
      ['Student & parent app', 'Know exactly where the bus is.', [
        'Live location of the assigned bus on Google Maps',
        '“Bus is arriving” alert at a distance you choose',
        'Delay and route-change notifications',
        'Assigned route, stop and pickup details',
        'Transport fees and dues alongside school or college fees',
      ]],
    ],
    transportAudiences: [
      ['Schools', 'School bus management software', [
        'Parents get an alert before the bus reaches their stop, so children are not left waiting',
        'Pickup and drop attendance shows which child boarded and got off',
        'Driver, conductor and vehicle records with document expiry reminders',
        'Transport fees, month-wise skips and dues linked to each student',
      ]],
      ['Colleges & universities', 'College and university transport management', [
        'Many routes and a large fleet on one live dashboard',
        'Transport for both students and staff on the same routes',
        'Fuel, repair and maintenance costs recorded for each vehicle',
        'Transport fees and pending dues linked to student records',
      ]],
    ],
    highlights: [
      'Three mobile apps: transport admin, driver, and student/parent',
      'Live GPS bus tracking on Google Maps for admins, students and parents',
      'Real-time navigation for drivers along the mapped route to each stop',
      '“Bus is arriving” alerts to students and parents at a chosen distance',
      'Instant delay and route-change notifications',
      'Route planning with numbered pickup and drop stops and route distance',
      'Separate pickup and drop attendance marked from the bus',
      'Student-wise pickup and drop lists for every stop',
      'Fuel, repair and other transport expenses with odometer and receipt photos',
      'Vehicle insurance, registration, fitness and driver licence expiry reminders',
      'Online and offline transport fee collection with pending-dues reports',
      'Month-wise transport skips, route changes and fee adjustments',
      'Student and staff transport for schools, colleges and universities',
      'AI daily summaries of on-time and delayed buses',
    ],
    // TRANSPORT_SEO_V3: concise, differentiated workflows (avoid duplicate sections)
    transportSections: [
      {
        title: 'Parent app with live GPS tracking and arrival alerts',
        text: 'Parents view their child’s assigned bus on Google Maps in the parent app. A customizable arrival radius lets families receive a notification when the bus approaches their pickup point, while delay updates keep them informed when the journey runs behind schedule.',
        bullets: ['Live assigned-bus location', 'Google Maps view', 'Custom arrival radius', 'Bus delay notifications'],
      },
      {
        title: 'Vehicle maintenance and document expiry reminders',
        text: 'Keep service history, repairs, fuel expenses and maintenance costs alongside vehicle insurance, registration and fitness certificates. Record driver licence details and receive upcoming document expiry reminders so transport teams can plan renewals and service work.',
        bullets: ['Service and repair history', 'Fuel and maintenance costs', 'Vehicle certificates', 'Driver document expiry alerts'],
      },
      {
        title: 'AI-powered bus delay monitoring and daily summaries',
        text: 'AI-powered insights summarize daily transport activity and highlight buses running on time or behind schedule. Administrators can review fleet status and routes needing attention without checking every bus individually, supporting timely coordination with drivers and parents.',
        bullets: ['Daily operational overview', 'On-time and delayed bus status', 'Route performance visibility', 'Informed transport coordination'],
      },
      {
        title: 'School bus GPS tracking and authorized journey visibility',
        text: 'Bring bus location, assigned route, stops and student transport information into a connected view. Access can be limited to authorized transport administrators and the students or parents associated with a bus. Ask for a live demonstration of the tracking experience available in your deployment.',
        bullets: ['Bus and route visibility', 'Role-based access', 'Assigned student information', 'Journey coordination'],
      },
      {
        title: 'Route planning and numbered pickup and drop stops',
        text: 'Maintain vehicle routes, pickup points, drop points and stop order in one place. Mapped routes help transport teams review distances and plan clear stop sequences; suggested routes should always be checked against local traffic and road safety.',
        bullets: ['Route-wise stop list', 'Pickup and drop mapping', 'Stop sequence', 'Distance review'],
      },
      {
        title: 'School bus pickup and drop attendance',
        text: 'Record transport attendance separately for pickup and drop journeys, using student-wise and bus-wise lists. This helps staff review whether a student was marked present, absent or on leave for the relevant journey.',
        bullets: ['Pickup attendance', 'Drop attendance', 'Bus-wise student list', 'Journey-wise status'],
      },
      {
        title: 'Driver and transport staff daily workflows',
        text: 'Keep assigned buses, drivers, conductors, routes and student manifests connected. Transport staff can use the relevant operational information without maintaining an unrelated paper register.',
        bullets: ['Driver assignments', 'Bus and stop details', 'Student pickup manifest', 'Transport team coordination'],
      },
      {
        title: 'School transport fee management and pending dues',
        text: 'Connect applicable transport charges with student records, fee receipts and pending amounts. Authorized accounts or transport staff can review collections and dues using the institution’s configured workflow.',
        bullets: ['Student-wise transport fees', 'Fee receipts', 'Pending dues', 'Role-based collections'],
      },
      {
        title: 'Month-wise transport skips and service changes',
        text: 'Support fee exceptions when students pause their transport service for a month or change routes. Any concession or adjustment should follow the school’s approved fee policy and configured permissions.',
        bullets: ['Month-wise exceptions', 'Route changes', 'Fee adjustments', 'Student transport history'],
      },
      {
        title: 'Fuel and transport expense evidence',
        text: 'Maintain fuel expenses with supporting entries such as odometer photographs and receipt uploads for administrative review. Supporting images improve auditability but do not automatically verify the correctness of a fuel purchase.',
        bullets: ['Fuel expense entries', 'Odometer evidence', 'Receipt uploads', 'Administrative review'],
      },
      {
        title: 'School and college transport in a connected ERP',
        text: 'Manage buses, routes, students, staff and applicable transport fees alongside the institution’s wider ERP records. Schools and colleges can evaluate which GPS, alert and mobile-app capabilities fit their operational needs during a demonstration.',
        bullets: ['School transport software', 'College bus operations', 'Integrated ERP records', 'Transport demo and onboarding'],
      },
    ],
    keywords: [
      'school transport management software',
      'college transport management software',
      'university transport management system',
      'school bus tracking app',
      'school bus GPS tracking software',
      'school bus driver app',
      'school bus route management software',
      'school bus attendance system',
      'transport fee management software',
      'school transport management software India',
    ],
    faqs: [
      { q: 'What is school transport management software?', a: 'It is software that runs school buses in one place: routes and stops, assigned students, drivers and vehicles, live GPS tracking, pickup and drop attendance, transport fees and expenses. EduBridge also gives transport admins, drivers, and students or parents their own mobile apps.' },
      { q: 'Which mobile apps are included?', a: 'Three: a transport admin app to monitor the fleet, a driver app with route navigation, student lists and attendance, and a student/parent app with live bus tracking and arrival alerts.' },
      { q: 'How do parents and students track the bus?', a: 'The student/parent app shows the live location of the assigned bus on Google Maps. They choose a distance, and the app alerts them when the bus is about to reach their stop. They are also notified about delays.' },
      { q: 'Does the driver app have navigation?', a: 'Yes. Drivers get real-time navigation along the mapped route to each stop, along with the list of students to pick up or drop at every stop.' },
      { q: 'Is EduBridge transport software only for schools?', a: 'No. Schools, colleges and universities use it, including transport for both students and staff, multiple routes and large fleets.' },
      { q: 'Can drivers mark pickup and drop attendance?', a: 'Yes. Pickup and drop attendance is marked separately for every trip from the bus, and admins see bus-wise and institution-wide reports.' },
      { q: 'How are fuel and transport expenses managed?', a: 'Drivers and staff record fuel and other expenses with odometer and receipt photos. Admins review them and see transport spend by category.' },
      { q: 'What vehicle records can we keep?', a: 'Service and repair history, fuel and maintenance costs, insurance, registration and fitness certificates, and driver licences, with reminders before documents expire.' },
      { q: 'Can transport fees be collected online?', a: 'Yes. Transport fees are collected online or offline, linked to each student, with reports for pending dues.' },
      { q: 'What happens if a student skips transport for a month?', a: 'You can record a month-wise skip or route change, and the transport fee is adjusted according to your fee policy.' },
      { q: 'How does AI help with transport?', a: 'AI daily summaries show which buses ran on time and which were delayed, so admins can spot routes that need attention without checking every bus.' },
    ],
    videos: [],
  },
  'best-school-erp-punjab': {
    path: '/best-school-erp-punjab',
    eyebrow: 'School ERP · Punjab',
    title: 'Best School ERP in Punjab? EduBridge ERP + LMS for Modern Schools',
    h1: 'Choosing the Best School ERP in Punjab for Your Institution',
    description:
      'EduBridge ERP + LMS is built for schools in Punjab with academics, CBSE/state-board workflows, fees, exams, transport, mobile apps and AI-assisted education tools.',
    intro:
      'Punjab schools often need more than a generic cloud ERP: responsive implementation, examination flexibility, fee workflows, transport, communication, mobile access and support for both academic and administrative teams. EduBridge is built as a connected platform for those day-to-day requirements.',
    audience: 'Schools and education groups in Punjab looking for local implementation support and a complete school ERP + LMS.',
    highlights: [
      'Punjab-based implementation and support presence from Mohali',
      'English, Hindi and Punjabi-friendly institutional workflows',
      'CBSE and configurable state-board academic and examination processes',
      'Transport, fees, attendance, academics and parent/student engagement in one platform',
    ],
    locationLinksHeading: 'School ERP in Punjab cities',
    locationLinks: [
      ['/locations/mohali-chandigarh', 'Mohali & Chandigarh'],
      ['/locations/ludhiana', 'Ludhiana'],
      ['/locations/amritsar', 'Amritsar'],
      ['/locations/jalandhar', 'Jalandhar'],
      ['/locations/patiala', 'Patiala'],
      ['/locations/bathinda', 'Bathinda'],
      ['/locations', 'All locations'],
    ],
    keywords: ['best school ERP Punjab', 'school ERP Punjab', 'school management software Punjab', 'ERP LMS Punjab schools', 'school software Mohali Chandigarh Punjab'],
    faqs: [
      { q: 'Is EduBridge suitable for schools in Punjab?', a: 'Yes. EduBridge supports school ERP and LMS workflows used by institutions in Punjab, with a Mohali presence for implementation and support coordination.' },
      { q: 'Can Punjab schools use EduBridge for both CBSE and state-board processes?', a: 'Yes. Academic and examination structures can be configured around the institution’s board, terms, subjects, grading and reporting requirements.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk', 'JGlX1PpvmOI'],
  },
  'cbse-school-erp-lms': {
    path: '/cbse-school-erp-lms',
    eyebrow: 'CBSE School ERP + LMS',
    title: 'CBSE School ERP & LMS with AI-Assisted Academics | EduBridge ERP',
    h1: 'CBSE School ERP + LMS for Academics, Exams, Assessment and Operations',
    description:
      'EduBridge supports CBSE schools with ERP + LMS, exam schemes, report cards, assessments, AI-assisted evaluation, academic planning, fees, attendance, transport and apps.',
    intro:
      'CBSE schools need an ERP that connects academic planning with assessment, examination, reporting and everyday administration. EduBridge supports configurable term structures, assessment components, report cards and academic workflows while keeping fees, attendance, HR, transport and communication connected.',
    audience: 'CBSE schools looking to connect academic planning, examination, result and operational workflows.',
    highlights: [
      'Configurable terms, assessment components, grading and report cards',
      'AI-assisted question generation and written-answer evaluation with teacher review',
      'Syllabus breakup, lesson planning, assignments and LMS workflows',
      'Exam seating, invigilation, marks locking and result publication workflows',
    ],
    keywords: ['CBSE school ERP', 'CBSE ERP LMS', 'CBSE school management software', 'CBSE exam software', 'CBSE report card software', 'AI assessment CBSE school'],
    faqs: [
      { q: 'Can EduBridge support different CBSE assessment structures?', a: 'Yes. Schools can configure terms, components, marks, grades and report-card structures to match their approved academic scheme.' },
      { q: 'Does EduBridge support CBSE examination operations beyond marks entry?', a: 'Yes. Supported workflows include exam setup, date sheets, seating plans, invigilation, answer-script processes, marks, results and report cards.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk', 'JGlX1PpvmOI'],
  },
  'state-board-school-erp-lms': {
    path: '/state-board-school-erp-lms',
    eyebrow: 'State Board ERP + LMS',
    title: 'State Board School ERP & LMS Software in India | EduBridge ERP',
    h1: 'Flexible ERP + LMS for State Board Schools in India',
    description:
      'EduBridge ERP + LMS supports configurable state-board school workflows for academics, exams, grades, report cards, fees, attendance, transport and mobile apps.',
    intro:
      'State-board schools can differ significantly in academic calendars, term structures, grading, report formats and operational processes. EduBridge focuses on configurable workflows instead of forcing every institution into one fixed academic model.',
    audience: 'State-board and regional-board schools that need configurable academic and administrative workflows.',
    highlights: [
      'Configurable academic years, terms, subjects, marks and grade schemes',
      'Flexible report-card and examination workflow support',
      'Regional institution workflows with configurable roles and branches',
      'ERP operations integrated with LMS, assignments and academic planning',
    ],
    keywords: ['state board school ERP India', 'state board ERP LMS', 'school ERP state board', 'school management software state board', 'state board exam software'],
    faqs: [
      { q: 'Can EduBridge be configured for different state-board examination patterns?', a: 'Yes. EduBridge is designed with configurable terms, components, grade schemes and reporting workflows so schools can align the platform to their approved board structure.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk'],
  },
  // Used only for cross-links; the page itself is pages/ai-assessment-evaluation-school.jsx.
  'ai-assessment-evaluation-school': {
    path: '/ai-assessment-evaluation-school',
    eyebrow: 'AI Assessment & Evaluation',
    title: 'Student Assessment Software with AI Evaluation | EduBridge',
    h1: 'AI-Assisted School Assessments from Question Creation to Evaluated Scripts',
    description:
      'AI-made papers from your syllabus, online or offline tests, handwritten answer scanning with question-wise marks and reasons, and topic-wise student insights.',
    intro:
      'EduBridge connects assessment creation, printed papers, scanned handwritten scripts, teacher-reviewed AI assistance and student performance insight in one workflow. The goal is to reduce repetitive work while keeping educators in control of final evaluation.',
    audience: 'Schools looking for AI-assisted assessment creation and written-answer evaluation within their existing ERP + LMS workflow.',
    highlights: [
      'AI-assisted question generation by topic and assessment context',
      'School-branded downloadable assessment PDFs',
      'Built-in scanning workflow for handwritten answer scripts',
      'Question-wise marks, feedback and teacher approval before publication',
      'Student result views with performance breakdown and evaluated scripts',
    ],
    keywords: ['AI assessment software school', 'AI answer evaluation school', 'AI grading school India', 'AI question paper generator school', 'handwritten answer evaluation AI'],
    faqs: [
      { q: 'Does AI automatically publish student marks?', a: 'No. The workflow is designed for teacher review. AI-assisted evaluation can provide question-wise marks and feedback, while the teacher can review and approve outcomes before publication.' },
      { q: 'Can students see evaluated scripts and feedback?', a: 'Supported student workflows can show published results, performance insight, detailed feedback and evaluated scripts for review.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk'],
  },
  'ai-entrance-exam-software': {
    path: '/ai-entrance-exam-software',
    eyebrow: 'Admissions + AI Assessment',
    title: 'AI Entrance Exam Software for Schools | Online Tests & Results',
    h1: 'AI Entrance Exam Software with Online Tests & Automatic Results',
    description: 'Create AI-assisted school entrance tests, let applicants attempt assessments online, calculate objective scores automatically and review admission results in EduBridge ERP.',
    intro: 'Create class- and subject-based entrance assessments with AI-assisted question generation and educator review. Publish the test for applicants to attempt online, collect answers, evaluate supported objective questions automatically and examine results before making admission decisions. Connect the assessment to the same EduBridge admission workflow.',
    audience: 'Schools that conduct entrance tests or admission assessments and want a faster, connected assessment workflow.',
    highlights: [
      'AI-assisted entrance assessment and question preparation',
      'Class, subject, syllabus, marks and instructions configuration',
      'Publish admission tests for online applicant attempts',
      'Save answers and submit completed assessments',
      'Automatic objective-question scoring and percentages',
      'Review results and assessment insights',
      'Connected admission enquiry and follow-up workflow',
      'Convert admitted applicants to ERP student records',
    ],
    keywords: [
      'AI entrance exam software',
      'school entrance test software',
      'online school admission test',
      'AI question paper generator school entrance',
      'automatic entrance exam result software',
      'entrance assessment system school India',
    ],
    faqs: [
      { q: 'Can students attempt school entrance tests online?', a: 'Yes. Published admission assessments can be attempted online by applicants with suitable test access.' },
      { q: 'Does the system automatically calculate entrance test results?', a: 'Supported objective questions are automatically scored. Staff can review scores and assessment insights.' },
      { q: 'Can AI prepare questions for different classes and subjects?', a: 'AI-assisted generation supports class- and subject-based contexts, with assessment settings and staff review.' },
      { q: 'Does the entrance examination connect to admissions?', a: 'Yes. Admission and entrance assessment workflows work together in EduBridge ERP.' },
      ...commonFaq,
    ],
    videos: ['3VY6eYMfHro'],
    relatedSlugs: [
      'ai-entrance-exam-software',
      'school-admission-management-software',
      'school-erp',
    ],
  },

  'group-of-colleges-management-software': {
    path:'/group-of-colleges-management-software', eyebrow:'Group of Colleges ERP',
    title:'Group of Colleges ERP & LMS | Multi-Campus Software | EduBridge',
    h1:'ERP + LMS Software for Groups of Colleges and Multi-Campus Institutions',
    description:'Manage multiple colleges, branches and departments with connected ERP + LMS, role-based controls, admissions, fees, attendance, exams and college dashboards.',
    intro:'A group of colleges needs consistent operations without losing the flexibility of individual campuses. EduBridge supports configurable institution and branch structures, departments, roles and academic workflows so authorized teams can work within their campus while management can obtain appropriate visibility across the organization.',
    audience:'Education groups, societies and trusts operating multiple colleges, colleges with several branches and growing higher-education institutions.',
    highlights:['Multiple college and branch structures with permission-based access','Separate academic departments, courses, subjects and faculty assignments','HOD, principal, institution administrator and group management roles','Campus-specific admissions, student and staff records','Lecture attendance, courses, LMS assignments and online classes','College-wise fees, payment records and pending dues','Semester examinations, results and academic reporting','Transport, hostels, library, placement and alumni workflows','Branded college student and staff mobile experiences','AI-assisted academic planning and assessments with human review'],
    collegeSections:[{title:'Campus autonomy and central oversight',text:'Configure roles, branch assignments and departmental responsibility while keeping management access controlled.',bullets:['Branch-specific roles','Department assignments','Institution dashboards','Academic process consistency']},{title:'Teaching and administration together',text:'Serve each college with ERP operations and faculty/student learning tools.',bullets:['LMS and assignments','Lecture-wise attendance','Fee tracking','Examination workflows']}],
    relatedSlugs:['college-erp-lms-software','college-lecture-attendance-software'],
    keywords:['group of colleges ERP software','multi campus college ERP','multi college management software','institution management system','college group management software','multi branch college ERP LMS','education group ERP'],
    faqs:[{q:'Can EduBridge manage more than one college?',a:'EduBridge supports multiple branches and configurable institutional structures. A demonstration can establish the campus-level permissions and reporting needed for your group.'},{q:'Can each college have its own departments and users?',a:'Yes. Institution, department and role setups can be configured for authorized staff and faculty.'},{q:'Can college groups use a shared LMS?',a:'The college ERP and LMS work in the same ecosystem while course, branch and user permissions are configurable.'},{q:'Can management view data for the whole group?',a:'Management visibility depends on the roles and institution structure configured during implementation; specific consolidated reports can be reviewed in a demo.'}], videos:[],
  },
  'college-lecture-attendance-software': {
    contextLinks:[
      { href:'/college-timetable-software', label:'College timetable software', text:'Faculty mark attendance against the lecture slots in their timetable for the day.' },
      { href:'/college-erp', label:'EduBridge College ERP', text:'Programs, semesters, papers and faculty shared across attendance, timetable and exams.' },
      { href:'/college-examination-management-software', label:'College examination management', text:'Semester exams, SGPA/CGPA and results for the same students and papers.' },
    ],
    path:'/college-lecture-attendance-software', eyebrow:'Lecture-Wise College Attendance',
    title:'College Lecture Attendance Software & Student Progress | EduBridge',
    h1:'Lecture-Wise Attendance Management Software for Colleges and Institutions',
    description:'College lecture attendance software for faculty, subjects, courses and students. Track lecture-wise presence alongside assignments, examinations and progress reports.',
    intro:'College attendance needs a lecture-level academic context, not just daily present or absent status. EduBridge supports faculty-led lecture-wise attendance with subject and student visibility, helping institutions follow class participation alongside other academic records, assignments and results.',
    audience:'Colleges and institutes managing faculty-led lectures, subject-wise attendance and student academic follow-up.',
    highlights:['Lecture-wise student attendance marking','Subject, class and faculty academic context','Attendance visibility for relevant users','Student attendance monitoring and reporting','Connected timetable and course structures','Attendance alongside LMS assignments and assessments','Academic dashboards and student progress visibility','Role-based faculty, HOD and administrator access'],
    collegeSections:[{title:'Attendance as part of academic management',text:'Track lecture-level attendance in context of the taught subject, faculty and student academic journey.',bullets:['Lecture attendance','Student profiles','Subject-linked tracking','Progress visibility']}],
    relatedSlugs:['college-erp-lms-software','group-of-colleges-management-software'],
    keywords:['college lecture attendance software','lecture wise attendance management system','college attendance management system','subject wise attendance college','college student progress report software','faculty lecture attendance software'],
    faqs:[{q:'What is lecture-wise attendance in college ERP?',a:'Lecture-wise attendance records student presence for individual teaching sessions rather than recording only a single daily status.'},{q:'Can lecturers mark subject-wise student attendance?',a:'EduBridge supports lecture and subject-context attendance workflows for the authorized faculty.'},{q:'Can attendance be connected to student performance?',a:'Attendance can be viewed with other academic information using role-based reporting and progress views.'}], videos:[],
  },
  'ai-school-management-software': {
    detailHeading: 'What makes EduBridge an AI-powered school ERP in practice?',
    detailSections: [
      {
            "title": "Academic Calendar Import",
            "text": "Upload academic calendar documents, let AI identify useful event details, then review the extracted information before it becomes part of the ERP calendar.",
            "href": "/modules/academic-calendar",
            "label": "Explore academic calendar"
      },
      {
            "title": "Lesson Plan Assistance",
            "text": "Help teachers create and improve lesson-plan drafts using academic context while keeping the final plan editable and teacher-controlled.",
            "href": "/modules/lesson-plans",
            "label": "Explore lesson plans"
      },
      {
            "title": "Assessments & Questions",
            "text": "Generate assessment and question drafts faster, then let educators review difficulty, relevance and the final paper before use.",
            "href": "/questionforge",
            "label": "Explore QuestionForge AI"
      },
      {
            "title": "Evaluation Support",
            "text": "Use AI as an assistive evaluation layer for supported assessment workflows while the teacher retains review, correction and final control.",
            "href": "/ai-assessment-evaluation-school",
            "label": "Explore smart assessments"
      },
      {
            "title": "Academic Planning",
            "text": "Connect lesson plans, syllabus progress, assignments and academic records so AI assistance works around the school’s real teaching context.",
            "href": "/modules/syllabus-monitoring",
            "label": "Explore syllabus monitoring"
      },
      {
            "title": "Teacher Performance Insight",
            "text": "Combine authorized ERP records and configured performance context to support structured management review and improvement conversations.",
            "href": "/teacher-performance-appraisal-software",
            "label": "Explore teacher performance"
      },
      {
            "title": "Institution-Aware AI Assistant",
            "text": "Give authorized users AI assistance around institution context instead of treating AI as a separate public chatbot disconnected from school operations.",
            "href": "/modules/ai-assistant",
            "label": "Explore the AI assistant"
      },
      {
            "title": "Human Review & Governance",
            "text": "AI drafts and insights stay inside role-aware workflows so staff can verify, edit and approve important academic or administrative outcomes.",
            "href": "/modules/ai-assistant",
            "label": "Explore the AI assistant"
      }
    ],
    path: '/ai-school-management-software',
    eyebrow: 'AI-Powered School Management Software',
    title: 'AI-Powered School Management Software (ERP + LMS) in India | EduBridge',
    h1: 'AI-Powered School Management Software for Academic and Administrative Work',
    description:
      'EduBridge AI school management software combines ERP + LMS with AI-assisted lesson planning, syllabus breakup, assessments, question creation, evaluation and management insights.',
    intro:
      'AI in school software is most useful when it improves real workflows rather than existing as a separate chatbot. EduBridge connects AI assistance with syllabus planning, lesson plans, assessments, question generation, answer evaluation and academic insight while teachers and authorized staff retain review and final control.',
    audience: 'Schools looking for practical AI capabilities inside a complete school ERP + LMS rather than a standalone AI tool.',
    highlights: [
      'AI-assisted syllabus breakup linked with classes, subjects and teachers',
      'AI-assisted lesson-plan creation from uploaded learning material and academic context',
      'Assessment and worksheet generation inside teacher workflows',
      'AI-assisted question-paper and entrance-assessment creation',
      'AI-assisted written-answer evaluation with teacher review before publication',
      'Academic dashboards and student-performance insight connected with institutional data',
      'ERP + LMS modules remain available for fees, exams, attendance, transport, HR and administration',
      'Human review remains part of important academic decisions and published outcomes',
    ],
    keywords: ['AI school management software', 'AI school ERP', 'AI ERP for schools', 'AI powered school management system', 'school ERP with AI', 'AI LMS school India'],
    faqs: [
      { q: "What is an AI-powered school ERP?", a: "An AI-powered school ERP combines normal school-management workflows with practical AI assistance. In EduBridge, AI can support academic planning, assessment creation, evaluation assistance and management insight while the underlying ERP remains the source of operational records." },
      { q: "Does EduBridge support mobile apps?", a: "Yes. EduBridge supports role-based web experiences and institution-branded iOS and Android apps for supported student, parent, teacher and operational workflows." },
      { q: 'What does AI school management software do?', a: 'AI-enabled school management software can assist teachers and administrators with tasks such as syllabus planning, lesson plans, assessments, question creation, evaluation and analysis while core ERP and LMS workflows manage the institution.' },
      { q: 'Does EduBridge automatically replace teacher decisions with AI?', a: 'No. EduBridge uses AI as an assistive layer. Teachers and authorized users can review important academic outputs before final use or publication.' },
      { q: 'Is AI separate from the EduBridge ERP?', a: 'No. The key advantage is that AI-assisted workflows are connected with classes, subjects, teachers, assessments and other institutional data already available in the ERP + LMS.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk', '3VY6eYMfHro'],
  },
  'school-fee-management-software': {
    path: '/school-fee-management-software',
    eyebrow: 'Fee Management Software',
    title: 'Fee Management Software for Schools & Colleges | EduBridge',
    h1: 'Fee Management Software for Schools and Colleges: Collection, Reminders, Online Payments and Reports',
    description: 'Collect school and college fees online and at the counter, send fee reminders by SMS, email and WhatsApp, track dues and get clear fee reports. HDFC and PayU built in.',
    intro: 'EduBridge runs the whole fee cycle in one place. Set up fee heads and structures for every class, collect fees at the counter or online through HDFC SmartGateway or PayU, and send reminders to parents by SMS, email, WhatsApp or the app, individually or in bulk. Every payment updates the student’s ledger and receipt immediately, and the accounts team and management get clear reports: what was collected today, what is due, by class, fee head and student. Transport fees, concessions and cancelled receipts are handled in the same system.',
    audience: 'Accounts teams, principals, management and finance heads of schools, colleges and school groups.',
    coverageHeading: 'Everything the accounts office needs, in one system.',
    highlights: [
      'Fee heads, categories and class-wise or student-wise fee structures',
      'Copy fee structures between classes and academic sessions',
      'Counter collection with instant receipts',
      'Online fee payments through HDFC SmartGateway and PayU',
      'Parents and students pay from the app or web',
      'Fee reminders by SMS, email, WhatsApp and the parent app, individually or in bulk',
      'Student-wise ledger, payment history and pending dues',
      'Concessions for individual students or in bulk',
      'Transport fees, dues and collections in the same ledger',
      'Day-wise, month-wise, class-wise, fee-head-wise and mode-wise reports',
      'Excel and PDF export of every report, and fee certificates',
      'Cancelled receipts tracked separately with full history',
    ],
    roleCardsKicker: 'Fee reports',
    roleCardsHeading: 'Reports that answer every question about your fees.',
    roleCardsIntro: 'Filter any report by session, date, class or fee head, and export it to Excel or PDF for management meetings and audits.',
    roleCards: [
      ['Collection reports', 'What came in, and how.', [
        'Day collection report for the counter and online payments',
        'Month-wise and session summaries',
        'Fee-head-wise collection',
        'Class-wise collection',
        'Mode-wise collection: cash, online and other modes',
      ]],
      ['Dues reports', 'What is still pending, and from whom.', [
        'Student-wise pending dues',
        'Class-wise outstanding amounts',
        'Transport fee dues',
        'Student fee history and ledger',
        'Lists to send reminders from',
      ]],
      ['Control and audit reports', 'Every rupee accounted for.', [
        'Concession reports',
        'Cancelled receipts, kept separately with history',
        'Opening balances carried into the ERP',
        'Fee certificates issued',
        'Management dashboards and custom reports',
      ]],
    ],
    keywords: [
      'fee management software', 'school fee management software', 'college fee management software',
      'school fee collection software', 'online fee payment system for schools', 'fee reminder software', 'fee reminder SMS and WhatsApp',
      'school fee reports', 'school accounts software India', 'fee collection app for schools',
    ],
    feeSections: [
      {title:'Fee heads and structures', text:'Set up fee categories and heads once, then apply structures to whole classes or individual students, with authorized overrides. Copy structures to the next class or session instead of starting again.', bullets:['Fee categories and heads','Class and student structures','Student-level overrides','Copy between sessions']},
      {title:'Counter and online collection', text:'Collect fees at the counter with instant receipts, or let parents pay online. HDFC SmartGateway and PayU are integrated, and each payment’s status is checked and reconciled with the student ledger automatically.', bullets:['Counter collection','HDFC SmartGateway and PayU','Automatic reconciliation','Instant receipts']},
      {title:'Fee reminders by SMS, email and WhatsApp', text:'Send reminders to parents with pending fees, one family at a time or in bulk, by SMS, email, WhatsApp Business and the parent app, and keep a log of what was sent.', bullets:['SMS and email reminders','WhatsApp Business templates','Parent app notifications','Individual or bulk, with logs']},
      {title:'Dues, concessions and ledgers', text:'See each student’s fees, payments, concessions and pending amount in one ledger. Apply concessions to a single student or in bulk, with reports for management.', bullets:['Student ledgers','Pending dues','Individual and bulk concessions','Concession reports']},
      {title:'Transport fees in the same ledger', text:'Transport charges are linked to each student’s route, so academic and transport fees are collected and tracked together, including month-wise skips.', bullets:['Transport fee assignment','Combined collection','Transport dues','Month-wise skips']},
      {title:'Control, audit and mobile access', text:'Permissions decide who can collect, give concessions or cancel receipts. Cancelled receipts are kept separately with history, and the accounts team can collect fees and check reports from the accounts mobile app.', bullets:['Role-based permissions','Cancelled receipt control','Accounts mobile app','Bank accounts and payment modes']},
    ],
    examRelatedHeading: 'Explore fees and accounts features',
    examRelated: [
      ['/modules/online-fee-payments', 'Online fee payments'],
      ['/modules/fee-reports', 'Fee reports'],
      ['/modules/concession-management', 'Concessions'],
      ['/modules/whatsapp-integration', 'WhatsApp fee reminders'],
      ['/modules/accounts-mobile', 'Accounts mobile app'],
      ['/modules/expense-management', 'Expense management'],
      ['/school-certificate-generation-software', 'Fee certificates'],
      ['/school-college-transport-management-software', 'Transport fees'],
      ['/pricing', 'Pricing'],
    ],
    faqs: [
      {q:'What is fee management software?', a:'Software that runs a school or college’s fee work in one place: fee structures, counter and online collection, receipts, reminders, dues, concessions and reports, with every payment updating the student’s ledger automatically.'},
      {q:'Which online payment gateways are supported?', a:'HDFC SmartGateway and PayU are integrated. Parents pay from the app or web, and the payment status is reconciled with the student’s ledger and receipt automatically.'},
      {q:'Can we send fee reminders to parents?', a:'Yes. Send reminders to one family or in bulk by SMS, email, WhatsApp and the parent app, with a log of what was sent.'},
      {q:'Which fee reports are available?', a:'Day collection, month-wise and session summaries, class-wise, fee-head-wise and mode-wise collection, student-wise dues, transport dues, concessions and cancelled receipts, all exportable to Excel and PDF.'},
      {q:'Does it work for colleges as well as schools?', a:'Yes. Colleges and schools use the same fee structures, collection, online payments, reminders and reports, set up for their own classes or programmes.'},
      {q:'Can we give concessions?', a:'Yes. Concessions can be applied to individual students or in bulk by authorized staff, and concession reports show their total effect.'},
      {q:'Are transport fees included?', a:'Yes. Transport fees are linked to each student’s route and collected and reported together with academic fees, including month-wise skips.'},
      {q:'What happens when a receipt is cancelled?', a:'Only authorized staff can cancel a receipt. Cancelled receipts are kept separately with their history, so collections and audits stay accurate.'},
      {q:'Can we move our old fee data into EduBridge?', a:'Yes. Outstanding balances are carried in as opening balances, which can be created in bulk and locked once verified.'},
    ],
    videos: [],
  },
  'school-attendance-management-software': {
    contextLinks: [
      { href: '/school-timetable-software', label: 'School timetable software', text: 'Teachers marked absent or on leave are picked up for period-wise substitution.' },
      { href: '/college-lecture-attendance-software', label: 'College lecture attendance', text: 'Lecture-wise attendance for colleges, taken from the faculty timetable.' },
      { href: '/school-management-software', label: 'EduBridge School ERP', text: 'Attendance, timetable, exams and fees on the same student records.' },
    ],
    path: '/school-attendance-management-software',
    eyebrow: 'School Attendance Management',
    title: 'School Attendance Management Software for Students & Staff | EduBridge ERP',
    h1: 'School Attendance Management Software Connected with Students, Teachers and Daily Operations',
    description:
      'Track student and staff attendance, leave, class-wise records, transport attendance and role-based reports with EduBridge school attendance management software.',
    intro:
      'Attendance becomes more useful when it is connected with the rest of the school system. EduBridge keeps student and staff attendance linked with class, section, user and institutional data so teachers and authorized administrators can record, review and report attendance without maintaining isolated registers.',
    audience: 'Schools seeking digital student and staff attendance with class-wise records, leave visibility, reporting and connected ERP workflows.',
    highlights: [
      'Class and section-wise student attendance records',
      'Staff and teacher attendance workflows with role-based visibility',
      'Present, absent and leave status handling within connected records',
      'Date-wise and student-wise attendance review and reporting',
      'Transport attendance workflows for assigned buses and student pickup/drop operations',
      'Authorized correction and maintenance workflows when attendance needs review',
      'Dashboards that connect attendance with student and institutional information',
      'Support for broader biometric/API integrations where institution hardware allows it',
    ],
    keywords: ['school attendance management software', 'student attendance software school', 'teacher attendance software', 'school attendance ERP', 'digital attendance system school', 'biometric attendance ERP school'],
    faqs: [
      { q: 'Can EduBridge manage both student and staff attendance?', a: 'Yes. EduBridge supports attendance workflows for students as well as staff, with role-based access and reporting appropriate to the institution.' },
      { q: 'Does EduBridge support transport attendance?', a: 'Yes. Transport workflows can record student attendance for assigned buses and support bus-wise visibility for authorized transport staff.' },
      { q: 'Can attendance be reviewed by date and student?', a: 'Yes. Authorized users can work with date-wise and student-wise attendance records and reports within the connected ERP.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'school-report-card-software': {
    path: '/school-report-card-software',
    eyebrow: 'Report Card Software',
    title: 'Report Card Software: Dynamic, CBSE & Custom Report Cards | EduBridge',
    h1: 'Dynamic Report Card Software for Schools and Colleges',
    description:
      'Generate dynamic report cards from marks, grades, attendance, co-scholastic areas and remarks. CBSE and custom formats, bulk PDFs, shared with parents. Book a demo.',
    intro:
      'Report cards should never be typed by hand. In EduBridge, report cards fill themselves from the marks, grades, attendance, co-scholastic grades and remarks already in the system. Each class and term can have its own format, CBSE or your own design, with your logo and signatures. Generate one student’s report card or the whole school’s in bulk as PDFs, and publish them to students and parents.',
    audience: 'Principals, exam controllers, coordinators and class teachers in schools, colleges and groups of institutions.',
    coverageHeading: 'Report cards that build themselves from your exam data.',
    highlights: [
      'Dynamic report cards filled automatically from marks and grades',
      'A different format for each class, term or exam',
      'CBSE-ready formats, and your own custom designs',
      'Scholastic and co-scholastic sections on the same report card',
      'Grades calculated from your grade schemes',
      'Pen-paper, internal, oral, practical and graded subjects as separate components',
      'Attendance, teacher remarks and promotion decisions included',
      'School or college logo, session details and signatures',
      'Visual report card designer to change layouts without coding',
      'Individual and bulk report card PDFs',
      'Report cards published to students and parents',
      'Pre-primary, primary, senior classes and college marksheets with SGPA/CGPA',
    ],
    examKicker: 'How report cards work',
    examHeading: 'From marks entry to published report card, with no retyping.',
    examLabel: 'FEATURE',
    examSections: [
      { title: 'Dynamic report cards', text: 'Report cards pull marks, totals, grades, attendance and remarks straight from the exam records. When a mark is corrected, the report card is correct too.', bullets: ['Filled from exam data', 'Totals and grades calculated', 'Attendance and remarks', 'No manual typing'] },
      { title: 'A format for every class and term', text: 'Pre-primary, primary and senior classes can each have their own layout, components and grading, and formats can be cloned and adjusted for the next term.', bullets: ['Class-wise formats', 'Term-wise layouts', 'Clone and adjust', 'Subject ordering'] },
      { title: 'CBSE and board formats', text: 'Use CBSE-ready scholastic and co-scholastic report card formats, or set up the structure your board or institution follows.', bullets: ['CBSE-ready formats', 'Scholastic areas', 'Co-scholastic grades', 'Board-specific structures'] },
      { title: 'Design it visually', text: 'Use the report card designer to change branding, fields, sections, grading scales and signatures without rebuilding the exam setup.', bullets: ['Logo and branding', 'Student profile fields', 'Grading scales', 'Signatures'] },
      { title: 'Bulk PDFs and publishing', text: 'Generate report cards for one student, a section or the whole school in one go, print them, and publish them to students and parents.', bullets: ['Individual PDFs', 'Bulk PDFs', 'Print-ready output', 'Shared with parents'] },
      { title: 'Results and analysis', text: 'The same marks give you result summaries, exports and class, subject, student and teacher-wise analysis.', bullets: ['Result summaries', 'Exports', 'Exam comparisons', 'Result analysis'] },
    ],
    examRelated: [
      ['/custom-report-card-designer-school', 'Report card designer'],
      ['/school-exam-marks-entry-software', 'Marks entry'],
      ['/exam-result-analysis-software', 'Result analysis'],
      ['/case-studies/custom-report-card-school', 'Report card case study'],
      ['/school-examination-management-software', 'School exam management'],
      ['/college-examination-management-software', 'College & university exams'],
    ],
    keywords: ['report card software', 'dynamic report card software', 'school report card software', 'CBSE report card software', 'report card generator', 'online report card system', 'result management software', 'college marksheet software'],
    faqs: [
      { q: 'What is a dynamic report card?', a: 'A report card that fills itself from the marks, grades, attendance and remarks already in the system, instead of being typed by hand. When data changes, the report card updates.' },
      { q: 'Do you support CBSE report card formats?', a: 'Yes. CBSE-ready scholastic and co-scholastic formats are available, and other board or institution formats can be set up.' },
      { q: 'Can different classes have different report cards?', a: 'Yes. Each class, term or exam can have its own layout, components and grading.' },
      { q: 'Can report cards include co-scholastic grades, attendance and remarks?', a: 'Yes. Co-scholastic grades, attendance, teacher remarks and promotion decisions can all appear on the report card.' },
      { q: 'Can we design our own report card?', a: 'Yes. The visual report card designer lets you change branding, fields, sections, grading scales and signatures.' },
      { q: 'Can we print report cards for the whole school at once?', a: 'Yes. Report cards are generated as PDFs for one student, a section or the whole school in one go.' },
      { q: 'Can parents see report cards online?', a: 'Yes. Report cards can be published to students and parents as well as printed.' },
      { q: 'Does it work for colleges?', a: 'Yes. Colleges use the same system for result cards and marksheets in their own format.' },
    ],
    videos: ['Mrq-GG5RZnQ'],
  },
  'school-admission-management-software': {
    path: '/school-admission-management-software',
    eyebrow: 'School Admission Management Software & AI Entrance Tests',
    title: 'School Admission Management Software with AI Tests | EduBridge ERP',
    h1: 'School Admission Management Software: Enquiries to Student Enrolment',
    description: 'Manage school admission enquiries, full follow-up history, AI-generated entrance tests, online attempts, automatic objective results and conversion to ERP student records.',
    intro: 'Move from first enquiry to confirmed admission with one connected school admission workflow. EduBridge ERP brings applicant information, complete staff follow-up history, next follow-up dates, AI-assisted entrance assessments, online attempts and automatic objective-answer results together. When a school confirms admission, the student ERP record is created without entering the same data again.',
    audience: 'Schools and education groups that need enquiry tracking, follow-up history, online entrance assessments, result management and admission conversion within one ERP.',
    highlights: [
      'Central enquiry pipeline with applicant and parent details',
      'Complete admission follow-up history, remarks and next action date',
      'AI-assisted entrance test generation for class and subject contexts',
      'Online applicant assessment with saved answers and submission',
      'Automatic marking for supported objective questions and result review',
      'Convert to Admission creates the student ERP record without duplicate entry',
      'Admission status tracking and role-based staff access',
      'Connected student records for post-admission ERP processes',
    ],
    admissionSections: [
      {title: 'Capture admission enquiries', text: 'Record the prospective student, parent contacts, class of interest and enquiry status in one admission pipeline.', bullets: [
        'Central applicant information',
        'Class-wise enquiry tracking',
        'Admission team visibility',
    ]},
      {title: 'Maintain complete follow-up history', text: 'Keep previous follow-up notes, next follow-up dates, staff activity and current enquiry status together.', bullets: [
        'Staff-wise follow-up entries',
        'Next follow-up scheduling',
        'History and remarks',
    ]},
      {title: 'Prepare AI-assisted entrance tests', text: 'Create class- and subject-based admission assessments with AI-assisted question generation and staff review.', bullets: [
        'Configure test content',
        'Review generated questions',
        'Publish admission assessment',
    ]},
      {title: 'Let applicants take tests online', text: 'Provide an online entrance assessment workflow with answer saving and final submission.', bullets: [
        'Applicant test access',
        'Online question attempts',
        'Answer submission',
    ]},
      {title: 'Review automatically calculated results', text: 'Objective answers can be evaluated automatically, with scores, percentages and assessment insights available for review.', bullets: [
        'Objective answer evaluation',
        'Result and score visibility',
        'Admission decision support',
    ]},
      {title: 'Convert the enquiry to a student record', text: 'When an applicant is admitted, the admission-conversion workflow creates the student record in the ERP without duplicate data entry.', bullets: [
        'Admission status update',
        'Automatic student record creation',
        'Connected student lifecycle',
    ]},
    ],
    keywords: [
      'school admission management software',
      'online school admission system',
      'school admission enquiry management',
      'school admission follow up software',
      'AI entrance exam software for schools',
      'online school admission test software',
      'automatic entrance test results',
      'enquiry to admission conversion software',
      'student admission management system',
    ],
    faqs: [
      { q: 'How does EduBridge manage school admission enquiries?', a: 'Admissions staff can record applicant and parent details, review enquiry status and keep follow-up history with notes and next follow-up dates.' },
      { q: 'Can schools create and conduct an entrance test online?', a: 'Yes. Staff can prepare AI-assisted entrance assessments, publish them for applicants and collect completed online test attempts.' },
      { q: 'Are entrance test results calculated automatically?', a: 'Supported objective questions can be evaluated automatically. Schools can review obtained marks and assessment results before deciding on admission.' },
      { q: 'Does Convert to Admission create a student ERP record?', a: 'Yes. The conversion workflow creates the admitted applicant’s student record in EduBridge ERP, reducing duplicate data entry.' },
      { q: 'Can admission teams see earlier follow-up conversations?', a: 'Yes. Follow-up entries retain staff activity, notes and scheduled next actions against the enquiry.' },
      ...commonFaq,
    ],
    videos: ['3VY6eYMfHro'],
    relatedSlugs: [
      'school-admission-management-software',
      'ai-entrance-exam-software',
      'school-erp',
    ],
  },
  // Used only for cross-links; the page itself is pages/school-timetable-software.jsx.
  'school-timetable-software': {
    substitutionVideo: true,
    path: '/school-timetable-software',
    eyebrow: 'School Timetable Software',
    title: 'School Timetable Software in India | EduBridge ERP',
    h1: 'School Timetable Software That Runs Live, All Day',
    description:
      'School timetable software in India: class-wise timetables, teacher workload, clash detection, smart substitution, PDF printing and parent app access.',
    intro:
      'A school timetable is not just a grid of periods. It affects teacher workload, class schedules, subject coverage, substitutions and day-to-day academic operations. EduBridge keeps timetable information connected with classes, sections, subjects, teachers and availability so schools can manage regular schedules and operational changes from the same ecosystem.',
    audience: 'Schools that want timetable planning, teacher availability and period-arrangement workflows connected with their ERP and academic data.',
    highlights: [
      'Class, section, subject, teacher and period-aware timetable planning',
      'Teacher availability and unavailability visibility during academic operations',
      'Period-arrangement workflows when a teacher is unavailable',
      'Connected teacher, class and subject assignments reduce duplicate configuration',
      'Role-based access for coordinators, academic teams and administrators',
      'Timetable information can support teacher and student day-to-day views',
      'Academic planning stays connected with syllabus, lesson plans and attendance workflows',
      'Multi-branch or institution structures can be handled through configured ERP data',
    ],
    keywords: ['school timetable software', 'school timetable management system', 'teacher timetable software', 'school period arrangement software', 'school scheduling software India', 'school ERP timetable'],
    faqs: [
      { q: 'What does school timetable software manage?', a: 'It helps organize classes, sections, subjects, teachers and periods while making schedules easier to maintain and communicate across the institution.' },
      { q: 'Can EduBridge help when a teacher is unavailable?', a: 'Yes. EduBridge includes teacher-unavailability and period-arrangement workflows so authorized staff can manage day-to-day substitutions around the existing timetable.' },
      { q: 'Is timetable data connected with other academic modules?', a: 'Yes. Timetable information can work with shared class, subject and teacher data used across attendance, academic planning and related ERP workflows.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'parent-app-for-schools': {
    path: '/parent-app-for-schools',
    eyebrow: 'Parent App for Schools',
    title: 'Parent App for Schools with Fees, Attendance & Updates | EduBridge ERP',
    h1: 'A Parent App that Keeps Families Connected with Everyday School Information',
    description:
      'Give parents connected access to attendance, fees, academic updates, notices, transport information and school communication through EduBridge school parent-app workflows.',
    intro:
      'Parents should not need different apps or repeated phone calls to understand routine school information. EduBridge can bring relevant student, fee, attendance, academic, communication and transport information into a role-based parent experience connected directly with the institution’s ERP data.',
    audience: 'Schools that want to improve parent communication and provide a connected digital experience around everyday student information.',
    highlights: [
      'Student attendance visibility for authorized parent accounts',
      'Fee dues, payment information and related account visibility',
      'Academic updates, homework, diary, notices and institutional communication',
      'Exam, result and report-related information from connected ERP workflows',
      'Transport information and journey-related notifications where configured',
      'Quick institutional notifications without depending only on manual phone calls',
      'Role-based access keeps each family connected with the appropriate student information',
      'Branded mobile experience can align with the institution identity',
    ],
    keywords: ['parent app for schools', 'school parent app', 'school app for parents', 'parent communication app school', 'school fee attendance parent app', 'school ERP mobile app parents'],
    faqs: [
      { q: 'What information can a school parent app show?', a: 'Depending on configuration, a parent app can show attendance, fees, academic updates, notices, exam information, transport updates and other student-related information from the connected school system.' },
      { q: 'Can parents receive transport or delay notifications?', a: 'Where transport workflows are configured, EduBridge can support journey-related notifications such as bus-arrival or delay updates for relevant students.' },
      { q: 'Does the parent app use the same ERP data?', a: 'Yes. The goal is to surface authorized information from the connected EduBridge platform rather than maintain a separate disconnected parent database.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'school-communication-software': {
    path: '/school-communication-software',
    eyebrow: 'School Communication Software',
    title: 'School Communication & Notification Software | EduBridge ERP',
    h1: 'School Communication Software Connected with Students, Parents and Operations',
    description:
      'Send relevant school updates, notices, reminders and operational notifications from connected ERP workflows with EduBridge communication tools.',
    intro:
      'Communication is more useful when it comes from the same system that already knows the student, class, fee, transport or academic context. EduBridge helps institutions connect notices and notifications with operational workflows so staff can communicate relevant updates without repeatedly rebuilding recipient lists in separate tools.',
    audience: 'Schools and colleges looking for communication and notification workflows connected with institutional data instead of standalone bulk-messaging tools.',
    highlights: [
      'Real-time secure chat between teachers, students and parents inside the app',
      'Reminders and notices by SMS, email, WhatsApp and push notifications',
      'Notices and institutional updates connected with role-based ERP users',
      'Class, student or workflow-relevant communication using existing institutional data',
      'Fee reminder workflows connected with student dues where configured',
      'Transport arrival, delay and route-related notifications for relevant students',
      'Academic, examination and operational updates from one connected ecosystem',
      'Parent, student and staff communication aligned with role-based access',
      'Quick notifications can reduce repetitive manual calling for routine updates',
      'Communication history can stay closer to the workflow that generated the update',
    ],
    topLink: { href: '/secure-school-chat-app', label: 'See Secure School Chat for students, teachers and parents' },
    keywords: ['school communication software', 'school notification software', 'parent communication software school', 'school messaging ERP', 'school alert system', 'student notification software'],
    faqs: [
      { q: 'Why connect school communication with ERP data?', a: 'Connected communication makes it easier to send relevant updates to the right users because class, student, fee, transport and role information already exists in the same institutional system.' },
      { q: 'Can EduBridge send transport-related notifications?', a: 'Yes. Transport workflows can support relevant alerts such as bus-arrival and delay notifications for students or families associated with the route.' },
      { q: 'Can communication be targeted instead of sent to everyone?', a: 'Role-based and workflow-aware data can help institutions communicate with the relevant users or groups rather than treating every message as a school-wide broadcast.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'student-information-system-school': {
    path: '/student-information-system-school',
    eyebrow: 'Student Information System',
    title: 'Student Information System for Schools | EduBridge ERP + LMS',
    h1: 'A Student Information System Connected with the Full School ERP',
    description:
      'Centralize student profiles, family information, classes, attendance, fees, academics, exams, transport and communication with EduBridge student information system workflows.',
    intro:
      'A student information system becomes far more valuable when the student record is not isolated from daily school operations. EduBridge connects student identity and profile information with classes, attendance, fees, academics, examinations, transport, communication and role-based digital experiences so authorized teams work from a shared source of institutional data.',
    audience: 'Schools looking for a student information system that is part of a broader ERP + LMS platform rather than a standalone student database.',
    highlights: [
      'Central student profile and family information',
      'Class, section, subject and academic-year relationships',
      'Attendance, leave and day-to-day student records',
      'Fee dues, payments and finance-related student information',
      'Examinations, marks, grades, results and report-card workflows',
      'Transport assignments, pickup/drop information and related operations',
      'Parent, student, teacher and management views based on role permissions',
      'One connected record reduces repeated data entry across separate school tools',
    ],
    keywords: ['student information system school', 'school SIS software', 'student management system school', 'student database school ERP', 'school student record software', 'SIS school India'],
    faqs: [
      { q: 'What is a student information system in a school?', a: 'A student information system stores and organizes core student records and relationships such as profile, family, class, attendance and academic information. In a connected ERP, that record can also support fees, exams, transport and communication.' },
      { q: 'Is EduBridge SIS separate from the school ERP?', a: 'No. Student information is designed to work as part of the broader EduBridge ERP + LMS ecosystem so institutional workflows can use the same authorized student data.' },
      { q: 'Can different roles see different parts of student information?', a: 'Yes. Role-based access is used so teachers, administrators, accounts teams, parents, students and management can receive the information appropriate to their responsibilities.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'how-to-choose-school-erp': {
    path: '/how-to-choose-school-erp',
    eyebrow: 'School ERP Buyer Guide',
    title: 'How to Choose School ERP Software: 2026 Buyer Checklist | EduBridge',
    h1: 'How to Choose School ERP Software: A Practical Buyer Checklist for Schools',
    description:
      'Compare school ERP software using practical criteria for academics, LMS, exams, fees, attendance, transport, mobile apps, security, implementation, AI and long-term scalability.',
    intro:
      'Choosing a school ERP should start with the institution’s real workflows, not the length of a vendor feature list. Schools should evaluate how well the platform connects academic planning, administration, finance, examinations, communication and day-to-day operations; how easily users can adopt it; and whether the system can grow with future requirements without forcing the school into disconnected add-on tools.',
    audience: 'Principals, management teams, administrators and IT coordinators comparing school ERP vendors or preparing an ERP evaluation checklist.',
    highlights: [
      'Check whether ERP and LMS share the same student, teacher, class and subject data',
      'Evaluate examination depth: schedules, marks, report cards, seating and invigilation',
      'Review fee workflows, online payments, dues, receipts and finance reporting',
      'Test attendance, timetable, transport, admissions and communication workflows',
      'Ask for real product demonstrations instead of relying only on feature claims',
      'Check mobile access for parents, students, teachers and operational staff',
      'Evaluate configuration, implementation, migration, support and multi-campus scalability',
      'Treat AI as useful only when it improves real workflows and keeps humans in control',
    ],
    keywords: ['how to choose school ERP', 'school ERP buying guide', 'school ERP checklist', 'best school ERP features', 'compare school ERP software', 'school management software buying guide'],
    faqs: [
      { q: 'What are the most important features to check in a school ERP?', a: 'Start with student information, academics, attendance, fees, examinations, report cards, admissions, transport, communication, LMS, role-based access, mobile experiences, reporting, implementation and support. The important question is whether these workflows are genuinely connected.' },
      { q: 'Should a school choose separate ERP and LMS products?', a: 'Separate products can work, but schools should evaluate the cost and complexity of duplicate users, classes, subjects and integrations. A connected ERP + LMS can reduce repeated data and fragmented workflows.' },
      { q: 'How should schools evaluate AI features in ERP software?', a: 'Ask the vendor to demonstrate the AI workflow using real school tasks. Prefer assistive features that save time while keeping teachers or authorized staff in control of important academic outcomes.' },
      { q: 'Why is a live product demo important before selecting ERP?', a: 'A live demo helps the school verify whether claimed features are actually integrated, usable and relevant to its processes instead of existing only as a marketing checklist.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk', 'JGlX1PpvmOI'],
  },
  'ai-lesson-plan-generator-school': {
    path: '/ai-lesson-plan-generator-school',
    eyebrow: 'AI Lesson Planning',
    title: 'AI Lesson Plan Generator for Schools | EduBridge ERP + LMS',
    h1: 'AI-Assisted Lesson Planning Connected with Syllabus, Classes and Teaching Workflows',
    description:
      'Help teachers create editable lesson-plan drafts using class, subject, topic and syllabus context, then connect planning with teaching, assessment and completion workflows in EduBridge.',
    intro:
      'A useful AI lesson-plan tool should do more than generate generic text. EduBridge places AI assistance inside the academic workflow so teachers can work with class, subject, syllabus breakup, topic, objectives, activities, resources, assessment methods and planned periods, review the draft and keep the final plan under teacher control.',
    audience: 'Schools and academic teams that want to reduce repetitive lesson-plan preparation while keeping plans connected with real syllabus and classroom workflows.',
    highlights: [
      'AI-assisted lesson-plan drafts using class, subject and topic context',
      'Learning objectives, activities, resources and assessment-method suggestions',
      'Planned periods and teaching sequence can be organized around academic requirements',
      'Lesson plans remain editable so teachers review and refine the final content',
      'Plans can stay connected with syllabus breakup and completion workflows',
      'Assessment and worksheet workflows can continue from the same academic context',
      'Coordinator or leadership review can be supported through role-based academic workflows',
      'ERP + LMS integration keeps teacher, subject, class and academic data connected',
    ],
    keywords: ['AI lesson plan generator school', 'AI lesson planner for teachers', 'school lesson plan software AI', 'AI lesson planning software India', 'teacher lesson plan ERP', 'AI lesson plan generator for teachers'],
    faqs: [
      { q: 'How does an AI lesson plan generator help teachers?', a: 'It can reduce repetitive drafting by suggesting structured objectives, activities, resources, assessment methods and teaching sequences from the supplied academic context. Teachers should still review and adapt the final plan for their students.' },
      { q: 'Can EduBridge connect lesson plans with syllabus breakup?', a: 'Yes. EduBridge academic workflows are designed so syllabus planning, lesson plans, assessments and completion tracking can work around the same class and subject context.' },
      { q: 'Does AI publish a lesson plan without teacher review?', a: 'No. AI is used as an assistive drafting layer. Teachers can review, edit and finalize the lesson plan before it becomes part of the academic workflow.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'ai-syllabus-breakup-school': {
    path: '/ai-syllabus-breakup-school',
    eyebrow: 'AI Syllabus Planning',
    title: 'AI Syllabus Breakup & Academic Planning Software | EduBridge ERP',
    h1: 'Turn a Syllabus into a Practical Teaching Plan with AI-Assisted Syllabus Breakup',
    description:
      'Create and organize syllabus breakup by class, subject, topics, periods and teaching windows with AI assistance, teacher review and connected completion tracking in EduBridge.',
    intro:
      'Syllabus planning becomes difficult when the annual curriculum, available teaching time, lesson plans and completion tracking live in separate documents. EduBridge helps academic teams structure syllabus breakup inside the ERP + LMS, use AI assistance to accelerate planning, assign the right academic context and track progress as teaching moves forward.',
    audience: 'Schools, coordinators, HODs and teachers looking for structured syllabus planning and completion tracking with practical AI assistance.',
    highlights: [
      'AI-assisted syllabus breakup from subject and curriculum context',
      'Organize topics, subtopics, teaching periods and planned academic windows',
      'Class, section, subject and teacher context stays connected with ERP data',
      'Teachers can review and edit AI-assisted planning before final use',
      'Create lesson plans from the planned syllabus workflow',
      'Track syllabus completion instead of maintaining disconnected manual sheets',
      'Coordinator and leadership visibility supports academic follow-up',
      'Connected assessment and worksheet workflows can use the same teaching context',
    ],
    keywords: ['AI syllabus breakup software', 'school syllabus planning software', 'AI curriculum planner school', 'syllabus completion tracker school', 'academic planning software school', 'AI syllabus planner teachers'],
    faqs: [
      { q: 'What is syllabus breakup software?', a: 'Syllabus breakup software helps academic teams convert a broad curriculum into a structured teaching plan organized by topics, periods or time windows, then track progress against that plan.' },
      { q: 'Can AI help create a syllabus breakup?', a: 'Yes. AI can assist with structuring the supplied syllabus or topic context into a draft plan. Teachers or academic coordinators should review the result before adopting it.' },
      { q: 'Can syllabus completion be tracked after planning?', a: 'Yes. EduBridge supports syllabus planning and completion workflows so institutions can compare planned academic work with teaching progress.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'ai-worksheet-generator-school': {
    path: '/ai-worksheet-generator-school',
    eyebrow: 'AI Worksheets',
    title: 'AI Worksheet Generator for Schools & Teachers | EduBridge ERP + LMS',
    h1: 'Create Classroom Worksheets Faster with AI and Keep Them Connected with Teaching',
    description:
      'Create AI-assisted worksheets from class, subject, topic and lesson context, review the questions and use them inside connected EduBridge academic and LMS workflows.',
    intro:
      'Worksheets are most useful when they match what students are actually learning. EduBridge can use the current class, subject, topic or lesson context to help teachers prepare worksheet content faster, while keeping the teacher responsible for reviewing difficulty, wording and final suitability before students receive it.',
    audience: 'Teachers and schools that want faster worksheet preparation without separating content creation from lesson planning and classroom workflows.',
    highlights: [
      'AI-assisted worksheet creation using class, subject and topic context',
      'Use lesson-plan or syllabus context to keep practice aligned with teaching',
      'Generate varied practice material without repeatedly starting from a blank page',
      'Teacher review and editing before worksheets are shared or used',
      'Support for classroom practice, revision and reinforcement workflows',
      'Keep worksheets connected with the same ERP + LMS academic structure',
      'Reduce repetitive preparation while preserving teacher judgement',
      'Move naturally from syllabus planning to lesson plan, worksheet and assessment workflows',
    ],
    keywords: ['AI worksheet generator school', 'AI worksheet generator teachers', 'school worksheet software', 'AI worksheets for students', 'worksheet generator by topic', 'AI teaching worksheet software India'],
    faqs: [
      { q: 'Can teachers generate worksheets by topic?', a: 'Yes. The workflow can use class, subject and topic context so worksheet drafts are more closely related to the material being taught.' },
      { q: 'Are AI-generated worksheets automatically sent to students?', a: 'The intended workflow keeps teachers in control. Teachers can review and edit generated content before deciding how it should be used or shared.' },
      { q: 'Can worksheets connect with lesson planning?', a: 'Yes. EduBridge is designed to connect syllabus, lesson-plan, worksheet and assessment workflows around shared academic context instead of treating each as a separate tool.' },
      ...commonFaq,
    ],
    videos: [],
  },
  'ai-question-paper-generator-school': {
    path: '/ai-question-paper-generator-school',
    eyebrow: 'AI Question Papers',
    title: 'AI Question Paper Generator for Schools | EduBridge QuestionForge',
    h1: 'Generate School Question Papers with AI, Academic Context and Teacher Review',
    description:
      'Create AI-assisted question papers using class, subject, topic, marks and instructions, review the questions and produce school-ready assessments with EduBridge workflows.',
    intro:
      'Question-paper generation should respect academic context rather than produce random questions. EduBridge supports AI-assisted assessment creation using details such as class, subject, syllabus or topic, marks and instructions, helping teachers prepare a draft faster and then review the final paper before use.',
    audience: 'Schools, examination teams and teachers looking for AI-assisted question-paper preparation connected with assessment and ERP workflows.',
    highlights: [
      'Generate question drafts from class, subject, syllabus or topic context',
      'Use marks and assessment instructions to guide paper preparation',
      'Teacher review keeps difficulty, relevance and wording under educator control',
      'Create school-branded assessment outputs in supported workflows',
      'Use the same academic context for worksheets, assessments and evaluation',
      'Reduce repetitive paper-setting effort for teachers and examination teams',
      'Question generation can sit inside the broader EduBridge ERP + LMS ecosystem',
      'Supported assessment workflows can continue into answer evaluation and results',
    ],
    keywords: ['AI question paper generator school', 'AI exam paper generator teachers', 'school question paper software AI', 'AI test generator school', 'question paper generator India', 'EduBridge QuestionForge'],
    faqs: [
      { q: 'What information can be used to generate an AI question paper?', a: 'A useful workflow can use academic details such as class, subject, syllabus or topic, marks and instructions so the draft is generated around the intended assessment context.' },
      { q: 'Can teachers review AI-generated questions?', a: 'Yes. Teacher review is an important part of the workflow so questions can be checked for correctness, difficulty, wording and relevance before the paper is used.' },
      { q: 'Can question papers connect with evaluation?', a: 'Yes. EduBridge includes connected assessment and AI-assisted answer-evaluation workflows, allowing supported assessment activity to continue beyond question generation.' },
      ...commonFaq,
    ],
    videos: ['jX8am6fMDHk'],
  },
  'ai-teacher-assistant-school': {
    path: '/ai-teacher-assistant-school',
    eyebrow: 'AI Teacher Assistant',
    title: 'AI Teacher Assistant for Schools | Lesson Plans, Worksheets & Assessments',
    h1: 'An AI Teacher Assistant Connected with Real School Academic Workflows',
    description:
      'Support teachers with AI-assisted syllabus planning, lesson plans, worksheets, assessments and evaluation while keeping class, subject and ERP + LMS context connected in EduBridge.',
    intro:
      'A school AI assistant becomes more useful when it understands the workflow the teacher is already completing. EduBridge connects AI assistance with syllabus planning, lesson plans, worksheets, assessments and supported evaluation workflows so teachers can reduce repetitive preparation without moving academic work into disconnected public tools.',
    audience: 'Schools evaluating practical AI tools for teachers and looking for assistance that works inside structured academic workflows.',
    highlights: [
      'Assist with syllabus breakup and academic planning',
      'Create editable lesson-plan drafts from teaching context',
      'Prepare topic-aligned worksheets and practice material',
      'Generate assessment and question-paper drafts for teacher review',
      'Support AI-assisted evaluation in configured assessment workflows',
      'Reuse class, subject and academic context already available in the platform',
      'Keep teachers in control of final academic content and decisions',
      'Connect AI assistance with ERP + LMS rather than adding another isolated tool',
    ],
    keywords: ['AI teacher assistant school', 'AI tools for teachers school ERP', 'AI assistant for teachers India', 'AI lesson plan worksheet assessment teacher', 'school AI teaching assistant', 'AI education ERP teachers'],
    faqs: [
      { q: 'What can an AI teacher assistant do in EduBridge?', a: 'Supported workflows can assist teachers with syllabus planning, lesson-plan drafts, worksheets, assessments, question creation and evaluation support while using relevant academic context.' },
      { q: 'Does an AI teacher assistant replace the teacher?', a: 'No. It is intended to reduce repetitive drafting and preparation. Teachers remain responsible for reviewing content, adapting it to students and making final academic decisions.' },
      { q: 'Why connect an AI teacher assistant with school ERP and LMS data?', a: 'Connection with authorized class, subject and academic context can make assistance more relevant and reduce repeated data entry compared with moving work between separate tools.' },
      ...commonFaq,
    ],
    videos: [],
  },

  "school-exam-marks-entry-software": {
  "path": "/school-exam-marks-entry-software",
  "eyebrow": "Examination Management",
  "title": "Marks Entry Software for Schools: Grades & Locking | EduBridge",
  "h1": "Marks Entry Software for Schools: Assessment Components and Grade Controls",
  "description": "Teachers enter marks by subject and component, grades calculate automatically and marks can be locked. Report cards generate in one click.",
  "intro": "Examination teams can configure assessment components and control entry, review and publication. Teacher permissions, mark locks and exports help reduce isolated spreadsheets and uncontrolled changes.",
  "audience": "School principals, examination controllers, coordinators and teachers evaluating connected examination software.",
  "highlights": [
    "Marks entry by class, subject and exam",
    "Configurable term and component schemes",
    "Marks and grade-oriented assessments",
    "Teacher assignment-based access",
    "Marks import and export workflows",
    "Authorized marks locking and unlocking",
    "Marks access audit history",
    "Report card and result integration"
  ],
  "keywords": [
    "school exam marks entry software",
    "school grade management software",
    "marks locking examination ERP",
    "assessment component marks system"
  ],
  "faqs": [
    {
      "q": "Can marks be locked after review?",
      "a": "Authorized exam users can use marks locking and unlocking controls according to their configured workflows."
    },
    {
      "q": "Does EduBridge cover the full examination lifecycle?",
      "a": "EduBridge connects scheduling, seating plans, invigilator duties, answer-script handling, marks, results and report-card workflows in its examination module."
    },
    {
      "q": "Are AI-generated examination outputs reviewed by staff?",
      "a": "Yes. AI assistance supports planning and academic workflows; teachers and authorized examination staff retain review and final decision-making control."
    },
    {
      "q": "Can schools use their own report-card designs?",
      "a": "Schools can configure report-card layouts and grading structures according to supported template and assessment settings."
    }
  ],
  "videos": []
},
  "school-exam-scheduling-software": {
  "path": "/school-exam-scheduling-software",
  "eyebrow": "Examination Management",
  "title": "School Exam Scheduling & Date Sheet Software | EduBridge ERP",
  "h1": "School Exam Scheduling and Date Sheet Management Software",
  "description": "Plan class-wise school exam schedules, bulk-edit examination dates, publish date sheets and coordinate downstream seating and marks in EduBridge ERP.",
  "intro": "Build and maintain exam schedules with class, subject, session and dates connected. Coordinate date sheets for students and align examination sessions with room planning, invigilation and results.",
  "audience": "School principals, examination controllers, coordinators and teachers evaluating connected examination software.",
  "highlights": [
    "Class- and subject-wise exam schedules",
    "Bulk exam scheduling and date/time changes",
    "Copy schedules between classes",
    "Excel import and export workflows",
    "Publish student date sheets",
    "Connect schedules with seating and invigilation",
    "Align schedules with marks and assessment schemes",
    "Manage multiple examination cycles"
  ],
  "keywords": [
    "school exam scheduling software",
    "school exam date sheet software",
    "exam timetable generator school",
    "school exam schedule management"
  ],
  "faqs": [
    {
      "q": "Can examination dates be updated in bulk?",
      "a": "Bulk scheduling and exam-date update workflows are available for authorized examination staff."
    },
    {
      "q": "Can the schedule be published to students?",
      "a": "The examination scheduling workflow supports publishing relevant date-sheet information."
    },
    {
      "q": "Does EduBridge cover the full examination lifecycle?",
      "a": "EduBridge connects scheduling, seating plans, invigilator duties, answer-script handling, marks, results and report-card workflows in its examination module."
    },
    {
      "q": "Are AI-generated examination outputs reviewed by staff?",
      "a": "Yes. AI assistance supports planning and academic workflows; teachers and authorized examination staff retain review and final decision-making control."
    },
    {
      "q": "Can schools use their own report-card designs?",
      "a": "Schools can configure report-card layouts and grading structures according to supported template and assessment settings."
    }
  ],
  "videos": []
},
  "exam-invigilation-management-software": {
  "path": "/exam-invigilation-management-software",
  "eyebrow": "Examination Management",
  "title": "Intelligent Invigilator Allocation & Exam Duty Software | EduBridge",
  "h1": "Intelligent Exam Invigilator Allocation and Duty Management",
  "description": "Coordinate school invigilator duties, conflict-aware allocations, room assignments, duty acknowledgements and attendance in EduBridge ERP.",
  "intro": "Connect invigilator assignment with rooms, dates and examination sessions instead of allocating staff from separate spreadsheets. Duty plans can be reviewed by authorized examination teams.",
  "audience": "School principals, examination controllers, coordinators and teachers evaluating connected examination software.",
  "highlights": [
    "Intelligent invigilator allocation support",
    "Room-wise staff and session assignments",
    "Conflict-aware duty planning",
    "Invigilator duty charts",
    "Duty acknowledgement tracking",
    "Invigilator attendance workflows",
    "Connected examination room roster",
    "Human review before publication"
  ],
  "keywords": [
    "invigilator allocation software",
    "smart exam duty allocation",
    "school invigilation management",
    "invigilator duty chart school"
  ],
  "faqs": [
    {
      "q": "Can the system help identify competing duties?",
      "a": "Duty planning includes conflict awareness alongside room and exam-session assignments."
    },
    {
      "q": "Does EduBridge cover the full examination lifecycle?",
      "a": "EduBridge connects scheduling, seating plans, invigilator duties, answer-script handling, marks, results and report-card workflows in its examination module."
    },
    {
      "q": "Are AI-generated examination outputs reviewed by staff?",
      "a": "Yes. AI assistance supports planning and academic workflows; teachers and authorized examination staff retain review and final decision-making control."
    },
    {
      "q": "Can schools use their own report-card designs?",
      "a": "Schools can configure report-card layouts and grading structures according to supported template and assessment settings."
    }
  ],
  "videos": [
    "JGlX1PpvmOI"
  ]
},
  "school-answer-script-management-software": {
  "path": "/school-answer-script-management-software",
  "eyebrow": "Examination Management",
  "title": "Answer Script Collection, Evaluation & Rechecking Software | EduBridge",
  "h1": "Track Answer Sheets from Collection to Evaluation and Return",
  "description": "Track school answer-sheet collection, room-wise reconciliation, handovers, evaluator assignments, checking progress, return and rechecking with EduBridge.",
  "intro": "Maintain accountability for physical answer scripts without claiming that every paper is automatically graded. From room-wise collection and bundles to staff handovers, evaluator workflow, return and rechecking, examination teams can see where records stand.",
  "audience": "School principals, examination controllers, coordinators and teachers evaluating connected examination software.",
  "highlights": [
    "Room-wise answer-script collection",
    "Reconciliation of collected sheets",
    "Bundle management and handovers",
    "Evaluator assignment and acceptance",
    "Checking progress and completion",
    "Answer script return records",
    "Rechecking requests and status",
    "PDF registers and audit records"
  ],
  "keywords": [
    "school answer script tracking software",
    "answer sheet collection management",
    "exam answer booklet handover system",
    "evaluation progress tracking software"
  ],
  "faqs": [
    {
      "q": "Does the system manage physical answer sheets?",
      "a": "Yes. It provides digital records and handover workflows for physical answer scripts."
    },
    {
      "q": "Does script tracking automatically grade every exam paper?",
      "a": "No. Script tracking is separate from AI-assisted scanned-answer evaluation and staff checking."
    },
    {
      "q": "Does EduBridge cover the full examination lifecycle?",
      "a": "EduBridge connects scheduling, seating plans, invigilator duties, answer-script handling, marks, results and report-card workflows in its examination module."
    },
    {
      "q": "Are AI-generated examination outputs reviewed by staff?",
      "a": "Yes. AI assistance supports planning and academic workflows; teachers and authorized examination staff retain review and final decision-making control."
    },
    {
      "q": "Can schools use their own report-card designs?",
      "a": "Schools can configure report-card layouts and grading structures according to supported template and assessment settings."
    }
  ],
  "videos": []
},
  "school-examination-management-software": {
  "path": "/school-examination-management-software",
  "eyebrow": "Examination Management",
  "title": "School Examination Management System & Software | EduBridge",
  "h1": "School Examination Management System: From Date Sheets to Report Cards and Result Analysis",
  "description": "Date sheets, seating plans, invigilation, marks entry, dynamic report cards and result analysis in one school exam system. Book a free demo.",
  "intro": "Examination operations should not depend on disconnected registers. EduBridge brings schedules, rooms, invigilation, answer-script accountability, marks and report-card workflows together. AI supports seating and academic tasks while authorized staff review important decisions.",
  "audience": "School principals, examination controllers, coordinators and teachers evaluating connected examination software.",
  "highlights": [
    "Exam schedules, date sheets and publishing",
    "AI-assisted seating plans and room allocation",
    "Intelligent invigilator duty planning",
    "Answer script collection and chain of custody",
    "Marks entry, schemes and publication controls",
    "Custom report cards and results",
    "AI assessments and online tests",
    "Class, student, subject and teacher-wise result analysis",
    "Examination spending and records"
  ],
  "keywords": [
    "school examination management system",
    "school examination management software",
    "exam management software for schools",
    "AI exam seating plan software",
    "invigilator allocation software",
    "answer sheet tracking software",
    "custom school report card software"
  ],
  "faqs": [
    {
      "q": "What is a school examination management system?",
      "a": "It is software that runs the whole exam cycle in one place: date sheets, seating plans, invigilation, answer scripts, marks entry, report cards and result analysis."
    },
    {
      "q": "Do you have exam software for colleges and universities?",
      "a": "Yes. EduBridge also runs college and university exams, with department views for HODs, faculty invigilation and answer-script evaluation."
    },
    {
      "q": "Can an exam controller track answer scripts after an examination?",
      "a": "The answer-script workflow supports collection, handover, reconciliation, evaluator assignment, return and rechecking records."
    },
    {
      "q": "Does EduBridge cover the full examination lifecycle?",
      "a": "EduBridge connects scheduling, seating plans, invigilator duties, answer-script handling, marks, results and report-card workflows in its examination module."
    },
    {
      "q": "Are AI-generated examination outputs reviewed by staff?",
      "a": "Yes. AI assistance supports planning and academic workflows; teachers and authorized examination staff retain review and final decision-making control."
    },
    {
      "q": "Can schools use their own report-card designs?",
      "a": "Schools can configure report-card layouts and grading structures according to supported template and assessment settings."
    }
  ],
  "videos": [
    "JGlX1PpvmOI",
    "ObbbYkWbT5U"
  ],
  "examSections": [
    {
      "title": "Exam schedules, date sheets and publishing",
      "text": "Configure class- and subject-wise exam dates, coordinate exam sessions, and publish schedules for authorized users.",
      "bullets": [
        "Class- and subject-wise schedules",
        "Bulk date and time changes",
        "Schedule import/export",
        "Published date-sheet visibility"
      ]
    },
    {
      "title": "AI-assisted seating plans and room allocation",
      "text": "Plan examination seating using room capacities and student information, review allocations and publish printable seating layouts.",
      "bullets": [
        "Room capacity and student allocations",
        "AI-assisted seating analysis",
        "Manual review and adjustments",
        "Seating-plan PDF and audit history"
      ]
    },
    {
      "title": "Intelligent invigilator duty planning",
      "text": "Allocate staff to examination rooms and sessions with duty coordination and conflict awareness.",
      "bullets": [
        "Room-wise invigilator duties",
        "Conflict-aware allocation support",
        "Duty charts and acknowledgement",
        "Invigilator attendance workflows"
      ]
    },
    {
      "title": "Answer script collection and chain of custody",
      "text": "Track physical answer sheets from collection to handover, bundles, evaluator assignment, checking and return.",
      "bullets": [
        "Room-wise collection and reconciliation",
        "Script bundles and handovers",
        "Evaluator acceptance and checking progress",
        "Returns, rechecking and audit trail"
      ]
    },
    {
      "title": "Marks entry, schemes and publication controls",
      "text": "Manage examination components, subject marks, grades, review stages and authorized marks locking.",
      "bullets": [
        "Marks and grades components",
        "Teacher-wise marks access",
        "Excel import/export",
        "Locking, review and audit controls"
      ]
    },
    {
      "title": "Custom report cards and results",
      "text": "Build school-specific report-card formats using connected marks, grading, attendance and scholastic/co-scholastic information.",
      "bullets": [
        "Customizable report-card templates",
        "Term and class-specific layouts",
        "Co-scholastic grading and remarks",
        "Printable PDF outputs"
      ]
    },
    {
      "title": "AI assessments and online tests",
      "text": "Create AI-assisted questions, publish assessments, support online student attempts and teacher-reviewed evaluation workflows.",
      "bullets": [
        "AI question generation assistance",
        "Online attempts and answer records",
        "AI-assisted evaluation with review",
        "Publishable assessment results"
      ]
    },
    {
      "title": "Examination spending and records",
      "text": "Maintain examination-related expense entries and supporting bills as part of administration workflows.",
      "bullets": [
        "Expense categories and entries",
        "Bill attachment records",
        "Correction and cancellation controls",
        "Connected exam administration"
      ]
    }
  ],
  "examRelated": [
    ["/school-exam-scheduling-software", "Exam date sheets"],
    ["/exam-seating-plan-software", "Exam seating plans"],
    ["/exam-invigilation-management-software", "Invigilator allocation"],
    ["/school-answer-script-management-software", "Answer-script tracking"],
    ["/school-exam-marks-entry-software", "Marks entry"],
    ["/school-report-card-software", "Report card software"],
    ["/custom-report-card-designer-school", "Report card designer"],
    ["/exam-result-analysis-software", "Result analysis"],
    ["/college-examination-management-software", "College & university exams"]
  ]
},

  // Used only for cross-links; the page itself is pages/school-hr-payroll-software.jsx.
  'school-hr-payroll-software': {
    path: '/school-hr-payroll-software',
    eyebrow: 'HR & Payroll Software',
    title: 'HR & Payroll Software for Schools & Colleges | EduBridge',
    h1: 'HR and Payroll Software for Schools and Colleges: Staff Attendance, Leave, Holidays and Payslips',
    description:
      'School HR and payroll: geo-fenced app punch in/out, leave with auto balances, holidays, salary structures, payroll with PF and TDS, payslips emailed to staff.',
    intro:
      'EduBridge gives schools and colleges a complete HR system for teaching and non-teaching staff. Keep every employee’s record and documents in one place, let staff punch in and out from the mobile app, manage leave requests and balances, and maintain the holiday calendar. At month end, run payroll from your salary structures with PF and TDS deductions, and email every employee their payslip, which they can also download any time from My Payslips. Principals and HODs approve leave, and teacher absences flow straight into substitution planning.',
    audience: 'HR teams, accounts teams, principals, HODs and management of schools, colleges and school groups.',
    coverageHeading: 'Everything HR needs for teaching and non-teaching staff.',
    highlights: [
      'Employee profiles, departments and staff directory',
      'Staff punch in and out from the mobile app, or HR marks attendance',
      'Monthly attendance registers and summaries',
      'Leave types, requests, approvals and leave balances',
      'Holiday calendar and teaching days used by attendance and HR',
      'Salary structures for every employee',
      'Monthly payroll runs with PF and TDS deductions, reviewed before finalising',
      'Payslips emailed to employees, and available as PDFs in My Payslips',
      'Employee documents stored and verified in the document vault',
      'Staff responsibilities, appointments and certificates',
      'Teacher absences connected to substitution planning',
      'HR and employee access from web and mobile',
    ],
    roleCardsKicker: 'Who uses it',
    roleCardsHeading: 'HR runs it, employees serve themselves, leaders approve.',
    roleCards: [
      ['HR and accounts', 'Runs staff records and payroll.', [
        'Creates employee profiles and login accounts',
        'Marks and corrects staff attendance',
        'Maintains leave types and the holiday calendar',
        'Sets salary structures and runs monthly payroll with PF and TDS',
        'Emails payslips to all employees in one go',
        'Attendance registers and payroll reports',
      ]],
      ['Employees', 'Teachers and non-teaching staff.', [
        'Punch in and out from the mobile app',
        'See their own attendance calendar',
        'Apply for leave and check leave balances',
        'Receive their payslip by email every month',
        'Download past payslips from My Payslips',
        'See the holiday calendar',
      ]],
      ['Principals and HODs', 'Approve and oversee.', [
        'Approve or reject leave requests',
        'See who is absent today',
        'Plan substitutions for absent teachers',
        'Review staff responsibilities and duties',
        'Staff attendance summaries',
      ]],
    ],
    examKicker: 'HR features',
    examHeading: 'From joining day to monthly payslip.',
    examIntro: 'Each part uses the same employee record, so attendance, leave and holidays feed payroll without re-entry.',
    examLabel: 'FEATURE',
    examSections: [
      { title: 'Employee records', text: 'One profile for every employee with department, role, contact details and login account, plus a searchable staff directory and an HR dashboard.', bullets: ['Employee profiles', 'Departments and roles', 'Login accounts', 'Staff directory'] },
      { title: 'Staff attendance with app punch in/out', text: 'Staff punch in and out from the mobile app, or HR marks attendance daily or for a date range. Monthly registers and summaries are ready for payroll, and employees see their own attendance calendar.', bullets: ['Punch in/out from the app', 'Daily and date-range marking', 'Monthly registers', 'My attendance calendar'] },
      { title: 'Leave management', text: 'Set up leave types, let employees apply, and route requests to HR, HODs or the principal for approval. Balances update automatically.', bullets: ['Leave types', 'Online leave requests', 'Approval workflow', 'Leave balances'] },
      { title: 'Holidays and teaching days', text: 'Maintain the institution’s holiday calendar and teaching days once. Attendance, HR and academic planning all use the same calendar.', bullets: ['Holiday calendar', 'Teaching days', 'Used by attendance', 'Used by planning'] },
      { title: 'Payroll with PF and TDS, and payslips', text: 'Set salary structures, generate the monthly payroll run with PF and TDS deductions, review it and finalise. Payslips are emailed to every employee and stay available as PDFs in My Payslips.', bullets: ['Salary structures', 'PF and TDS deductions', 'Payslips by email', 'PDF payslips in My Payslips'] },
      { title: 'Documents and responsibilities', text: 'Store and verify employee documents, record appointments and responsibilities beyond job titles, and issue certificates for staff contributions.', bullets: ['Document vault', 'Document verification', 'Appointments and duties', 'Staff certificates'] },
    ],
    examRelatedHeading: 'Explore HR features',
    examRelated: [
      ['/modules/employee-attendance', 'Staff attendance'],
      ['/modules/leave-management', 'Leave management'],
      ['/modules/holiday-teaching-days', 'Holidays and teaching days'],
      ['/school-substitution-management-software', 'Substitution management'],
      ['/teacher-performance-appraisal-software', 'Teacher performance & appraisal'],
      ['/modules/document-vault', 'Document vault'],
      ['/school-certificate-generation-software', 'Relieving letters and pay certificates'],
    ],
    keywords: ['school HR software', 'school payroll software', 'HR and payroll software for schools', 'college HR payroll software', 'staff attendance management system for schools', 'leave management system for schools', 'payslip email software', 'teacher payroll software India', 'school payroll software with PF and TDS', 'staff attendance app for schools'],
    faqs: [
      { q: 'What does school HR and payroll software do?', a: 'It keeps every staff member’s record, attendance, leave and holidays in one system, runs monthly payroll from salary structures and sends payslips to employees.' },
      { q: 'Are payslips emailed to employees?', a: 'Yes. When payroll is finalised, every employee receives their payslip by email, and can download current and past payslips as PDFs from My Payslips.' },
      { q: 'How is staff attendance marked?', a: 'Staff punch in and out from the mobile app, and HR can also mark attendance daily or for a date range. Monthly registers and summaries are generated automatically.' },
      { q: 'Does payroll handle PF and TDS?', a: 'Yes. PF and TDS are deducted in the monthly payroll run according to each employee’s salary structure, and shown on the payslip.' },
      { q: 'Can staff apply for leave online?', a: 'Yes. Employees apply for leave, HR, HODs or the principal approve or reject it, and leave balances update automatically.' },
      { q: 'Does it manage holidays?', a: 'Yes. The holiday calendar and teaching days are maintained once and used by staff attendance, HR and academic planning.' },
      { q: 'Does it work for both teaching and non-teaching staff?', a: 'Yes. Teachers, administrative staff and all other employees are managed in the same HR system.' },
      { q: 'Does it work for colleges?', a: 'Yes. Colleges use the same employee records, attendance, leave, holidays and payroll, organised by department.' },
      { q: 'Is HR and payroll included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules, including HR and payroll. Larger schools and groups get a custom quote.' },
    ],
    videos: [],
  },
  'school-certificate-generation-software': {
    path: '/school-certificate-generation-software',
    eyebrow: 'Certificates & Documents',
    title: 'Certificate & TC Generation Software for Schools & Colleges | EduBridge',
    h1: 'Generate Transfer Certificates, Bonafide, Fee and Staff Certificates in Your Own Branded Format',
    description:
      'Generate TCs, bonafide, fee and disciplinary certificates for students, and relieving letters and pay certificates for staff, in your branded format. Book a demo.',
    intro:
      'Typing certificates in Word wastes the office’s time and leads to mistakes. EduBridge generates every document from the records already in the system: transfer certificates, bonafide certificates, fee certificates and disciplinary documents for students, and relieving letters, pay certificates and responsibility certificates for staff. Each one uses your school or college’s branded format with logo and signatures, is generated as a PDF in seconds, and is recorded with its issue history.',
    audience: 'Front office, accounts, HR, principals and administrators of schools, colleges and school groups.',
    coverageHeading: 'Every certificate your office issues, generated from your records.',
    highlights: [
      'Transfer certificates (TC) filled from the student record',
      'Bonafide certificates in seconds',
      'Fee certificates from the student’s fee ledger',
      'Disciplinary action notices and case documents',
      'Relieving letters for employees',
      'Pay certificates from payroll records',
      'Staff appointment and responsibility certificates',
      'Student ID cards from templates',
      'Your branded format: logo, letterhead, signatures',
      'Individual and bulk PDF generation',
      'Issue history, cancellation and status for every document',
      'Secure delivery to students and staff with acknowledgement',
    ],
    roleCardsKicker: 'Documents',
    roleCardsHeading: 'Student and staff documents, all from one place.',
    roleCards: [
      ['Student documents', 'Issued by the front office and accounts.', [
        'Transfer certificate (TC)',
        'Bonafide certificate',
        'Fee certificate',
        'Disciplinary action notice and case PDF',
        'Student ID card',
      ]],
      ['Employee documents', 'Issued by HR.', [
        'Relieving letter',
        'Pay certificate',
        'Appointment and responsibility certificates',
        'Payslips (from payroll)',
        'Official letters issued to staff',
      ]],
      ['Control and delivery', 'Every document accounted for.', [
        'Branded formats with logo and signatures',
        'Issue history for every document',
        'Cancellation with status kept',
        'Secure download with acknowledgement',
        'Documents stored in the document vault',
      ]],
    ],
    examKicker: 'How it works',
    examHeading: 'From record to signed, branded PDF in seconds.',
    examLabel: 'FEATURE',
    examSections: [
      { title: 'Filled from your records', text: 'Student details, class, dates and fee figures come straight from the ERP, so there is no retyping and no mismatch with your records.', bullets: ['Student records', 'Fee ledger', 'Payroll records', 'No manual typing'] },
      { title: 'Your branded format', text: 'Every certificate uses your school or college’s format with logo, letterhead and signatures, so documents look the same whoever issues them.', bullets: ['Logo and letterhead', 'Signatures', 'Consistent formats', 'Schools and colleges'] },
      { title: 'One or many at once', text: 'Generate a single certificate at the counter, or bulk PDFs for a whole class, such as ID cards at the start of the session.', bullets: ['Individual PDFs', 'Bulk PDFs', 'Print-ready', 'ID card templates'] },
      { title: 'Issue history and cancellation', text: 'Every document issued is recorded. A wrong certificate can be cancelled, and its status is kept for audits.', bullets: ['Issue records', 'Cancellation control', 'Status history', 'Audit trail'] },
      { title: 'Secure delivery', text: 'Issue official documents directly to a student or staff member, who downloads them securely and acknowledges receipt. Documents can be revoked if needed.', bullets: ['Recipient-based issue', 'Secure download', 'Acknowledgement', 'Revocation'] },
      { title: 'Stored and verified', text: 'Keep student and employee documents in the document vault, with verification status and access history.', bullets: ['Document vault', 'Verification', 'Access history', 'Student and staff files'] },
    ],
    examRelatedHeading: 'Related features',
    examRelated: [
      ['/modules/fee-certificate', 'Fee certificates'],
      ['/modules/official-documents', 'Official document issuance'],
      ['/modules/disciplinary-actions', 'Disciplinary actions'],
      ['/modules/document-vault', 'Document vault'],
      ['/school-hr-payroll-software', 'HR & payroll'],
      ['/school-fee-management-software', 'Fee management'],
    ],
    keywords: ['transfer certificate software', 'TC generation software for schools', 'school certificate generation software', 'bonafide certificate generator', 'fee certificate for school', 'relieving letter generator', 'pay certificate format', 'college certificate management system'],
    faqs: [
      { q: 'Which certificates can EduBridge generate?', a: 'For students: transfer certificates, bonafide certificates, fee certificates, disciplinary notices and ID cards. For staff: relieving letters, pay certificates, appointment and responsibility certificates, and payslips.' },
      { q: 'Can certificates use our school or college format?', a: 'Yes. Every certificate uses your branded format with logo, letterhead and signatures.' },
      { q: 'How is a transfer certificate generated?', a: 'Select the student and the TC is filled from their record, then generated as a branded PDF and recorded in the issue history.' },
      { q: 'Are fee certificates linked to fee records?', a: 'Yes. Fee certificates take their figures directly from the student’s fee ledger, so they always match what was paid.' },
      { q: 'Can we generate relieving letters and pay certificates?', a: 'Yes. HR generates relieving letters and pay certificates from employee and payroll records in your format.' },
      { q: 'Can we generate certificates in bulk?', a: 'Yes. Generate one document at the counter or bulk PDFs for a class, such as ID cards.' },
      { q: 'What if a certificate is issued by mistake?', a: 'It can be cancelled by authorised staff. The cancellation and the document’s status stay in the history.' },
      { q: 'Is it included in the price?', a: 'Yes. Certificates and documents are part of all modules in the ₹10,000 per month plan for up to 1,000 students.' },
    ],
    videos: [],
  },
  'teacher-performance-appraisal-software': {
    contextLinks: [
      { href: '/school-timetable-software', label: 'School timetable software', text: 'Classes taken as per the timetable and substitutions covered feed the performance score.' },
      { href: '/college-timetable-software', label: 'College timetable software', text: 'Weekly faculty workload from lecture, lab and tutorial periods.' },
      { href: '/school-substitution-management-software', label: 'Substitution management', text: 'Fair, recorded teacher covers.' },
    ],
    path: '/teacher-performance-appraisal-software',
    eyebrow: 'Teacher Performance & Appraisal',
    title: 'Teacher Performance Appraisal Software for Schools & Colleges | EduBridge',
    h1: 'Teacher Performance Appraisal Software: Automatic Scores from Everyday Work',
    description:
      'Every teacher gets an automatic performance score from attendance, lesson plans, timetable, substitutions, exam duties, paper checking and activities. Fair appraisals. Book a demo.',
    intro:
      'Appraisals are hard when they rely on memory and impressions. EduBridge builds each employee’s performance record automatically, day after day, from the work they actually do in the system: attendance, lesson plans, classes taken as per the timetable, substitutions, co-curricular activities, examination duties and the quality of paper checking. Principals set the weightage for each factor, see monthly scores with the evidence behind them, and use AI insights and PDF reports to make appraisal decisions that are fair and easy to explain.',
    audience: 'Principals, directors, management and HODs of schools, colleges and school groups who decide teacher and staff appraisals.',
    coverageHeading: 'A performance score built from real work, not impressions.',
    highlights: [
      'Automatic performance scores for every teacher and employee',
      'Built from day-to-day records, not one-off observations',
      'Attendance and punctuality',
      'Lesson plans and syllabus progress',
      'Classes taken as per the timetable',
      'Substitutions taken for absent colleagues',
      'Co-curricular activities and duties',
      'Examination and invigilation duties',
      'Paper-checking quality',
      'Weightage for each factor set by the institution',
      'Monthly scores, team overview and evidence behind every score',
      'AI insights and PDF reports for appraisal meetings',
    ],
    roleCardsKicker: 'What goes into the score',
    roleCardsHeading: 'Every part of a teacher’s work counts, automatically.',
    roleCardsIntro: 'Each factor comes from records staff already keep in EduBridge. You decide how much each one weighs.',
    roleCards: [
      ['Teaching', 'The core of the job.', [
        'Classes taken as per the timetable',
        'Lesson plans prepared and reviewed',
        'Syllabus progress against plan',
        'Diary and assignment activity',
        'Class results in exams',
      ]],
      ['Reliability and duties', 'Showing up and stepping up.', [
        'Attendance and punctuality',
        'Substitutions taken',
        'Examination and invigilation duties',
        'Paper-checking quality',
        'Responsibilities and appointments',
      ]],
      ['Beyond the classroom', 'The full contribution.', [
        'Co-curricular activities',
        'House, assembly and event duties',
        'Achievements recorded during the year',
        'Principal’s and HOD’s observations',
        'Manual scores and special-day overrides where needed',
      ]],
    ],
    examKicker: 'How it works',
    examHeading: 'From daily records to a fair appraisal.',
    examSections: [
      { title: 'Set the factors and weightage', text: 'Choose which factors count and how much each one weighs, for example more weight for teaching and attendance, less for co-curricular work. Different institutions can set different weightage.', bullets: ['Configurable factors', 'Weightage per factor', 'Fits your appraisal policy', 'Change for next year'] },
      { title: 'Scores build up automatically', text: 'As staff mark attendance, submit lesson plans, take classes and substitutions, do exam duties and check papers, the system records it. Nobody has to fill in a separate appraisal form.', bullets: ['Day-by-day records', 'No extra paperwork', 'Monthly scores', 'Evidence coverage'] },
      { title: 'Add observations and exceptions', text: 'Principals and HODs add their own observations and manual scores, and override special days such as approved duty leave, so scores stay fair.', bullets: ['Principal and HOD observations', 'Manual scores', 'Special-day overrides', 'Achievements'] },
      { title: 'Review with evidence', text: 'Open any score to see the records behind it: timetable, attendance, diaries, lesson plans and syllabus activity, duties and achievements.', bullets: ['Evidence behind scores', 'Team overview', 'Trends over months', 'Department views for HODs'] },
      { title: 'AI insights', text: 'AI summarises each teacher’s strengths and areas to improve from their records, to prepare coaching conversations. The principal makes the decisions.', bullets: ['Strengths', 'Areas to improve', 'Coaching points', 'Principal decides'] },
      { title: 'Appraisal reports', text: 'Download PDF performance reports for appraisal meetings, increments and promotions, with the year’s scores and evidence in one document.', bullets: ['PDF reports', 'Year-long record', 'Appraisal meetings', 'Increment decisions'] },
    ],
    examRelatedHeading: 'Related features',
    examRelated: [
      ['/teacher-360-view', 'Teacher 360° view'],
      ['/roles/principal', 'AI Principal Command Center'],
      ['/school-hr-payroll-software', 'HR & payroll'],
      ['/school-substitution-management-software', 'Substitution management'],
      ['/exam-result-analysis-software', 'Teacher-wise result analysis'],
      ['/school-answer-script-management-software', 'Answer-script checking'],
      ['/ai-lesson-plan-generator-school', 'Lesson plans'],
    ],
    keywords: ['teacher performance appraisal software', 'teacher appraisal system for schools', 'staff performance management system school', 'teacher evaluation software', 'teacher KPI software', 'college faculty appraisal software', 'employee performance score school'],
    faqs: [
      { q: 'How does EduBridge calculate a teacher’s performance score?', a: 'From records staff already keep in the system: attendance, lesson plans, classes taken as per the timetable, substitutions, co-curricular activities, exam duties and paper-checking quality. Each factor has a weightage set by the institution.' },
      { q: 'Do teachers have to fill in appraisal forms?', a: 'No. Scores build up automatically from day-to-day work. Principals and HODs can add their own observations.' },
      { q: 'Can we decide how much each factor counts?', a: 'Yes. The weightage for each factor is configurable, so the score follows your appraisal policy.' },
      { q: 'Is it fair to teachers?', a: 'Scores are based on a whole year of records rather than one observation, every score shows the evidence behind it, and special days such as approved duty leave can be overridden.' },
      { q: 'Can it be used for increments and promotions?', a: 'Yes. Monthly scores, evidence and PDF reports give management a clear, documented basis for appraisal, increment and promotion decisions.' },
      { q: 'Does it work for non-teaching staff and colleges?', a: 'Yes. Schools and colleges use it for teaching staff and faculty, and the same records support other employees’ reviews.' },
      { q: 'What does AI do in teacher appraisal?', a: 'AI summarises strengths and areas to improve from each teacher’s records, to help prepare coaching and appraisal conversations. The principal makes the decisions.' },
      { q: 'Is it included in the price?', a: 'Yes. Teacher performance is part of all modules in the ₹10,000 per month plan for up to 1,000 students.' },
    ],
    videos: [],
  },
  // Used only for cross-links; the page itself is pages/secure-school-chat-app.jsx.
  'secure-school-chat-app': {
    path: '/secure-school-chat-app',
    eyebrow: 'Secure School Chat',
    title: 'Secure School Chat App for Students & Teachers | EduBridge',
    h1: 'Secure Real-Time Chat for Students, Teachers and Parents',
    description:
      'Teacher–student chat inside the school app: no personal numbers, only assigned teachers, real time with seen ticks, plus a 24×7 AI assistant (coming soon).',
    intro:
      'When teachers use personal WhatsApp to talk to students and parents, phone numbers are shared, conversations are lost when staff leave, and the school has no oversight. EduBridge Secure Chat keeps every conversation inside the school or college app, in real time. Each person can message only the contacts their role allows, share files, and see when messages are read, and the conversation history stays with the institution.',
    audience: 'Schools and colleges that want safe, official communication between teachers, students, parents and staff instead of personal messaging apps.',
    coverageHeading: 'Real-time messaging that stays safe and official.',
    highlights: [
      'Real-time chat inside the school or college app',
      'Students and parents message only authorised contacts',
      'No personal phone numbers shared',
      'One-to-one message threads',
      'Photos, documents and other attachments',
      'Unread counts and read receipts',
      'Conversation history stays with the institution',
      'Works on mobile apps and the web',
      'Teachers, students, parents, staff and management',
      'Internal messaging between staff with reply threads and archiving',
      'Circulars and push notifications for announcements',
      'Part of the same ERP, so contacts follow classes and roles',
    ],
    roleCardsKicker: 'Why secure chat',
    roleCardsHeading: 'Better than personal WhatsApp groups.',
    roleCards: [
      ['Safe', 'Protects students and staff.', [
        'Contacts limited by role and class',
        'No personal phone numbers exchanged',
        'Only institution users can join',
        'Conversation history kept by the institution',
      ]],
      ['Real-time', 'As quick as any messaging app.', [
        'Instant messages',
        'Attachments such as homework photos and PDFs',
        'Unread counts',
        'Read receipts',
      ]],
      ['Organised', 'Official, not scattered.', [
        'Threads per conversation',
        'Contacts update when classes change',
        'Staff messaging with archive controls',
        'Announcements through circulars, not chat',
      ]],
    ],
    examRelatedHeading: 'Related communication features',
    examRelated: [
      ['/school-communication-software', 'School communication'],
      ['/modules/circulars-notifications', 'Circulars & push notifications'],
      ['/modules/internal-messaging', 'Internal staff messaging'],
      ['/modules/whatsapp-integration', 'WhatsApp Business'],
      ['/parent-app-for-schools', 'Parent app'],
    ],
    keywords: ['secure chat app for schools', 'school chat app for students and teachers', 'teacher parent communication app', 'school messaging app', 'college chat app', 'WhatsApp alternative for schools'],
    faqs: [
      { q: 'Why use secure school chat instead of WhatsApp?', a: 'Conversations stay inside the institution’s app, nobody shares personal phone numbers, contacts are limited by role and class, and the history stays with the school or college even when staff change.' },
      { q: 'Is the chat real-time?', a: 'Yes. Messages arrive instantly, with unread counts and read receipts.' },
      { q: 'Who can students chat with?', a: 'Only the contacts their role allows, such as their own teachers. Contacts follow class and role assignments in the ERP.' },
      { q: 'Can we send files and photos?', a: 'Yes. Messages can include attachments such as photos of homework and documents.' },
      { q: 'Does it work on mobile?', a: 'Yes. Chat is available in the mobile apps and on the web.' },
      { q: 'Can staff message each other?', a: 'Yes. Staff use secure chat and internal messaging, with reply threads, read status and archiving.' },
      { q: 'Is it included in the price?', a: 'Yes. Secure chat is part of all modules in the ₹10,000 per month plan for up to 1,000 students.' },
    ],
    videos: [],
  },
  'school-task-management-software': {
    path: '/school-task-management-software',
    eyebrow: 'Department & Task Management',
    title: 'Task & Department Management Software for Schools & Colleges | EduBridge',
    h1: 'Task and Department Management for Schools and Colleges',
    description:
      'Every department gets its own workspace for tasks, duties, events and achievements, and every person gets one inbox of pending actions. HOD and principal oversight. Book a demo.',
    intro:
      'Work in schools and colleges is spread across departments: academic departments, exams, accounts, transport, sports, admissions and administration. EduBridge gives every department its own workspace where the HOD assigns tasks and duties, plans events and records achievements, and every staff member sees their pending tasks and approvals in one My Actions inbox. The principal sees progress across all departments, and the year’s work becomes an annual report automatically.',
    audience: 'Principals, HODs, coordinators and department teams in schools, colleges and universities.',
    coverageHeading: 'Every department organised, every task tracked.',
    highlights: [
      'A workspace for every academic and operational department',
      'HOD dashboard for each department',
      'Tasks assigned to department members',
      'Duties and responsibilities assigned and tracked',
      'Department events planned and recorded',
      'Achievements recorded through the year',
      'Annual department report built from the year’s records',
      'One My Actions inbox with pending tasks and approvals for every person',
      'Approve, return or complete actions on mobile',
      'Members and subject assignments per department',
      'Principal overview across all departments',
      'Works for schools, colleges and universities',
    ],
    roleCardsKicker: 'Who does what',
    roleCardsHeading: 'Clear ownership at every level.',
    roleCards: [
      ['Principal', 'Sees every department.', [
        'Progress across all departments',
        'Pending approvals in one inbox',
        'Department achievements and events',
        'Annual reports for every department',
      ]],
      ['HODs and in-charges', 'Run their own department.', [
        'Assign tasks and duties to members',
        'Plan department events',
        'Monitor academics in the department',
        'Record achievements for the annual report',
      ]],
      ['Staff', 'Know exactly what to do.', [
        'Pending tasks in My Actions',
        'Approve, return or complete from mobile',
        'See their duties and responsibilities',
        'Jump straight to the related record',
      ]],
    ],
    examRelatedHeading: 'Related features',
    examRelated: [
      ['/roles/hod', 'HOD workspace'],
      ['/roles/principal', 'AI Principal Command Center'],
      ['/modules/action-inbox', 'My Actions inbox'],
      ['/teacher-performance-appraisal-software', 'Teacher performance & appraisal'],
      ['/school-college-inventory-management-software', 'Department inventory'],
    ],
    keywords: ['task management software for schools', 'school task management system', 'department management software for colleges', 'HOD management software', 'school staff task tracking', 'college department management system'],
    faqs: [
      { q: 'What is task management software for schools?', a: 'Software where tasks and duties are assigned to staff and departments, tracked until done, and visible to HODs and the principal, instead of being passed on by word of mouth or WhatsApp.' },
      { q: 'Can each department manage its own tasks?', a: 'Yes. Every academic and operational department has its own workspace where the HOD or in-charge assigns tasks and duties to members.' },
      { q: 'How do staff see their tasks?', a: 'Every person has a My Actions inbox with their pending tasks and approvals, on the web and in the mobile app.' },
      { q: 'Can the principal see progress across departments?', a: 'Yes. The principal sees pending approvals and department activity, events and achievements across the whole institution.' },
      { q: 'Does it create department annual reports?', a: 'Yes. Events, duties and achievements recorded through the year feed each department’s annual report.' },
      { q: 'Is it only for academic departments?', a: 'No. Accounts, exams, transport, sports, admissions and administration can each run as a department.' },
      { q: 'Is it included in the price?', a: 'Yes. Department and task management is part of all modules in the ₹10,000 per month plan for up to 1,000 students.' },
    ],
    videos: [],
  },
  'lms': {
    contextLinks: [
      { href: '/school-timetable-software', label: 'School timetable software', text: 'Lesson plans link to timetable periods, and substitutes see the regular teacher’s plan.' },
      { href: '/college-timetable-software', label: 'College timetable software', text: 'Lecture, lab and tutorial periods with faculty workload for colleges.' },
      { href: '/ai-lesson-plan-generator-school', label: 'AI lesson plan generator', text: 'Create lesson plans from the syllabus breakup.' },
    ],
    path: '/lms',
    eyebrow: 'AI-Powered LMS',
    title: 'AI-Powered LMS for Schools & Colleges in India | EduBridge',
    h1: 'AI-Powered LMS for Schools and Colleges',
    description:
      'AI-powered LMS for schools and colleges: syllabus planning, AI lesson plans, assignments, online classes, AI tests and answer evaluation, with mobile apps. Book a demo.',
    intro:
      'EduBridge LMS covers the whole teaching cycle in one place. AI breaks the syllabus into a teaching plan and drafts lesson plans, worksheets and question papers for teachers to review. Teachers give assignments and diary notes, run Zoom classes and online tests, and use AI to help evaluate even handwritten answer sheets. Students and parents follow everything in the app, and principals see syllabus completion and results. Because the LMS is part of the ERP, classes, subjects, timetables and marks are already connected.',
    audience: 'Schools, colleges and school groups that want teaching, homework, online classes and assessments connected with their ERP, and teachers who want AI to save preparation time.',
    coverageHeading: 'Plan, teach, assess and track learning in one system.',
    highlights: [
      'AI syllabus breakup into topics, periods and teaching windows',
      'AI lesson plan drafts linked to the syllabus, reviewed by teachers',
      'AI worksheets and question papers from class, subject and topic',
      'Assignments and homework with file submissions and teacher review',
      'Digital diary with attachments and parent acknowledgement',
      'Online classes with Zoom and automatic attendance matching',
      'Online and offline tests, with AI-generated questions',
      'AI-assisted evaluation of scanned handwritten answer sheets',
      'Question-wise marks and feedback, approved by the teacher',
      'Teacher app and student/parent app for every learning task',
      'Syllabus completion and lesson plan reviews for HODs and principals',
      'Built for schools and colleges, connected with ERP, exams and report cards',
    ],
    examKicker: 'What the LMS does',
    examHeading: 'Every part of teaching and learning, with AI where it saves time.',
    examIntro: 'AI prepares drafts and suggestions. Teachers review, edit and decide before anything reaches students.',
    examLabel: 'FEATURE',
    examSections: [
      { title: 'AI syllabus planning and tracking', text: 'AI breaks each subject’s syllabus into topics, subtopics and teaching periods. Teachers are assigned their part, mark progress, and HODs approve or return it, so delays show up early.', bullets: ['AI syllabus breakup', 'Teacher-wise ownership', 'Topic-level progress', 'Approval and PDF reports'] },
      { title: 'AI lesson plans', text: 'Teachers create lesson plans from the syllabus, or let AI draft them with objectives, activities, resources and assessment ideas. Plans stay editable and can be reviewed and evaluated by HODs.', bullets: ['Syllabus-linked plans', 'AI drafts and improvements', 'Teacher editing', 'HOD and coordinator review'] },
      { title: 'Assignments and homework', text: 'Give assignments to a whole class or individual students with attachments. Students submit their work from the app or web, and teachers review it and track who has not submitted.', bullets: ['Class and individual assignments', 'File attachments', 'Student submissions', 'Teacher review and status'] },
      { title: 'Digital diary', text: 'Replace the paper diary. Teachers post class or student-specific notes with attachments, parents acknowledge them, and coordinators can see what was sent and read.', bullets: ['Class and student notes', 'Attachments', 'Parent acknowledgement', 'Coordinator monitoring'] },
      { title: 'Online classes with Zoom', text: 'Teachers connect their Zoom account, schedule classes and students join from the app. Attendance is matched to participants automatically and can be corrected by the teacher.', bullets: ['Teacher-linked Zoom', 'Join links in the app', 'Automatic attendance matching', 'Hybrid teaching'] },
      { title: 'AI worksheets and question papers', text: 'Create practice worksheets and question papers from class, subject, topic, marks and instructions. Teachers check difficulty and wording, then download school-branded PDFs.', bullets: ['AI worksheets', 'AI question papers', 'Marks and instructions', 'Branded PDFs'] },
      { title: 'Online tests and AI evaluation', text: 'Run tests online or on paper. For paper tests, teachers scan the handwritten answer sheets; AI suggests question-wise marks and feedback, and the teacher approves or changes them before results are published.', bullets: ['Online and offline tests', 'Scanned answer sheets', 'AI marks and feedback', 'Teacher override and approval'] },
      { title: 'Apps for teachers, students and parents', text: 'Teachers handle attendance, diary, assignments, lesson plans and syllabus from the teacher app. Students and parents see the timetable, assignments, diary, results and report cards in their app.', bullets: ['Teacher app', 'Student and parent app', 'Notifications', 'Web access too'] },
      { title: 'For colleges', text: 'Faculty share course resources and study material, publish assignments, run Zoom classes and take lecture-wise attendance. Students follow their progress on a learning dashboard.', bullets: ['Course resources', 'Assignments and feedback', 'Lecture-wise attendance', 'Student learning dashboard'] },
      { title: 'For principals and HODs', text: 'See which classes are behind on the syllabus, review lesson plans, and connect teaching with exam results and teacher performance.', bullets: ['Syllabus completion', 'Lesson plan evaluations', 'Results and analysis', 'Teacher performance'] },
    ],
    examRelatedHeading: 'Explore the AI tools inside the LMS',
    examRelated: [
      ['/ai-lesson-plan-generator-school', 'AI lesson plan generator'],
      ['/ai-worksheet-generator-school', 'AI worksheet generator'],
      ['/ai-question-paper-generator-school', 'AI question paper generator'],
      ['/ai-syllabus-breakup-school', 'AI syllabus breakup'],
      ['/ai-teacher-assistant-school', 'AI teacher assistant'],
      ['/ai-assessment-evaluation-school', 'AI answer evaluation'],
      ['/college-lecture-attendance-software', 'College lecture attendance'],
      ['/cbse-school-erp-lms', 'CBSE school ERP + LMS'],
      ['/ai-school-management-software', 'AI-powered school management software'],
    ],
    keywords: ['AI powered LMS', 'LMS for schools', 'LMS for colleges', 'learning management system for schools in India', 'school LMS software', 'college LMS software', 'AI LMS India', 'LMS with ERP'],
    faqs: [
      { q: 'What is an AI-powered LMS?', a: 'A learning management system where AI helps with the work around teaching: breaking the syllabus into a plan, drafting lesson plans, worksheets and question papers, and suggesting marks and feedback on answer sheets. Teachers review and decide.' },
      { q: 'Does EduBridge LMS work for both schools and colleges?', a: 'Yes. Schools use it for syllabus planning, lesson plans, homework, diary, online classes and tests. Colleges use it for course resources, assignments, Zoom classes, lecture-wise attendance and student progress.' },
      { q: 'What is the difference between an LMS and a school ERP?', a: 'An ERP runs administration such as admissions, fees, attendance and exams. An LMS runs teaching and learning: syllabus, lessons, homework, online classes and tests. In EduBridge both are one system, so classes, subjects, timetables and marks are shared.' },
      { q: 'Do teachers stay in control of AI content?', a: 'Yes. AI only prepares drafts and suggestions. Teachers edit lesson plans, worksheets and questions, and approve or change AI-suggested marks before anything reaches students.' },
      { q: 'Can AI check handwritten answer sheets?', a: 'Yes. Teachers scan handwritten answer sheets, AI suggests question-wise marks and feedback, and the teacher approves or changes them before results are published.' },
      { q: 'Can we run online classes?', a: 'Yes. Teachers connect their own Zoom account, schedule classes and students join from the app. Attendance is matched automatically.' },
      { q: 'Is there a mobile app for the LMS?', a: 'Yes. Teachers use the teacher app, and students and parents use the student/parent app for assignments, diary, timetable, results and report cards.' },
      { q: 'Is the LMS included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules, including the LMS, and branded apps. Larger schools and groups get a custom quote.' },
    ],
    videos: ['jX8am6fMDHk'],
  },
  'exam-result-analysis-software': {
    path: '/exam-result-analysis-software',
    eyebrow: 'Exam Result Analysis',
    title: 'Exam Result Analysis Software: Class, Student & Teacher-wise | EduBridge',
    h1: 'Exam Result Analysis: Class-wise, Student-wise, Subject-wise and Teacher-wise',
    description:
      'Analyse exam results class-wise, student-wise, subject-wise and teacher-wise. Compare exams, find toppers and students who need support. Book a demo.',
    intro:
      'Marks entered in EduBridge turn into analysis straight away, with no spreadsheets to build. Principals see how every class and subject performed, teachers see how their own classes did, and coordinators find the students who need support before the next exam. Compare one exam with another, such as PT-1 with Half-Yearly, and use AI summaries to understand the results faster.',
    audience: 'Principals, directors, exam controllers, HODs, coordinators and teachers in schools, colleges and universities.',
    coverageHeading: 'Every way you need to look at exam results.',
    highlights: [
      'Class-wise and section-wise result summaries',
      'Subject-wise performance across classes and sections',
      'Student-wise results with progress from one exam to the next',
      'Teacher-wise results for the classes and subjects each teacher teaches',
      'Exam-to-exam comparison, such as PT-1 with Half-Yearly',
      'Toppers and students who need support',
      'Performance bands that make large result sets easy to read',
      'Tracking of which teachers have finished marks entry',
      'AI summaries of results for management, reviewed by staff',
      'CBSE Class 10 and 12 board result analysis with the free CBSE Result Analyzer',
      'Built for schools, colleges and universities',
      'Uses the same marks as report cards, so nothing is entered twice',
    ],
    examKicker: 'Ways to analyse results',
    examHeading: 'Class, student, subject and teacher analysis from the same marks.',
    examIntro: 'Every view is built from the marks your teachers already enter. Each person sees the analysis their role allows.',
    examLabel: 'VIEW',
    examSections: [
      { title: 'Class-wise and section-wise analysis', text: 'See how each class and section performed in an exam, compare sections of the same class, and find the subjects that pulled results up or down.', bullets: ['Class and section summaries', 'Section-to-section comparison', 'Subject results within each class', 'Performance bands'] },
      { title: 'Student-wise analysis', text: 'Follow every student across exams and subjects. Spot strong subjects, weak subjects and falling marks early, so teachers can act before the next exam.', bullets: ['Exam-to-exam progress', 'Subject strengths and gaps', 'Toppers', 'Students needing support'] },
      { title: 'Subject-wise analysis', text: 'Compare how a subject performed across classes, sections and exams, to see where teaching or revision needs attention.', bullets: ['Subject results across classes', 'Subject trends across exams', 'Weaker subjects highlighted', 'Department view for HODs'] },
      { title: 'Teacher-wise analysis', text: 'See the results of the classes and subjects each teacher teaches, and check whether every teacher has finished entering marks. Teaching results also feed the Teacher Performance dashboard.', bullets: ['Results by teacher', 'Marks-entry completion', 'Teaching result snapshots', 'Teacher Performance dashboard'] },
      { title: 'AI summaries for leadership', text: 'AI summarises the results and points out the classes, subjects and students that need attention. Principals and coordinators review the findings and decide what to do next.', bullets: ['AI result summaries', 'Attention areas flagged', 'Staff review every insight', 'Role-based access'] },
      { title: 'CBSE board result analysis', text: 'Upload the official CBSE Class 10 or 12 result TXT file and get instant summaries, toppers, stream detection and subject-wise performance with the free CBSE Result Analyzer.', bullets: ['Official TXT file upload', 'Toppers and summaries', 'Stream detection', 'Free to use'] },
    ],
    examRelated: [
      ['/school-exam-marks-entry-software', 'Marks entry'],
      ['/school-report-card-software', 'Report card software'],
      ['/teacher-performance-appraisal-software', 'Teacher performance & appraisal'],
      ['/cbse-analyzer', 'Free CBSE Result Analyzer'],
      ['/school-examination-management-software', 'School exam management'],
      ['/college-examination-management-software', 'College & university exams'],
    ],
    keywords: ['exam result analysis software', 'student performance analysis software', 'class wise result analysis', 'subject wise result analysis', 'teacher wise result analysis', 'school result analysis software', 'college result analysis software'],
    faqs: [
      { q: 'What is exam result analysis software?', a: 'It turns exam marks into summaries and comparisons by class, section, subject, student and teacher, so schools and colleges can see what went well and which students need help.' },
      { q: 'Can we see class-wise and section-wise results?', a: 'Yes. Every class and section gets a result summary, and you can compare sections of the same class subject by subject.' },
      { q: 'Can we compare one exam with another?', a: 'Yes. You can compare exams such as PT-1 and Half-Yearly for each student, class and subject to see who improved and who slipped.' },
      { q: 'Is there teacher-wise result analysis?', a: 'Yes. You can see the results of the classes and subjects each teacher teaches, and whether each teacher has completed marks entry. These results also feed the Teacher Performance dashboard.' },
      { q: 'Do we need to enter marks separately for analysis?', a: 'No. The analysis uses the same marks teachers enter for report cards, so it is ready as soon as marks are entered.' },
      { q: 'Does it work for colleges and universities?', a: 'Yes. Colleges and universities get the same class, subject, student and faculty-wise analysis, and HODs can review their own department.' },
      { q: 'How does AI help with result analysis?', a: 'AI summarises results and highlights classes, subjects and students that need attention. Staff review every insight and make the decisions.' },
      { q: 'Can we analyse CBSE board results?', a: 'Yes. The free CBSE Result Analyzer reads the official Class 10 or 12 result TXT file and gives summaries, toppers, stream detection and subject-wise performance.' },
    ],
    videos: ['Mrq-GG5RZnQ', 'ObbbYkWbT5U'],
  },
  'exam-seating-plan-software': {
    path: '/exam-seating-plan-software',
    eyebrow: 'Exam Seating Plan Software',
    title: 'Exam Seating Plan Software & Generator for Schools & Colleges | EduBridge',
    h1: 'Exam Seating Plan Generator for Schools, Colleges and Universities',
    description:
      'Create exam seating plans in minutes: room-wise allocation, mixed-class seating, invigilator duties, printable seating charts and seats on mobile. Book a demo.',
    intro:
      'Building a seating plan by hand takes days and still leads to mistakes. EduBridge builds it from your exam schedule, students and rooms: it fills each room up to its capacity, avoids seating students of the same class together, assigns invigilators and gives you printable seating charts. You can change any seat before publishing, and students can see their seat on mobile.',
    audience: 'Exam controllers, exam cells, principals and coordinators in schools, colleges and universities.',
    coverageHeading: 'Seating plans that are fast, fair and ready to print.',
    highlights: [
      'Seating plans generated from the exam schedule, students and rooms',
      'Room capacity respected for every room and session',
      'Rules to avoid students of the same class sitting together',
      'AI-assisted seating analysis to catch problems before exam day',
      'Change any seat manually before publishing',
      'Printable seating charts and seating-plan PDFs',
      'Seat assignments shown to students on mobile',
      'Invigilators allocated to rooms and sessions',
      'Invigilator tools for exam attendance and student verification',
      'Audit history of every change to the plan',
      'Works for school, college and university exams with many rooms',
      'Connected with answer-script collection after the exam',
    ],
    examKicker: 'How it works',
    examHeading: 'From exam schedule to printed seating chart.',
    examIntro: 'The seating plan uses the students, rooms and schedule already in EduBridge, so there is nothing to copy from spreadsheets.',
    examSections: [
      { title: 'Set up rooms and capacity', text: 'Add your exam rooms and how many students each can seat. The same rooms are reused for every exam.', bullets: ['Exam rooms', 'Room capacity', 'Reusable for every exam', 'Schools, colleges and universities'] },
      { title: 'Generate the seating plan', text: 'Choose the exam and session. EduBridge places students room by room, keeps within capacity and mixes classes so students of the same class do not sit together.', bullets: ['Room-wise allocation', 'Mixed-class seating', 'Uses the exam schedule', 'AI-assisted analysis'] },
      { title: 'Review and adjust', text: 'Check the plan room by room and move any student by hand, for example for medical needs. Every change is recorded.', bullets: ['Manual seat changes', 'Room-by-room review', 'Change history', 'Checked before publishing'] },
      { title: 'Assign invigilators', text: 'Allocate invigilators to rooms and sessions, avoiding clashes. Invigilators see and acknowledge their duty.', bullets: ['Room-wise duties', 'Clash-aware allocation', 'Duty acknowledgement', 'Duty charts'] },
      { title: 'Publish and print', text: 'Print seating charts and seating-plan PDFs for notice boards and rooms, and publish seats so students can see them on mobile.', bullets: ['Printable seating charts', 'Seating-plan PDFs', 'Seats on mobile', 'Ready in minutes'] },
      { title: 'On exam day and after', text: 'Invigilators mark exam attendance and verify students in their room. After the exam, answer scripts are collected room by room and tracked to the evaluators.', bullets: ['Exam attendance', 'Student verification', 'Room-wise script collection', 'Connected to evaluation'] },
    ],
    examRelated: [
      ['/exam-invigilation-management-software', 'Invigilator allocation'],
      ['/school-exam-scheduling-software', 'Exam date sheets'],
      ['/school-answer-script-management-software', 'Answer-script tracking'],
      ['/school-examination-management-software', 'School exam management'],
      ['/college-examination-management-software', 'College & university exams'],
    ],
    keywords: ['exam seating plan software', 'exam seating arrangement software', 'seating plan generator for exams', 'school exam seating plan', 'college exam seating arrangement', 'university exam seating plan software', 'invigilator allocation software'],
    faqs: [
      { q: 'What is exam seating plan software?', a: 'It creates exam seating arrangements automatically from your students, rooms and exam schedule, and prints seating charts, instead of preparing them by hand in spreadsheets.' },
      { q: 'How long does it take to make a seating plan?', a: 'Minutes. EduBridge generates the plan from data already in the system, and you only review and adjust it.' },
      { q: 'Can students of the same class be kept apart?', a: 'Yes. Seating rules avoid placing students of the same class next to each other, which reduces copying.' },
      { q: 'Can we change seats after the plan is generated?', a: 'Yes. You can move any student by hand before publishing, and every change is kept in the audit history.' },
      { q: 'Can students see their seat on mobile?', a: 'Yes. Once published, students can see their room and seat on mobile.' },
      { q: 'Does it assign invigilators too?', a: 'Yes. Invigilators are allocated to rooms and sessions without clashes, acknowledge their duty, and mark exam attendance in their room.' },
      { q: 'Is it suitable for colleges and universities with many rooms?', a: 'Yes. It handles many rooms, sessions and classes at once, which is where manual seating plans take the longest.' },
      { q: 'Can we print seating charts?', a: 'Yes. You can print room-wise seating charts and download seating-plan PDFs.' },
    ],
    videos: ['JGlX1PpvmOI', 'ObbbYkWbT5U'],
  },
  'college-examination-management-software': {
    contextLinks: [
      { href: '/college-timetable-software', label: 'College timetable software', text: 'Program and semester timetables with faculty workload, using the same papers and faculty.' },
      { href: '/college-lecture-attendance-software', label: 'College lecture attendance', text: 'Lecture-wise attendance alongside semester results.' },
      { href: '/college-erp', label: 'EduBridge College ERP', text: 'The complete college ERP with LMS, placements and fees.' },
    ],
    path: '/college-examination-management-software',
    eyebrow: 'College & University Examination Management',
    title: 'Examination Management System for Colleges & Universities | EduBridge',
    h1: 'Examination Management System for Colleges and Universities',
    description:
      'College and university exam system with semesters, credits and automatic SGPA/CGPA, plus seating, invigilation, answer-script evaluation and results. Book a demo.',
    intro:
      'College and university exams involve many departments, classes, rooms, faculty and evaluators. EduBridge connects the whole cycle in one system: date sheets, seating plans across rooms, faculty invigilation duties, answer-script tracking from the exam hall to the evaluator, marks entry with locking, results and analysis. Semester exams follow your credit system, and SGPA and CGPA are calculated automatically for every student. The exam controller sees every stage, and each HOD sees their own department.',
    audience: 'Controllers of examinations, exam cells, registrars, principals, HODs and faculty in colleges, universities and groups of institutions.',
    coverageHeading: 'The complete exam cycle for colleges and universities.',
    highlights: [
      'Semester-wise exams with a credit-based system',
      'SGPA and CGPA calculated automatically from credits and grade points',
      'Theory, practical and internal assessment as separate components',
      'Date sheets for every class and subject, published to students',
      'Seating plans across many rooms with mixed-class seating',
      'Faculty invigilation duties with acknowledgement and exam attendance',
      'Answer scripts tracked from the hall to evaluators, with returns and rechecks',
      'Marks entry by faculty with access control, Excel import and locking',
      'Semester marksheets with credits, SGPA and CGPA as PDFs',
      'Class, subject, student and faculty-wise result analysis',
      'Department and HOD views of exams and results',
      'Online tests and computer-based tests (CBT) with AI question generation',
      'Roll numbers, promotion decisions and exam expenses in the same system',
    ],
    examKicker: 'Complete examination cycle',
    examHeading: 'Plan, conduct, evaluate and publish college exams in one system.',
    examSections: [
      { title: 'Semesters, credits and exam setup', text: 'Set up semesters, the credit for each subject, grade points and assessment components such as theory, practical and internal assessment, to match your university’s scheme.', bullets: ['Semesters', 'Credit system', 'Grade points', 'Theory, practical and internal'] },
      { title: 'Date sheets and schedules', text: 'Create exam schedules for every class and subject, make bulk changes and publish the date sheet to students.', bullets: ['Class and subject schedules', 'Bulk date changes', 'Import and export', 'Published to students'] },
      { title: 'Seating plans and invigilation', text: 'Generate seating plans across all exam rooms, then allocate faculty invigilators without clashes. Invigilators acknowledge duties and mark exam attendance.', bullets: ['Multi-room seating plans', 'Mixed-class seating', 'Faculty duty allocation', 'Exam attendance'] },
      { title: 'Answer-script evaluation', text: 'Track answer scripts from room-wise collection through bundles and handover to evaluators, checking progress, returns and rechecks.', bullets: ['Room-wise collection', 'Evaluator handover', 'Checking progress', 'Returns and rechecks'] },
      { title: 'Marks entry and locking', text: 'Faculty enter marks for their own subjects and components only. Import from Excel, review, and lock marks once approved, with a full audit history.', bullets: ['Faculty-wise access', 'Excel import and export', 'Review and locking', 'Audit history'] },
      { title: 'Results, SGPA/CGPA and marksheets', text: 'Semester results calculate SGPA from credits and grade points, and CGPA across semesters, automatically. Generate marksheets in your format for one student or a whole class, and publish them to students.', bullets: ['Automatic SGPA and CGPA', 'Semester marksheets', 'Bulk PDFs', 'Published to students'] },
      { title: 'Result analysis', text: 'See results class-wise, subject-wise, student-wise and faculty-wise, compare exams and find students who need support. HODs review their own department.', bullets: ['Class and subject analysis', 'Student progress', 'Faculty-wise results', 'Department views'] },
      { title: 'Online exams and AI', text: 'Run online tests and computer-based tests, create questions with AI assistance, and keep faculty in control of every question and evaluation.', bullets: ['Online tests and CBT', 'AI question generation', 'Faculty review', 'Automatic results for objective questions'] },
    ],
    examRelated: [
      ['/exam-seating-plan-software', 'Exam seating plans'],
      ['/exam-invigilation-management-software', 'Invigilator allocation'],
      ['/school-answer-script-management-software', 'Answer-script tracking'],
      ['/exam-result-analysis-software', 'Result analysis'],
      ['/school-report-card-software', 'Result cards and marksheets'],
      ['/college-erp', 'College management software'],
    ],
    keywords: ['college examination management system', 'university examination management system', 'semester exam management system', 'SGPA CGPA calculation software', 'credit based examination system', 'exam management software for colleges', 'college exam software', 'university exam management software', 'answer script evaluation software', 'exam cell software'],
    faqs: [
      { q: 'Is EduBridge exam software suitable for colleges and universities?', a: 'Yes. It handles many departments, classes, rooms, faculty and evaluators, with a complete view for the exam controller and department views for HODs.' },
      { q: 'Does it support semesters and the credit system?', a: 'Yes. Exams are organised by semester, each subject carries its credits, and grade points and assessment components such as theory, practical and internal assessment are set up to match your university’s scheme.' },
      { q: 'Does it calculate SGPA and CGPA?', a: 'Yes. SGPA is calculated for each semester from credits and grade points, and CGPA across all semesters, automatically for every student, and both appear on the marksheet.' },
      { q: 'Can we track answer scripts sent to evaluators?', a: 'Yes. Answer scripts are tracked from room-wise collection through bundles and handover to evaluators, with checking progress, returns and rechecks.' },
      { q: 'How are faculty invigilation duties handled?', a: 'Faculty are allocated to rooms and sessions without clashes. They acknowledge duties and mark exam attendance in their room.' },
      { q: 'Can faculty only enter marks for their own subjects?', a: 'Yes. Marks access is controlled by subject and component, marks can be locked after approval, and every change is recorded.' },
      { q: 'Can we print semester marksheets?', a: 'Yes. Marksheets with credits, grades, SGPA and CGPA are generated in your format as PDFs, for one student or a whole class at once.' },
      { q: 'Does it support online and computer-based exams?', a: 'Yes. You can run online tests and CBT, create questions with AI assistance and get automatic results for objective questions.' },
      { q: 'Can HODs see their department’s exam results?', a: 'Yes. HODs get department views, and results can be analysed class-wise, subject-wise, student-wise and faculty-wise.' },
    ],
    videos: ['ObbbYkWbT5U', 'Mrq-GG5RZnQ'],
  },
  /* INVENTORY_SEO_START:school-college-inventory-management-software */
  // Used only for cross-links; the page itself is pages/school-college-inventory-management-software.jsx.
  "school-college-inventory-management-software": {
  "eyebrow": "Department-wise Inventory · Central Control",
  "title": "School & College Inventory Management Software | EduBridge",
  "h1": "Role-Based Inventory Management Software for Schools, Colleges and Universities",
  "description": "Department-wise, class-wise and central store inventory with one super admin. Purchases with bills, issues, returns, transfers, scrap and low-stock reports.",
  "intro": "In most schools and colleges, the central store, every lab and every department keep their own registers, and nobody sees the full picture. EduBridge gives each department its own inventory to maintain: the science lab, computer lab, sports department, library or college department receives, issues and returns its own stock. One super admin sees and controls inventory across the whole institution, from one dashboard.",
  "audience": "Principals, administrators, store and inventory heads, HODs, lab in-charges and sports in-charges in schools, colleges and universities.",
  "highlights": [
    "Each department maintains its own inventory with its own in-charge",
    "One super admin sees and controls stock across every department",
    "Role-based permissions: super admin, department in-charge, staff and view-only",
    "Central store, labs, departments, offices and hostels as separate locations",
    "Categories, items and item codes set up once for the whole institution",
    "Opening stock and goods received, with vendor and bill references",
    "Departments request stock from the central store",
    "Items issued to staff or departments, with returnable items and due dates",
    "Return requests and confirmations for returnable equipment",
    "Transfers between locations and recorded stock adjustments",
    "Item-wise and location-wise stock and low-stock reports",
    "Full transaction history with cancellation safeguards"
  ],
  "keywords": [
    "school inventory management software",
    "college inventory management software",
    "department wise inventory management system",
    "role based inventory management system",
    "university inventory management software",
    "school stock management system",
    "school store management software",
    "lab inventory management software"
  ],
  "roleCardsKicker": "Who does what",
  "roleCardsHeading": "Every department runs its own stock. One super admin sees it all.",
  "roleCardsIntro": "Permissions decide what each person can see and change, so departments work independently without losing central control.",
  "roleCards": [
    [
      "Super admin",
      "Controls inventory across the whole institution.",
      [
        "Sees the stock of every department, lab and store in one view",
        "Sets up categories, items, item codes and locations",
        "Assigns an in-charge to each department and sets their permissions",
        "Fulfils department requests and moves stock between locations",
        "Records approved stock adjustments",
        "Institution-wide stock, movement and low-stock reports"
      ]
    ],
    [
      "Department in-charge",
      "HOD, lab in-charge, sports in-charge or store keeper.",
      [
        "Sees and maintains only their own department’s stock",
        "Requests items from the central store",
        "Receives stock and records opening balances",
        "Issues items to staff in the department",
        "Tracks returnable items and confirms returns",
        "Low-stock report for their own location"
      ]
    ],
    [
      "Staff and view-only users",
      "Teachers, lab assistants and others who use the items.",
      [
        "Items issued against their name, with due dates for returnable equipment",
        "Return requests for items they no longer need",
        "View-only access to stock where the admin allows it",
        "No changes to stock records without permission"
      ]
    ]
  ],
  "inventorySections": [
    {
      "title": "Central Store, Departments and Laboratories",
      "text": "Track supplies at the location where they are held. Maintain item categories, item codes, store locations and department context for an organized stock picture.",
      "bullets": [
        "Central and department stores",
        "Laboratory and office locations",
        "Inventory categories and item codes",
        "Location-aware availability"
      ]
    },
    {
      "title": "Receiving, Issuing and Transfers",
      "text": "Maintain stock from opening balance through new receipts, staff/department issues and transfers. Recorded movements support review of how stock changes over time.",
      "bullets": [
        "Opening stock and goods receipt",
        "Staff and department issues",
        "Transfers between locations",
        "Adjustments and transaction records"
      ]
    },
    {
      "title": "Returnable Equipment and Accountability",
      "text": "Record who received returnable items, track applicable due dates and handle return requests and confirmations within inventory workflows.",
      "bullets": [
        "Issue-to-person or department records",
        "Returnable stock management",
        "Return requests and confirmations",
        "Issue and return history"
      ]
    },
    {
      "title": "Stock Visibility and Low-Stock Reports",
      "text": "View current quantities, filter reports by location, category or item and identify low-stock items against configured minimum thresholds.",
      "bullets": [
        "Available stock calculation",
        "Minimum stock thresholds",
        "Low-stock filtering",
        "Inventory movement history"
      ]
    },
    {
      "title": "Controlled Inventory Operations",
      "text": "Inventory permissions help administrators and designated in-charges maintain accountability while other authorized users receive view-only visibility as configured.",
      "bullets": [
        "Role-aware inventory access",
        "Controlled stock changes",
        "Recorded cancellation safeguards",
        "Centralized admin visibility"
      ]
    },
    {
      "title": "Designed for Education Campuses",
      "text": "Coordinate inventory usage across school offices, sports departments, laboratories and college academic departments using the same institution platform.",
      "bullets": [
        "School stores and consumables",
        "Science and computer laboratories",
        "Sports and activity equipment",
        "College department supplies"
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can each department manage its own inventory?",
      "a": "Yes. Every department, lab or store is its own inventory location with its own in-charge, who receives, issues and returns stock for that department only."
    },
    {
      "q": "Who can see the inventory of all departments?",
      "a": "The super admin sees and controls stock across every department, lab and store, and can run institution-wide reports. Other users see only what their role allows."
    },
    {
      "q": "Can departments request stock from the central store?",
      "a": "Yes. Department in-charges request items from the central store, and stock moves to the department with a recorded transaction."
    },
    {
      "q": "Can we track who has returnable equipment?",
      "a": "Yes. Items are issued against a staff member or department with due dates where needed, and returns are requested and confirmed in the system."
    },
    {
      "q": "Does it show low-stock items?",
      "a": "Yes. Reports show items below the minimum level you set, by item, category or location. Automatic low-stock messages are not part of the standard system."
    },
    {
      "q": "Can inventory be transferred between departments?",
      "a": "Yes. Stock can be moved between locations, and every transfer is recorded in the transaction history."
    },
    {
      "q": "Is it suitable for colleges and universities with many departments?",
      "a": "Yes. Each academic department, lab, hostel or office can run its own inventory, while the super admin keeps one view across the institution."
    },
    {
      "q": "Does it include asset depreciation, barcodes or purchase orders?",
      "a": "No. Asset depreciation, barcode scanning and purchase-order approvals are not standard features. The system focuses on stock, issues, returns, transfers and reports."
    }
  ],
  "videos": [],
  "path": "/school-college-inventory-management-software"
},
  /* INVENTORY_SEO_END:school-college-inventory-management-software */

  /* INVENTORY_SEO_START:school-laboratory-inventory-management-software */
  "school-laboratory-inventory-management-software": {
  "eyebrow": "Laboratory Inventory",
  "title": "Lab Inventory Management Software for Schools & Colleges | EduBridge",
  "h1": "Lab Inventory Management for School and College Laboratories",
  "description": "Each science, computer and college lab keeps its own stock of apparatus, chemicals and equipment, with issues, returns and low-stock reports. Book a demo.",
  "intro": "Every lab is different. A chemistry lab uses up chemicals and glassware, a physics lab lends out apparatus, and a computer lab tracks equipment. In EduBridge each lab is its own inventory location with its own lab in-charge, who records stock received, issues items to teachers and lab staff, tracks returns and checks what is running low. The super admin still sees every lab’s stock in one place.",
  "audience": "School laboratory in-charges, campus stores, academic departments and administrators looking for an organized issue-and-return inventory process.",
  "highlights": [
    "Each lab is a separate inventory location with its own in-charge",
    "Chemistry, physics, biology, computer and college department labs",
    "Consumables such as chemicals and glassware tracked as they are used",
    "Returnable apparatus and equipment issued to staff with due dates",
    "Return requests and confirmations for lab equipment",
    "Requests to the central store when lab stock runs low",
    "Transfers between labs and recorded adjustments for breakage",
    "Item-wise and lab-wise stock and low-stock reports",
    "Super admin view of every lab across the institution",
    "Full movement and cancellation history for audits"
  ],
  "keywords": [
    "lab inventory management software",
    "school laboratory inventory management software",
    "college lab inventory software",
    "science lab stock register software",
    "computer lab equipment tracking",
    "laboratory stock management system"
  ],
  "topLink": {"href": "/school-college-inventory-management-software", "label": "See department-wise inventory for the whole institution"},
  "inventorySections": [
    {
      "title": "Lab and Department Stock",
      "text": "Keep location-wise item records across labs, offices, and academic departments so teams can find the current stock context.",
      "bullets": [
        "Location-based stock",
        "Item categories",
        "Opening balances",
        "Stock receiving"
      ]
    },
    {
      "title": "Issue, Return and Transfer Workflow",
      "text": "Track when equipment and supplies are issued and returned, and manage transfers where stock must move between locations.",
      "bullets": [
        "Staff issues",
        "Return tracking",
        "Stock transfers",
        "Movement history"
      ]
    },
    {
      "title": "Minimum Stock and Reporting",
      "text": "Use category, item and location report filters to review stock balances and find items below configured minimum levels.",
      "bullets": [
        "Current balances",
        "Low-stock filters",
        "Item reports",
        "Department visibility"
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can each lab maintain its own inventory?",
      "a": "Yes. Every lab is its own inventory location with its own lab in-charge, who receives, issues and returns that lab’s stock."
    },
    {
      "q": "How are consumables like chemicals tracked?",
      "a": "Consumables are issued from the lab’s stock as they are used, so the balance always shows what is left and low-stock reports show what needs reordering."
    },
    {
      "q": "Can we track apparatus lent to teachers?",
      "a": "Yes. Returnable apparatus is issued against the staff member with a due date where needed, and returns are confirmed in the system."
    },
    {
      "q": "How do we record breakage?",
      "a": "Broken or damaged items are recorded as stock adjustments, which are kept in the transaction history."
    },
    {
      "q": "Can the principal or admin see all labs?",
      "a": "Yes. The super admin sees the stock of every lab, department and store in one place."
    }
  ],
  "videos": [],
  "path": "/school-laboratory-inventory-management-software"
},
  /* INVENTORY_SEO_END:school-laboratory-inventory-management-software */

};

export const seoLandingSlugs = Object.keys(seoLandingPages);
