// Content for /ai-chatbot. Every capability below was checked against the
// EduBridge Chatbot code (~/EduBridge-Chatbot: backend, widget, dashboard,
// Android agent app) on 2026-12-17. Keep claims in step with that code.

export const CHATBOT_PATH = '/ai-chatbot';

// Verified from YouTube (oEmbed + watch page) on 2026-12-17.
export const chatbotVideo = {
  id: 'ql-z9fRsFmc',
  title: 'AI Website Chatbot for Schools & Colleges | 24/7 Admission Assistant | EduBridge ERP',
  description:
    'EduBridge AI Website Chatbot is a 24/7 digital admission assistant for schools, colleges and universities. It sits on your existing institution website, answers parents’ and students’ questions instantly, and helps turn website visitors into admission enquiries, even when your office is closed.',
  uploadDate: '2026-12-15T05:51:03-08:00',
  duration: 'PT3M13S',
  thumbnail: 'https://i.ytimg.com/vi/ql-z9fRsFmc/maxresdefault.jpg',
  chapters: [
    [0, 'Introduction'],
    [22, 'Admission enquiry challenges'],
    [37, 'AI website chatbot on your website'],
    [53, 'Intelligent AI conversations'],
    [66, 'Live human support and conversation dashboard'],
    [80, 'Branding and AI knowledge base settings'],
    [95, 'EduBridge Agent mobile app'],
    [110, 'Chatbot customisation'],
    [120, 'Easy website integration'],
    [142, 'Benefits for educational institutions'],
    [162, 'Book a free demo'],
  ],
};

export const heroPoints = [
  'Integrates with your existing website: one line of code',
  'AI answers from your institution’s own approved information',
  '24/7 enquiry assistance, even after office hours',
  'Human agents take over live, on the web or the Android app',
  'Every conversation, lead and visit request in one dashboard',
];

// Feature groups (section 5). `status: 'soon'` marks work that is not live yet.
export const featureGroups = [
  {
    key: 'assistant',
    icon: 'Bot',
    title: 'AI-powered website assistant',
    text: 'Answers visitors’ questions instantly, using only the information your institution has approved.',
    points: [
      'Automated answers to common visitor questions',
      'Institution-specific knowledge base, never guesses fees or policies',
      'Admission, course, facility and campus-visit information',
      'Replies in English, Hindi or Punjabi (Gurmukhi or Roman)',
      'Suggested questions based on the page a visitor is reading',
    ],
  },
  {
    key: 'leads',
    icon: 'UserPlus',
    title: 'Admission lead generation',
    text: 'When a visitor shows interest, the assistant offers your enquiry form at the right moment.',
    points: [
      'Capture admission enquiries in the chat',
      'Visitor details collected only with recorded consent',
      'Lead status: new, contacted, qualified, converted, lost, spam',
      'Lead analytics and CSV export',
      'Automatic sync to EduBridge Admissions CRM (in development)',
    ],
  },
  {
    key: 'visits',
    icon: 'CalendarDays',
    title: 'Campus visits & appointments',
    text: 'Visitors can book a campus visit or counselling slot without leaving the chat.',
    points: [
      'Business hours, blocked dates and slot settings',
      'Email confirmation and reminders',
      'Visitors can view their appointments in the chat',
      'Your team approves, reschedules or cancels in the dashboard',
    ],
  },
  {
    key: 'agents',
    icon: 'Headset',
    title: 'Human agent support',
    text: 'One tap on “Talk to Human Support” puts the visitor in your team’s queue.',
    points: [
      'Live conversation management in real time',
      'AI-to-human handover, and back to AI when done',
      'Accept, reply and close conversations',
      'Owner, admin and agent roles for your team',
      'Agent names and avatars shown to visitors, if you choose',
    ],
  },
  {
    key: 'app',
    icon: 'Smartphone',
    title: 'EduBridge Agent mobile app',
    text: 'An Android app for your admission team to answer website visitors on the go.',
    points: [
      'See visitors waiting for a person and accept with one tap',
      'Reply live, hand back to the AI or close the chat',
      'Push notifications when a visitor asks for a person',
      'Notifications for new messages in chats you accepted',
    ],
  },
  {
    key: 'widget',
    icon: 'Palette',
    title: 'Customizable chatbot widget',
    text: 'Make the assistant look and sound like your institution.',
    points: [
      'Your logo, avatar and launcher icon',
      'Custom bot name, e.g. “Greenfield Admissions Assistant”',
      'Brand colours for header, launcher and buttons',
      'Bottom-right or bottom-left position',
      'Welcome message, after-hours message and invitation timing',
      'Quick-question buttons you write yourself',
    ],
  },
  {
    key: 'analytics',
    icon: 'BarChart3',
    title: 'Analytics & reporting',
    text: 'See how visitors use your website and the assistant.',
    points: [
      'Conversation and lead analytics',
      'Visitor trends, pages, devices and countries',
      'Live visitors on your website right now',
      'Enquiry reports and CSV export',
      'AI usage and monthly AI budget monitoring',
    ],
  },
  {
    key: 'knowledge',
    icon: 'BookOpen',
    title: 'Knowledge base management',
    text: 'Keep the assistant’s answers accurate as your admissions information changes.',
    points: [
      'Write answers and FAQs in the dashboard',
      'Upload PDF, Word, Excel, CSV and text files',
      'Read pages from your website, with scheduled re-sync',
      'Enable, disable or edit any entry at any time',
    ],
  },
];

