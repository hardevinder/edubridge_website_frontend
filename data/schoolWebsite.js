// Copy for /school-website. Every capability was checked against the EduBridge Smart School Website code
// (~/edubridge-school-website) on 2 Jan 2027. Status: in = part of the website and CMS, setup = works once an account
// or another product is connected for the school, scope = planned with the school before work starts.
export const sitePath = '/school-website';

export const status = {
  in: ['Included', 'Part of the website and its CMS'],
  setup: ['Needs setup', 'Works once your account or product is connected'],
  scope: ['Scoped with you', 'Agreed in writing before work starts'],
};

export const heroPoints = ['Designed for phones first', 'Online admission enquiries', 'Built for search engines', 'Connects to your ERP and Admissions CRM', 'Your staff can edit it', 'Hosting and maintenance options'];

// The sample site: what a visitor can try in it.
export const demoParts = [
  ['Admissions', 'An open-admissions banner, the steps, sample dates and an enquiry form that checks what is typed.'],
  ['Notices', 'A moving notice line that pauses, and a notice board with filters.'],
  ['Principal’s message', 'A short welcome on the home page and the full letter on the About page.'],
  ['Campus and academics', 'Facilities with photos, and programmes from Nursery to Class XII.'],
  ['Achievements and events', 'Results by area, and an events list sorted by type.'],
  ['Photo gallery', 'Filter by album, open a photo and move through with the arrow keys.'],
  ['Parent portal', 'The login page a parent sees before the ERP opens.'],
  ['Public disclosure', 'The five CBSE information groups, with sample entries.'],
];

export const concepts = [
  { id: 'cbse', name: 'Premium CBSE School', school: 'Arkavya Senior School', idea: 'Trust first. A centred crest, a serif name and a notice board that looks like one. Mandatory disclosure sits in the top menu, where parents and inspectors look for it.', fit: 'Established CBSE schools that want to look settled, not flashy.' },
  { id: 'international', name: 'International School', school: 'Meridale International', idea: 'One sentence, one photograph and a lot of space. Families choose a stage and the whole page answers for that age.', fit: 'Schools with several curricula, or families moving from another country.' },
  { id: 'boarding', name: 'Residential and Boarding School', school: 'Deodar Ridge School', idea: 'Parents ask what a day is like. So the page is a day: move the clock and the hills, the light and the routine change together.', fit: 'Boarding and day-boarding schools that sell a way of life, not a list of facilities.' },
  { id: 'preschool', name: 'Preschool and Kindergarten', school: 'Pompom House', idea: 'Big shapes, round letters and short words. Every block is a button, and the visit booking is never more than one tap away.', fit: 'Playschools and early-years centres, where parents decide on a phone.' },
  { id: 'senior', name: 'Senior Secondary School', school: 'Ekatva Senior Secondary', idea: 'A Class X student is choosing a stream. The page asks which one, then shows the subjects, labs and where it can lead.', fit: 'Schools whose main intake is Class XI.' },
  { id: 'group', name: 'Group of Schools / Multi-Campus School', school: 'Saanvira Schools', idea: 'A parent does not know your campus names. They know the class and the area. The page filters campuses by class, marks them on a map, then hands over to that campus’s own site.', fit: 'Trusts and societies with two or more campuses.' },
];

