// Content for /whatsapp-admission-marketing.
//
// Feature status was checked on 2026-12-18 against EduBridge's WhatsApp code
// (~/CRM-Edubridge whatsapp-campaign module: Meta Cloud API, template sync,
// campaigns with recipient preparation, template sends, delivery/read webhooks,
// inbound replies, manual replies, message log) and the Admissions CRM
// (~/EduBridge-Admissions-CRM: enquiries, follow-ups typed CALL/WHATSAPP/…,
// next follow-up dates, campus visits). Keep the `status` values in step with the code:
//   live   = works once the institution's WhatsApp Business API account is connected
//   setup  = configured for each institution during onboarding (templates, brochures, rules)
//   dev    = in development, not available yet
export const WA_PATH = '/whatsapp-admission-marketing';

export const statusLabels = {
  live: { label: 'Available with WhatsApp Business API', short: 'Available', tone: 'emerald' },
  setup: { label: 'Configured during onboarding', short: 'Setup required', tone: 'amber' },
  dev: { label: 'In development', short: 'In development', tone: 'slate' },
};

// The Short was PRIVATE on YouTube when checked on 2026-12-18 (watch page:
// "This is a private video"), so its title, upload date and duration could not be
// verified. VideoObject JSON-LD and the sitemap video entry stay off until `verified`
// is true and the fields below are copied from the public video.
export const waVideo = {
  id: 'bOqA1Cyc8BY',
  playerTitle: 'EduBridge Admissions CRM: WhatsApp admission marketing and automation (product video)',
  verified: false,
  title: '',
  description: '',
  uploadDate: '',
  duration: '',
};

export const keywords = [
  'WhatsApp marketing for educational institutions',
  'WhatsApp marketing for colleges',
  'WhatsApp marketing for schools',
  'WhatsApp admission automation',
  'WhatsApp Business API for education',
  'WhatsApp marketing for universities',
  'admission CRM WhatsApp integration',
  'automated student enquiry management',
  'WhatsApp brochure delivery',
  'college admission marketing software',
  'WhatsApp automation for nursing colleges',
  'student admission follow-up software',
  'education marketing automation India',
];

// Programmes offered in the client-side simulation (fictional sample institution).
export const programmes = [
  { id: 'bsc-nursing', name: 'B.Sc. Nursing', file: 'BSc-Nursing-Brochure-2027.pdf', pages: 12, size: '2.4 MB', counsellor: 'Ms. Kaur', highlight: 'clinical training, hospital tie-ups and eligibility' },
  { id: 'bba', name: 'BBA', file: 'BBA-Programme-Brochure-2027.pdf', pages: 10, size: '1.9 MB', counsellor: 'Mr. Sharma', highlight: 'specialisations, internships and placements' },
  { id: 'bca', name: 'BCA', file: 'BCA-Programme-Brochure-2027.pdf', pages: 10, size: '2.1 MB', counsellor: 'Ms. Verma', highlight: 'labs, coding curriculum and career paths' },
  { id: 'mba', name: 'MBA', file: 'MBA-Programme-Brochure-2027.pdf', pages: 14, size: '2.8 MB', counsellor: 'Dr. Mehta', highlight: 'specialisations, live projects and placements' },
  { id: 'btech', name: 'B.Tech', file: 'BTech-Programme-Brochure-2027.pdf', pages: 16, size: '3.2 MB', counsellor: 'Mr. Gill', highlight: 'branches, labs and entrance requirements' },
];