// Actual product screenshots, cropped from the published product video.
export const screenshots = {
  queue: { src: '/images/chatbot/dashboard-human-support-queue.webp', w: 848, h: 445, alt: 'EduBridge Chat dashboard: Human Support Queue with a waiting visitor, the conversation inbox and visitor details' },
  inbox: { src: '/images/chatbot/dashboard-conversation-inbox.webp', w: 848, h: 445, alt: 'EduBridge Chat conversation inbox showing an agent accepting a visitor’s request for a live demo' },
  quick: { src: '/images/chatbot/dashboard-quick-actions.webp', w: 848, h: 445, alt: 'EduBridge Chat dashboard Quick Actions settings, where the institution edits the chatbot’s suggested questions' },
  website: { src: '/images/chatbot/widget-on-website.webp', w: 672, h: 397, alt: 'EduBridge AI chatbot widget open on a school and college website with quick questions and Talk to Human Support' },
  reply: { src: '/images/chatbot/live-agent-reply.webp', w: 672, h: 385, alt: 'A support agent replying live to a website visitor inside the EduBridge chatbot widget' },
  agentApp: { src: '/images/chatbot/agent-app-chat.webp', w: 222, h: 480, alt: 'EduBridge Agent Android app showing a live chat with a website visitor, with To AI and Close buttons' },
  mobile: { src: '/images/chatbot/widget-mobile.webp', w: 196, h: 416, alt: 'EduBridge AI chatbot opened full screen on a mobile phone with a welcome message and quick questions' },
};

export const integrationSites = [
  { key: 'school', label: 'School website', host: 'greenfieldschool.example', heading: 'Admissions open for 2027–28', sub: 'Nursery to Class XII · CBSE', accent: '#c2410c' },
  { key: 'college', label: 'College website', host: 'riversidecollege.example', heading: 'B.Sc., BCA, B.Com & B.Pharm', sub: 'Applications now open', accent: '#2563eb' },
  { key: 'university', label: 'University website', host: 'northvaleuniversity.example', heading: 'Undergraduate & postgraduate programmes', sub: 'Explore schools and departments', accent: '#7c3aed' },
  { key: 'wordpress', label: 'WordPress', host: 'wp-site.example', heading: 'Paste once in your theme footer', sub: 'or with any header & footer code plugin', accent: '#0f766e' },
  { key: 'react', label: 'React & Next.js', host: 'nextjs-site.example', heading: 'Load it with a script tag or next/script', sub: 'Works with client-side navigation', accent: '#0f172a' },
  { key: 'custom', label: 'Custom / PHP / HTML', host: 'institute.example', heading: 'Any page that can include a script tag', sub: 'PHP, ASP.NET, Joomla, static HTML', accent: '#b45309' },
];

export const installSteps = [
  ['Add your website', 'We set up your institution and website in the EduBridge Chat dashboard and issue a widget key for it.'],
  ['Add your knowledge', 'Add admission details, courses, fees you choose to publish and FAQs. Upload prospectuses or let it read your website.'],
  ['Brand the widget', 'Choose the bot name, colours, avatar, position, welcome message and quick questions.'],
  ['Paste one line', 'Copy the snippet from the Installation page into your site’s footer. The chatbot appears on every page.'],
];