// Grouped so the list reads as answers, not as a wall of icons: [title, status, text]
export const featureGroups = [
  { title: 'Bring admissions in', items: [
    ['Online admissions and enquiries', 'in', 'Forms for an admission enquiry, a callback, a campus visit and general contact. Each asks for consent, and a repeat enquiry is marked as a possible duplicate.'],
    ['Admissions CRM integration', 'setup', 'A new enquiry is sent to EduBridge Admissions CRM, or to another system through a webhook. If delivery fails it is tried again, and the enquiry stays safe in the website’s own list.'],
    ['Campaign landing pages', 'in', 'A page for each admission season or advert, with the campaign source kept on every enquiry.'],
    ['Downloadable prospectus', 'in', 'Add a PDF once and place its button on any page.'],
    ['WhatsApp and enquiry buttons', 'in', 'A WhatsApp button opens a chat with your number. Automatic WhatsApp messages are a separate EduBridge product.'],
    ['Website chatbot', 'setup', 'EduBridge’s AI chatbot can sit on the site and answer admission questions.'],
  ] },
  { title: 'Keep the school’s story current', items: [
    ['School news and announcements', 'in', 'Publish now, schedule for later, or set a date when a notice comes down by itself. Old circulars move to an archive.'],
    ['Photo and video galleries', 'in', 'Albums, videos and a photo tour of the campus. Large photos are reduced automatically.'],
    ['Events and academic calendar', 'in', 'Month, week and list views, with filters and a calendar file parents can add to their phones.'],
    ['Faculty and management profiles', 'in', 'A directory by department, and messages from the principal and management.'],
    ['Achievements and awards', 'in', 'Board results, sports and arts, each with its own category and year.'],
    ['Content management system', 'in', 'Your staff edit pages by moving blocks, with drafts, previews and the option to go back to an earlier version.'],
  ] },
  { title: 'Meet your duties', items: [
    ['CBSE mandatory public disclosure support', 'in', 'Documents by category, with versions and a reminder before one expires. The school remains responsible for what it discloses.'],
    ['Accessibility', 'in', 'Keyboard use, a skip link, labelled forms, respect for reduced-motion settings and a check for missing photo descriptions.'],
    ['Transfer certificate check', 'in', 'A visitor verifies one certificate at a time. The site never lists them.'],
    ['Website security', 'in', 'Separate staff roles, limits on login attempts, an activity log and encrypted storage for connection passwords.'],
  ] },
  { title: 'Connect the rest', items: [
    ['Parent and student portal links', 'setup', 'Buttons lead to your ERP login. Student records stay inside the ERP and are never copied to the public website.'],
    ['ERP content on the website', 'scope', 'Department events and achievements approved in EduBridge ERP can be shown on the website.'],
    ['Multiple campus management', 'scope', 'Each campus can have its own site, address and editors. The shared group home page is planned with you.'],
    ['Google Maps and social media', 'in', 'A map on the contact page, and links to your social pages.'],
    ['English, Hindi and Punjabi', 'in', 'Menus, buttons and forms are ready in all three. Your staff add or approve the translated content.'],
    ['Mobile-responsive design and speed', 'in', 'Layouts change for phone, tablet and desktop. Pages are stored ready to serve, and photos are sent in the size each screen needs.'],
  ] },
];

export const journey = [
  ['visit', 'Parent visits the school website', 'A search result or an advert opens the admissions page, not a home page with a slideshow. If the link carries a campaign name, the website remembers it.'],
  ['explore', 'Explores school facilities', 'Photos, fees guidance, the class list and the route from home. These are the questions a parent asks before filling in any form.'],
  ['enquire', 'Submits an admission enquiry', 'Few fields, clear errors and a consent box. The parent sees at once that the school has the message.'],
  ['crm', 'Enquiry reaches the Admissions CRM', 'The website sends on the name, class and phone number, so nobody copies anything from an email. The campaign can go too, depending on how your CRM is connected.'],
  ['follow', 'School admission team follows up', 'In the CRM a counsellor is assigned, the call is noted and the next date is set. Your team does this work. The CRM keeps it from being forgotten.'],
  ['confirm', 'Admission confirmed', 'The lead is marked as admitted. Now the school can compare where its real admissions came from, not only its enquiries.'],
];

