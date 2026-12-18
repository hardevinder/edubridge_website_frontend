import { crmCapabilities, newCrmFaqs } from './admissionsExperience';

export const crmBrochure = "/brochures/edubridge-admissions-crm-brochure.pdf";
export const crmFeatures = [
  ...crmCapabilities.filter(([, title]) => [
    'AI website admissions chatbot', 'An easily updated knowledge base',
    'Scan field enquiries on mobile', 'Calling & call recordings',
  ].includes(title)).map(([, title, , text, points]) => [title, [text, ...points]]),
  [
    "Lead & enquiry management",
    [
      "Record student contact, programme, source and admission details in one place.",
      "Assign counsellors, search and filter enquiries, and update priority and status.",
      "Log communication channels, remarks and next follow-up dates; review status history, pending actions and overdue follow-ups.",
      "Send individual emails from lead profiles when SMTP is configured."
    ]
  ],
  [
    "QR-based registration",
    [
      "Generate and download registration QR codes and manage active registration links.",
      "Let prospective students submit a public web form that automatically creates a CRM lead.",
      "Allocate QR leads to eligible counsellors based on active workload and track registrations centrally."
    ]
  ],
  [
    "Counsellor workspace",
    [
      "Review assigned enquiries, today’s follow-ups and pending opportunities in a daily queue.",
      "Prioritize enquiries and record conversations, remarks, status and follow-up dates.",
      "Review programme-wise activity and admission progress, with assigned targets and achievement where configured."
    ]
  ],
  [
    "Field operations & institutional outreach",
    [
      "Review field team performance, regional admissions, visits and recent enquiries, with lead conversion records and dynamic representative appraisal scores.",
      "Plan school and coaching visits, follow-ups and enquiry targets in a daily activity planner.",
      "Maintain school, college and coaching contacts with relationship status; log interactions, schedule next visits and reschedule activities."
    ]
  ],
  [
    "Marketing budgets & intelligence",
    [
      "Allocate source-wise budgets by academic session; record and edit expenses and compare actual spend with allocation.",
      "Review remaining funds, utilization and budget warnings.",
      "Compare cost per enquiry, cost per admission, projected annual fee revenue and revenue-to-spend ratio."
    ]
  ],
  [
    "Marketing source performance",
    [
      "Compare recorded digital campaigns, field visits, school seminars, newspaper advertising and student referrals by spend, enquiries, admissions and conversion.",
      "Identify the best eligible source by cost per admission, with at least five admissions and recorded spend.",
      "Record campaign source attribution alongside marketing expenses. Direct Meta and Google advertising integrations and ChatGPT-related referral attribution are planned, subject to platform support and tested deployment."
    ]
  ],
  [
    "AI Admission Advisor",
    [
      "Ask questions about admission targets, conversions and lead sources.",
      "Explore counsellor performance, workload distribution, budget utilization and cost efficiency.",
      "Review smart insights, suggested actions, management summaries and improvement plans when AI integration is configured. Recommendations do not guarantee outcomes."
    ]
  ],
  [
    "Role-based access & mobility",
    [
      "Director / management: review admissions, targets and team performance.",
      "Field manager: coordinate visits, regional activity and outreach. Counsellor: manage assigned enquiries and follow-ups.",
      "Field representatives: capture leads on mobile and review personal performance. Receptionists: record walk-ins and coordinate visits. Administrators: manage users, roles, institutions and branches.",
      "Directors, counsellors, receptionists and administrators use the web CRM on desktop or mobile browsers. Field executives and field managers also have EduBridge FieldPro, a native Android app."
    ]
  ],
  [
    "Admission command center",
    [
      "Review active and hot leads, confirmed admissions and conversion rates.",
      "Configure programme admission targets and annual fees, then track achievement and projected revenue.",
      "Review counsellor, programme and lead-source performance.",
      "Preview daily admission briefings, configure recipients and schedule or test delivery. Live email and briefing delivery require configured integrations.",
      "Prepare email templates, audience filters, drafts and previews. Bulk email campaign sending is currently simulation-only."
    ]
  ]
];
export const crmFAQs = [
  ...newCrmFaqs,
  [
    "What is an admission CRM?",
    "An admission CRM is software that tracks every admission enquiry from first contact to confirmed admission. It records where each lead came from, assigns it to a counsellor, keeps the full follow-up history and shows management how many enquiries turn into admissions."
  ],
  [
    "Is EduBridge Admission CRM for schools or colleges?",
    "Both. Schools use it to manage parent enquiries, walk-ins, campus visits and entrance tests. Colleges and universities use it for programme-wise leads, counsellor teams, field outreach and marketing budgets. Each institution configures the stages, sources and roles it needs."
  ],
  [
    "What is the difference between an admission CRM and admission management software?",
    "An admission CRM focuses on enquiries, follow-ups and marketing performance before a student joins. Admission management software covers the full process, including entrance tests and enrolment. In EduBridge both are connected: a confirmed lead becomes a student record in the ERP without re-entering data."
  ],
  [
    "Does the admission CRM connect with the school or college ERP?",
    "Yes. Convert to Admission creates the student record in EduBridge ERP, so class or programme, fees, attendance and the parent or student app follow from the same data."
  ],
  [
    "Where can I watch the EduBridge Admissions CRM demo?",
    "Watch the product demo on this page or on YouTube. Timestamped chapters cover the Director Command Centre, AI Admission Advisor, daily briefings, counsellor assignment, admission targets, field operations, marketing analytics, cloud telephony and QR registration."
  ],
  [
    "What does EduBridge Admissions CRM include?",
    "It connects lead and enquiry management, QR registration, counsellor follow-ups, field outreach, marketing budgets, source performance, AI-assisted insights and admission reporting for schools, colleges and universities."
  ],
  [
    "How does QR registration create admission leads?",
    "Students submit their details through a public registration form. The enquiry enters the CRM, where eligible counsellors can be allocated based on active workload."
  ],
  [
    "Can management compare marketing source performance?",
    "Yes. Recorded source attribution, expenses and admissions support conversion and cost comparisons. The best eligible source calculation requires at least five admissions and recorded spend. Direct advertising integrations are planned; recorded source attribution does not imply automatic ad-platform synchronisation."
  ],
  [
    "Do AI and email features need configuration?",
    "AI summaries and improvement plans require configured AI integration. Live individual email and admission briefing delivery require configured integrations. Bulk email campaign sending is currently simulated."
  ],
  [
    "Can the admissions team use the CRM on mobile?",
    "Yes. Field executives and field managers use EduBridge FieldPro, a native Android app with enquiries, follow-ups, visit check-in, SmartScan, voice entry and offline sync. Management, counsellor, marketing and reception work stays in the web CRM, which also runs in mobile browsers."
  ]
];