export const faqs = [
  {
    q: 'What is an AI chatbot for schools and colleges?',
    a: 'It is an assistant on your institution’s website that answers visitors’ questions in a chat window, day and night. EduBridge AI Chatbot answers questions about admissions, courses, facilities and campus visits from information your institution approves, captures enquiries from interested families and students, and brings in a member of your team when a visitor wants to speak to a person.',
  },
  {
    q: 'How does an AI chatbot help with admissions?',
    a: 'Most families look at your website outside office hours. The chatbot answers their questions straight away, suggests your enquiry form when a visitor shows interest, lets them book a campus visit, and alerts your team when they ask for a person. Your admission team then follows up on leads with consent recorded, instead of enquiries going unanswered.',
  },
  {
    q: 'Can I integrate EduBridge Chatbot into my existing website?',
    a: 'Yes. You do not need a new website or a new ERP. You paste one script tag, with your institution’s widget key, into your website. The chatbot then appears on every page. It loads in its own isolated container, so it does not change your site’s design or styles.',
  },
  {
    q: 'Does it work with WordPress websites?',
    a: 'Yes. Paste the snippet into your theme’s footer, or use any plugin that adds code to the header or footer. It also works on React, Next.js, PHP, ASP.NET, Joomla and plain HTML websites: any website that can include a script tag.',
  },
  {
    q: 'Can the chatbot answer institution-specific questions?',
    a: 'Yes. You give it your own information: answers and FAQs written in the dashboard, uploaded documents such as prospectuses (PDF, Word, Excel, CSV or text), and pages from your website, which can be re-read on a schedule. The AI uses only this approved information for institution details. It is instructed never to invent fees, policies or commitments, and when it does not know, it says a member of your team can help.',
  },
  {
    q: 'Can human agents take over conversations?',
    a: 'Yes. When a visitor taps “Talk to Human Support”, the conversation appears in your team’s Human Support Queue. An agent accepts it and replies live, and the visitor is told that a team member has joined. The agent can hand the conversation back to the AI or close it. Outside working hours, visitors can still leave a message for your team.',
  },
  {
    q: 'Can I manage conversations using a mobile app?',
    a: 'Yes. The EduBridge Agent app for Android shows visitors waiting for a person and your open chats. Agents accept chats, reply live, hand back to the AI or close the chat, and get phone notifications when a visitor asks for a person or writes in a chat they accepted.',
  },
  {
    q: 'How can I customize the chatbot?',
    a: 'From the dashboard you can set the bot name, avatar and launcher icon, brand colours, position (bottom right or bottom left), welcome message, after-hours message, when the invitation appears, and the quick-question buttons. You can also choose whether visitors see agent names and photos.',
  },
  {
    q: 'Can it capture admission enquiries?',
    a: 'Yes. You design the enquiry form in the dashboard. The assistant offers it when a visitor shows interest, or the visitor can open it from a quick-question button. Each lead keeps the visitor’s consent time and moves through statuses (new, contacted, qualified, converted, lost or spam). Leads can be exported as CSV. Automatic sync to EduBridge Admissions CRM is in development.',
  },
  {
    q: 'Does the chatbot reply in Hindi or Punjabi?',
    a: 'Yes. It replies in the language of the visitor’s latest message: English, Hindi (Devanagari) or Punjabi, in Gurmukhi or Roman script, unless the visitor asks for another language.',
  },
  {
    q: 'Can visitors book a campus visit through the chatbot?',
    a: 'Yes. When appointments are switched on, visitors pick an available slot inside the chat. Your business hours and blocked dates decide the slots, the visitor gets an email confirmation and reminder, and your team can approve, reschedule or cancel from the dashboard.',
  },
  {
    q: 'How is visitor information protected?',
    a: 'Visitors stay anonymous unless they choose to share their details, and consent is recorded when they do. AI keys and settings stay on the EduBridge server and are never placed in your website’s code. Your team signs in with owner, admin or agent roles, the public chat service is rate-limited against abuse, and the AI is instructed not to ask for passwords, card details or unnecessary personal information. See our privacy policy for details.',
  },
  {
    q: 'How can I request a demonstration?',
    a: 'Use the “Request a Live Demo” form on this page or call or WhatsApp our team. We will show the chatbot working with sample information for a school or college, and explain how it would be set up on your website.',
  },
];

export const keywords = [
  'AI chatbot for schools and colleges',
  'AI chatbot for schools',
  'AI chatbot for colleges',
  'school website chatbot',
  'college admission chatbot',
  'AI admission chatbot',
  'education chatbot software',
  'website chatbot for schools in India',
  'student enquiry chatbot',
  'admission enquiry automation',
];