export const comparison = [
  ['Mobile experience', 'A desktop page made smaller. Menus and PDFs are hard to use on a phone.', 'Laid out for phones first, with call, WhatsApp and enquiry within reach.'],
  ['Admission enquiry management', 'A form sends an email. Follow-up depends on who reads the inbox.', 'Every enquiry is saved with its source and status, and can go to an Admissions CRM.'],
  ['Search engine optimisation', 'Often one title for the whole site, and important text inside images.', 'A title and description for each page, a sitemap, redirects and structured data.'],
  ['Content management', 'Changes wait for the person who built the site.', 'Your staff edit, schedule and restore content. Roles decide who may publish.'],
  ['ERP integration', 'None. The same event is typed twice.', 'Links to the ERP login, and approved ERP content on the site where scoped.'],
  ['Campus management', 'One site for all campuses, or unrelated sites that drift apart.', 'A site and editors for each campus, with a shared look.'],
  ['Website performance', 'Full-size photos slow the first visit.', 'Photos are resized, pages are served ready-made, and speed is tested before launch.'],
  ['Parent experience', 'Parents call the office to find a date or a form.', 'Calendar, circulars, resources and the portal login are in one place.'],
  ['Analytics and reporting', 'Visitor counts, if any.', 'Page views, enquiries, sources and campaigns in one dashboard.'],
  ['Maintenance and support', 'Updated when something breaks.', 'Hosting, backups, updates and support can be written into the agreement.'],
];

export const disclosure = [
  ['General information', 'School name, affiliation number, address, principal and contact details.'],
  ['Documents and information', 'Copies of affiliation, society or trust registration, no-objection, recognition, building safety, fire safety and related certificates.'],
  ['Results and academics', 'Fee structure, academic calendar, school management committee, parent teacher association and recent board results.'],
  ['Teaching staff', 'The principal, teachers by level, special educator and counsellor details.'],
  ['School infrastructure', 'Campus area, classrooms, laboratories, internet facility and toilets.'],
];

export const projectSteps = [
  ['Understand', 'We ask who should visit, what they should do next, and what must stay from the present site.'],
  ['Plan the pages', 'You approve the page list, the connections and the written scope before design starts.'],
  ['Design', 'You see your home page and one inner page, on a phone and a computer, and comment on both.'],
  ['Build and fill', 'Pages are built in the CMS. Content comes from your school, and we tell you early what is missing.'],
  ['Move and launch', 'Old addresses are sent to the new pages, forms and connections are tested, then the domain is switched.'],
  ['Hand over', 'Your editors learn the CMS on your own website. Support continues as agreed.'],
];

// Requirement list: ids are never stored; the chosen labels are put in the enquiry message.
export const scopeOptions = {
  need: ['A new website', 'A redesign of our present website', 'Not sure yet'],
  size: ['One campus', '2 to 4 campuses', '5 or more campuses'],
  extras: ['Admissions CRM connection', 'ERP portal links', 'AI chatbot', 'Hindi or Punjabi content', 'CBSE disclosure pages', 'Photo and video gallery', 'Moving content from the old site', 'Hosting and maintenance'],
};
export const costFactors = [
  ['How many pages need writing', 'A site with ready content is quicker to build than one where every page starts empty.'],
  ['A theme or an original design', 'Adapting a proven layout takes less work than drawing a new one.'],
  ['What it connects to', 'A portal link is simple. A CRM, a chatbot or ERP content needs accounts, testing and support.'],
  ['How many campuses', 'Each campus adds pages, people and permissions.'],
  ['What moves from the old site', 'Years of notices, photos and documents have to be checked, moved and redirected.'],
  ['What happens after launch', 'Domain renewal, hosting, backups and support are running costs. Ask any company to list them separately.'],
];