export const features = [
  { key: 'api', icon: 'PlugZap', title: 'WhatsApp Business API integration', status: 'live', text: 'Connect your institution’s own WhatsApp Business account through Meta’s Cloud API. Approved message templates sync into the CRM, and delivery and read updates come back automatically.', points: ['Approved template sync from Meta', 'Delivery, read and failure status per message', 'Replies from students captured against the enquiry'] },
  { key: 'ack', icon: 'BellRing', title: 'Instant admission enquiry acknowledgement', status: 'setup', text: 'Thank every new enquirer on WhatsApp moments after they enquire, using an approved template, so families know their request reached the right team.', points: ['Triggered from new CRM enquiries', 'Uses your approved acknowledgement template', 'Only for contacts who gave WhatsApp consent'] },
  { key: 'welcome', icon: 'Sparkles', title: 'Personalized welcome messages', status: 'setup', text: 'Templates fill in the student’s name, chosen programme and counsellor, so the first message reads like a personal note rather than a broadcast.', points: ['Name, programme and counsellor variables', 'Separate templates per programme or campus', 'Preview before a template goes live'] },
  { key: 'brochure', icon: 'FileText', title: 'Programme-specific brochure delivery', status: 'setup', text: 'Map each programme to its brochure. When a student enquires about B.Sc. Nursing, they get the Nursing brochure, not a generic prospectus.', points: ['One brochure mapped per programme', 'Sent with an approved media template', 'Brochure files hosted on a secure public link'] },
  { key: 'campaigns', icon: 'Megaphone', title: 'Targeted WhatsApp marketing campaigns', status: 'live', text: 'Build a campaign, choose an approved template, prepare the recipient list, review it and send. Every recipient’s delivery result is recorded.', points: ['Recipient preview before sending', 'Per-recipient sent, delivered, read and failed status', 'Campaign history kept for review'] },
  { key: 'segments', icon: 'Filter', title: 'Programme and admission stage segmentation', status: 'live', text: 'Filter recipients by programme, enquiry status, priority, city or state, and send each group a message that is relevant to where they are in the admission journey.', points: ['Filters on CRM enquiry fields', 'Contacts without a mobile number excluded', 'Separate campaigns per stage'] },
  { key: 'counselling', icon: 'Users', title: 'Counselling invitations', status: 'live', text: 'Invite interested students to a counselling session with an approved invitation template, then log the outcome as a follow-up in the CRM.', points: ['Invitation templates with date and venue', 'Replies arrive in the enquiry’s history', 'Counsellor logs the outcome'] },
  { key: 'reminders', icon: 'CalendarClock', title: 'Application reminders', status: 'live', text: 'Remind students with incomplete applications about documents, deadlines and fees by sending an approved reminder template to that segment.', points: ['Segment by application status', 'Approved utility or marketing template', 'Delivery result for every student'] },
  { key: 'visits', icon: 'MapPin', title: 'Campus visit invitations', status: 'live', text: 'Invite shortlisted students and parents to an open day or campus tour. Campus visits are recorded in the Admissions CRM as part of the enquiry.', points: ['Open-day and campus-tour templates', 'Visit recorded against the enquiry', 'Follow-up date set for the counsellor'] },
  { key: 'scheduled', icon: 'Timer', title: 'Scheduled admission follow-ups', status: 'dev', text: 'Counsellors already set next follow-up dates in the CRM today. Fully automatic, time-based WhatsApp follow-up sequences are in development.', points: ['Next follow-up dates: available now', 'Campaign schedule date can be recorded', 'Automatic timed sending: in development'] },
  { key: 'history', icon: 'History', title: 'Communication history and CRM integration', status: 'live', text: 'Outgoing messages, delivery updates and student replies are logged with the enquiry, next to calls, notes and campus visits, so any counsellor can pick up the conversation.', points: ['Inbound and outbound messages logged', 'WhatsApp follow-ups recorded with outcome', 'One timeline per enquiry'] },
];

export const workflow = [
  { icon: 'UserPlus', title: 'Student enquiry', text: 'From your website form, QR registration, chatbot export or counsellor entry.' },
  { icon: 'Database', title: 'EduBridge Admissions CRM', text: 'The enquiry is saved, de-duplicated and assigned to a counsellor.' },
  { icon: 'GraduationCap', title: 'Programme identification', text: 'The programme of interest decides which template and brochure apply.' },
  { icon: 'MessageCircle', title: 'Personalized WhatsApp message', text: 'An approved template is filled with the student’s name and programme.' },
  { icon: 'FileText', title: 'Relevant brochure delivery', text: 'The brochure for that programme follows as a PDF.' },
  { icon: 'Headset', title: 'Counsellor follow-up', text: 'Replies and delivery status appear in the enquiry so the counsellor calls at the right time.' },
  { icon: 'Trophy', title: 'Admission opportunity', text: 'Interested students move to counselling, campus visit and application.' },
];

export const institutions = [
  { icon: 'School', title: 'Schools', text: 'Answer parent enquiries for nursery to Class XI quickly, share the admission brochure and fee structure, and invite families to school tours and orientation days.' },
  { icon: 'Building2', title: 'Colleges', text: 'Send each applicant the brochure for the course they asked about, remind them about documents and deadlines, and keep counsellors focused on interested students.' },
  { icon: 'Landmark', title: 'Universities', text: 'Segment thousands of enquiries by faculty, programme and stage, and run separate campaigns for UG, PG and doctoral admissions from one CRM.' },
  { icon: 'HeartPulse', title: 'Nursing colleges', text: 'Share eligibility, clinical training and hostel details for B.Sc. Nursing, GNM and ANM, and remind applicants about entrance and counselling dates.' },
  { icon: 'Cpu', title: 'Engineering colleges', text: 'Send branch-wise brochures for B.Tech and diploma courses, entrance and counselling reminders, and lab-tour invitations.' },
  { icon: 'Briefcase', title: 'Management institutions', text: 'Follow up BBA and MBA applicants with specialisation details, interview invitations and application reminders.' },
  { icon: 'BookOpen', title: 'Coaching institutes', text: 'Acknowledge batch enquiries instantly, share course and batch-timing details, and invite students to demo classes.' },
  { icon: 'Award', title: 'Professional education', text: 'Programme-specific communication for pharmacy, law, hotel management, education and allied health courses, with every reply kept in the CRM.' },
];