export const faqs = [
  ['How much does school website development cost in India?', 'There is no single price, because the work depends on the number of pages, the design, languages, campuses, connections and how much content has to be moved. We do not publish a fixed rate. Tell us what you need and we send a written quotation that separates the one-time work from yearly costs such as hosting and support.'],
  ['How long does it take to develop a school website?', 'It depends on the scope and, most of all, on how soon photos, text and documents are ready and approved. We give dates in the proposal after we have seen your page list, not before.'],
  ['Can we redesign our existing school website?', 'Yes. We review the present site first, keep the pages that people still find through search, and send old addresses to the matching new pages so that saved links keep working.'],
  ['Do you develop websites for CBSE schools?', 'Yes, and for schools of other boards too. For CBSE schools we include a mandatory public disclosure section. EduBridge is not affiliated with or approved by CBSE.'],
  ['Can our school manage website content independently?', 'Yes. Your staff get a content management system where they edit pages, post notices, add events and upload photos. You decide who can write and who can publish, and earlier versions can be restored.'],
  ['Can the website support online admission enquiries?', 'Yes. It has forms for admission enquiries, callbacks and campus visits. Each enquiry is saved in the website’s own list with its source, even when no CRM is connected.'],
  ['Can we integrate the website with our existing ERP?', 'The simplest connection is a set of login buttons for parents, students and staff, and that works with any ERP that has a web address. Enquiries can be sent to another system through a webhook. Showing ERP content on the public site has to be scoped, because it depends on what your ERP allows.'],
  ['Can we integrate EduBridge Admissions CRM?', 'Yes. The website has a connection for EduBridge Admissions CRM. It is set up with your school’s own CRM account and classes, and we test it with you before launch. Enquiries that could not be delivered are tried again and remain visible in the website.'],
  ['Can we manage multiple school campuses?', 'Yes. Each campus can have its own website, domain and editors, kept separate from the others. Page layouts can be copied from one campus to the next, and a shared group home page is planned as part of the project.'],
  ['Will the website work on mobile devices?', 'Yes. Every layout is designed for phones, tablets and computers. You can switch between all three in the demo on this page.'],
  ['Do you provide website hosting and maintenance?', 'Yes, both can be part of the agreement. We explain where the site will be hosted, how often it is backed up and what support covers before you sign. You can also discuss using your own hosting.'],
  ['Can you help with CBSE mandatory public disclosure?', 'Yes. We set up the page in the format CBSE asks for, and the CMS keeps document versions and expiry dates. Your school supplies the documents, signs them and stays responsible for their accuracy. CBSE revises its format, so check the latest circular.'],
  ['Will our school website be SEO-friendly?', 'Yes. Each page has its own title and description, readable text, a sitemap, structured data and descriptions for photos. Nobody can promise a position in Google, and we do not. Good rankings also need useful content and regular updates.'],
  ['Can we retain our existing domain name?', 'Yes. Your domain stays registered to your school, and only its settings change at launch. School email on the same domain is checked first so that it keeps working.'],
  ['Do you also build college websites?', 'Yes. Colleges need different pages, such as programmes, departments, admissions by course and committee documents. Tell us that it is a college when you write to us, and we plan it that way.'],
];

export const related = [
  ['/admission-crm', 'Admissions CRM', 'Where website enquiries are assigned and followed up'],
  ['/school-admission-management-software', 'Online admission management', 'Registration, entrance tests and admission'],
  ['/whatsapp-admission-marketing', 'WhatsApp admission marketing', 'Approved messages to families who agreed to them'],
  ['/ai-chatbot', 'AI website chatbot', 'Answers questions when the office is closed'],
  ['/school-management-system', 'School management system', 'A guide to what the whole system covers'],
  ['/school-management-software', 'School ERP software', 'Fees, attendance, exams and staff in one place'],
  ['/parent-app-for-schools', 'Parent mobile app', 'What parents see after they join'],
  ['/branded-mobile-apps-for-schools-colleges', 'Branded mobile apps', 'Android and iPhone apps with your school’s name'],
  ['/smart-campus', 'Smart Campus', 'Student profiles, observations and campus services'],
  ['/cbse-school-erp-lms', 'CBSE school ERP with LMS', 'Syllabus, exams and report cards for CBSE schools'],
  ['/best-school-erp-punjab', 'School ERP in Punjab', 'EduBridge in its home state'],
  ['/group-of-colleges-management-software', 'Groups and multiple campuses', 'Several campuses under one management'],
];