export const requirements = [
  ['A WhatsApp Business API account', 'Through Meta’s WhatsApp Cloud API, registered to your institution with a verified business and a dedicated phone number.'],
  ['Approved message templates', 'Messages that start a conversation must use templates approved by Meta, for example an enquiry acknowledgement, a brochure message and reminders.'],
  ['Opt-in consent', 'Only message students and parents who agreed to receive WhatsApp messages from your institution, and honour opt-out requests.'],
  ['Messaging charges', 'Meta charges for template messages by category and country. These charges are separate from EduBridge and billed under your WhatsApp Business account.'],
];

export const faqs = [
  { q: 'What is WhatsApp admission marketing?', a: 'WhatsApp admission marketing means using WhatsApp to communicate with prospective students and parents during admissions: acknowledging enquiries, sharing programme brochures, inviting students to counselling and campus visits, and reminding applicants about deadlines. With EduBridge Admissions CRM these messages are linked to each enquiry, so your team sees who received what and who replied.' },
  { q: 'How does WhatsApp Business API integration work?', a: 'Your institution connects its own WhatsApp Business account through Meta’s WhatsApp Cloud API. EduBridge then syncs your approved message templates, sends template messages to selected enquiries, and receives delivery, read and reply updates from Meta through a secure webhook. Messages go out from your institution’s WhatsApp number, not from an EduBridge number.' },
  { q: 'Can colleges send automated welcome messages?', a: 'Yes. During onboarding we configure an approved welcome or acknowledgement template that can include the student’s name and programme, and set it to go out to new enquiries who gave WhatsApp consent. The template must be approved by Meta before it can be used.' },
  { q: 'Can course brochures be delivered automatically?', a: 'Yes, this is configured per institution. Each programme is mapped to its brochure, and an approved template with a document attachment sends the matching brochure. The brochure files need to be hosted on a secure link that WhatsApp can fetch.' },
  { q: 'Can institutions create programme-specific campaigns?', a: 'Yes. You can filter enquiries by programme and other CRM fields such as status, priority, city or state, preview the recipient list and send an approved template to that segment. Each recipient’s sent, delivered, read or failed status is recorded.' },
  { q: 'Can admission reminders be scheduled?', a: 'Counsellors can already set next follow-up dates in the CRM, and reminder campaigns can be prepared and sent to the right segment today. Fully automatic, time-based WhatsApp follow-up sequences are in development, and we will confirm availability for your deployment during the demo.' },
  { q: 'Does it integrate with EduBridge Admissions CRM?', a: 'Yes. WhatsApp messages, delivery updates and replies are recorded against the enquiry alongside calls, notes, campus visits and follow-ups, so counsellors work from one history. Read more about EduBridge Admissions CRM on its product page.' },
  { q: 'What is required to activate WhatsApp automation?', a: 'You need a WhatsApp Business API account through Meta with a verified business and a dedicated phone number, approved message templates, opt-in consent from the students and parents you message, and your programme brochures. Meta’s messaging charges apply separately. Our team helps with the setup during onboarding.' },
  { q: 'How are student consent and privacy handled?', a: 'Institutions should message only students and parents who have opted in to WhatsApp communication, and should honour opt-out requests. Business-initiated messages use Meta-approved templates. Message logs are stored in your CRM with access limited to authorised staff. Your institution remains responsible for collecting consent and following WhatsApp’s Business and Commerce policies and applicable Indian data protection law.' },
  { q: 'How can an institution request a demonstration?', a: 'Fill in the demo form on this page with your institution’s details and requirements, or contact us on +91 94178 73297. Our team will arrange a personalised demonstration of WhatsApp admission marketing in EduBridge Admissions CRM.' },
];

export const related = [
  ['/admission-crm', 'Admissions CRM for colleges and universities'],
  ['/ai-chatbot', 'AI website chatbot for admissions'],
  ['/fieldpro', 'FieldPro apps for admission field teams'],
  ['/school-admission-management-software', 'School admission management software'],
  ['/school-communication-software', 'School communication software'],
  ['/college-erp', 'College management software'],
];
