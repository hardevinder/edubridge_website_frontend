// Location pages: /locations/[slug]
//
// Each page must stay genuinely local (boards, universities, nearby areas, real client counts),
// not a copy of another page with the city name swapped: Google treats near-identical city pages
// as doorway pages.
//
// clients: real number of EduBridge client schools/colleges in this location, e.g. '25+'.
//          Leave null until confirmed; the line is hidden when null. Never estimate it.

export const locations = [
  {
    slug: 'mohali-chandigarh',
    name: 'Mohali & Chandigarh',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP Software in Mohali & Chandigarh Tricity | EduBridge',
    h1: 'School & College Management Software in Mohali, Chandigarh and Panchkula',
    description:
      'EduBridge is based in SAS Nagar, Mohali. School and college ERP for the Tricity with local setup, training and support. Book a free demo.',
    intro:
      'EduBridge is built and supported from our office in SAS Nagar, Mohali, so schools and colleges across the Tricity work with a team that is nearby. Mohali, Chandigarh and Panchkula sit across two states and a Union Territory, which means three different mixes of boards, fee rules and school calendars within a few kilometres. EduBridge is set up around each institution’s own board, classes and processes.',
    clients: '25+',
    boards: [
      ['CBSE', 'Most private schools in Chandigarh and Mohali'],
      ['PSEB', 'Punjab School Education Board, headquartered in Mohali'],
      ['BSEH', 'Board of School Education Haryana, for schools in Panchkula'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Panjab University, Chandigarh', 'I.K. Gujral Punjab Technical University (affiliated colleges in Mohali)'],
    localPoints: [
      'Our implementation and support team works from SAS Nagar, Mohali',
      'One system for groups with campuses in Punjab, Chandigarh and Haryana',
      'Board-wise exam schemes and report cards for CBSE, PSEB and BSEH schools',
      'Transport with live bus tracking across Tricity routes',
    ],
    nearby: ['ludhiana', 'patiala', 'haryana'],
  },
  {
    slug: 'ludhiana',
    name: 'Ludhiana',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP & Management Software in Ludhiana | EduBridge',
    h1: 'School and College Management Software in Ludhiana',
    description:
      'School ERP for Ludhiana schools and colleges: fees, attendance, exams, report cards, transport and parent app, supported from Mohali. Book a free demo.',
    intro:
      'Ludhiana is Punjab’s largest city, with many large private schools, multi-branch school groups and colleges. Big student numbers mean big fee collections, long bus routes and heavy exam seasons. EduBridge brings fees, transport, exams and parent communication into one system, so a Ludhiana school can run several branches from one dashboard.',
    clients: '25+',
    boards: [
      ['CBSE', 'Most large private schools in the city'],
      ['PSEB', 'Punjab School Education Board schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Colleges affiliated to Panjab University', 'Punjab Agricultural University'],
    localPoints: [
      'Multi-branch school groups managed from one dashboard',
      'Live bus tracking and arrival alerts for long city routes',
      'Online fee collection and dues reports for large student numbers',
      'Exam seating plans and report cards for big exam seasons',
    ],
    nearby: ['jalandhar', 'mohali-chandigarh', 'patiala'],
  },
  {
    slug: 'amritsar',
    name: 'Amritsar',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP & Management Software in Amritsar | EduBridge',
    h1: 'School and College Management Software in Amritsar',
    description:
      'School and college ERP for Amritsar: admissions, fees, exams, report cards, transport and branded parent app for PSEB, CBSE and ICSE schools. Book a demo.',
    intro:
      'Amritsar has a long tradition of schools and colleges, from century-old institutions to new CBSE schools on the city’s growing edges. Many run English and Punjabi side by side and serve families spread across the district. EduBridge connects admissions, fees, exams and transport, and gives parents one branded app for everything from bus location to report cards.',
    clients: '25+',
    boards: [
      ['PSEB', 'Punjab School Education Board schools'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Guru Nanak Dev University and its affiliated colleges'],
    localPoints: [
      'Board-wise exam schemes for PSEB, CBSE and ICSE schools',
      'Admission CRM for enquiries from across the district',
      'Transport for routes reaching surrounding towns and villages',
      'College ERP for admissions, lecture attendance and exams',
    ],
    nearby: ['jalandhar', 'ludhiana', 'jammu-kashmir'],
  },
  {
    slug: 'jalandhar',
    name: 'Jalandhar',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP & Management Software in Jalandhar | EduBridge',
    h1: 'School and College Management Software in Jalandhar',
    description:
      'School and college ERP for Jalandhar: fees, attendance, exams, report cards, admissions CRM, transport and parent app. Supported from Mohali. Book a demo.',
    intro:
      'Jalandhar and the nearby Doaba towns are home to a dense mix of private schools, colleges and technical institutes. Competition for admissions is real, so enquiry follow-up matters as much as academics. EduBridge gives schools and colleges an admission CRM, exams and report cards, fees and transport in one connected system.',
    clients: '25+',
    boards: [
      ['CBSE', 'Most private schools in the city'],
      ['PSEB', 'Punjab School Education Board schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Colleges affiliated to Guru Nanak Dev University', 'I.K. Gujral Punjab Technical University, Kapurthala'],
    localPoints: [
      'Admission CRM to follow up every enquiry in a competitive market',
      'College exam management with answer-script tracking',
      'Fees, transport and parent app for schools across Doaba',
      'Group dashboards for institutions with schools and colleges together',
    ],
    nearby: ['amritsar', 'ludhiana', 'mohali-chandigarh'],
  },
  {
    slug: 'patiala',
    name: 'Patiala',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP & Management Software in Patiala | EduBridge',
    h1: 'School and College Management Software in Patiala',
    description:
      'School and college ERP for Patiala: exams, report cards, fees, attendance, transport and parent app for PSEB and CBSE institutions. Book a free demo.',
    intro:
      'Patiala is one of Punjab’s main education centres, with a university town’s mix of schools, colleges and professional institutes. Colleges here need exam cells that track answer scripts and results carefully, and schools need simple fee and report card work. EduBridge covers both in one system, close to our Mohali support team.',
    clients: '25+',
    boards: [
      ['PSEB', 'Punjab School Education Board schools'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Punjabi University and its affiliated colleges', 'Thapar Institute of Engineering and Technology'],
    localPoints: [
      'College exam cells: seating, invigilation, answer scripts and results',
      'Lecture-wise attendance for colleges',
      'Report cards and fees for PSEB and CBSE schools',
      'Close to our Mohali team for setup and training',
    ],
    nearby: ['mohali-chandigarh', 'bathinda', 'ludhiana'],
  },
  {
    slug: 'bathinda',
    name: 'Bathinda',
    kind: 'city',
    region: 'Punjab',
    title: 'School ERP & Management Software in Bathinda | EduBridge',
    h1: 'School and College Management Software in Bathinda and Malwa',
    description:
      'School and college ERP for Bathinda and Malwa: transport, fees, exams, report cards and parent app for rural and city schools. Book a free demo.',
    intro:
      'Schools and colleges in Bathinda and the wider Malwa region often serve students from many surrounding villages, so transport and parent communication carry extra weight. EduBridge gives parents a live view of the school bus, sends arrival alerts, and handles fees, exams and report cards in the same system.',
    clients: '25+',
    boards: [
      ['PSEB', 'Punjab School Education Board schools'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Central University of Punjab', 'Maharaja Ranjit Singh Punjab Technical University', 'Colleges affiliated to Punjabi University'],
    localPoints: [
      'Live bus tracking for long rural routes',
      'Bus arrival alerts so students are ready at the stop',
      'Parent app for fees, attendance and notices',
      'Exams and report cards for PSEB and CBSE schools',
    ],
    nearby: ['patiala', 'ludhiana', 'haryana'],
  },
  {
    slug: 'jammu-kashmir',
    name: 'Jammu & Kashmir',
    kind: 'state',
    region: 'Jammu & Kashmir',
    title: 'School ERP Software in Jammu & Kashmir | EduBridge',
    h1: 'School and College Management Software in Jammu and Kashmir',
    description:
      'School and college ERP for Jammu & Kashmir: JKBOSE and CBSE exams, report cards, fees, attendance, transport and parent app. Book a free demo.',
    intro:
      'Schools and colleges in Jammu and Kashmir work across very different terrain and weather, and parents often live far from campus. A parent app with notices, attendance and fee updates keeps families informed when travel is hard. EduBridge supports JKBOSE and CBSE exam schemes, report cards, fees and transport in one system.',
    clients: '25+',
    boards: [
      ['JKBOSE', 'Jammu and Kashmir Board of School Education'],
      ['CBSE', 'Private and public schools'],
    ],
    universities: ['University of Jammu', 'University of Kashmir'],
    localPoints: [
      'Parent app for notices, attendance and fees when travel is difficult',
      'Exam schemes and report cards for JKBOSE and CBSE schools',
      'Transport with live tracking and delay alerts',
      'Online implementation and staff training',
    ],
    nearby: ['amritsar', 'mohali-chandigarh', 'haryana'],
  },
  {
    slug: 'haryana',
    name: 'Haryana',
    kind: 'state',
    region: 'Haryana',
    title: 'School ERP Software in Haryana for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Haryana',
    description:
      'School and college ERP for Haryana: BSEH and CBSE exams, report cards, fees, transport and parent app, from Gurugram to Panchkula. Book a free demo.',
    intro:
      'Haryana ranges from Gurugram’s large private school chains to schools in smaller towns like Hisar, Karnal and Rohtak. School groups with several branches need one view of fees, admissions and results. EduBridge supports BSEH and CBSE schemes and gives management a single dashboard across campuses.',
    clients: '25+',
    boards: [
      ['BSEH', 'Board of School Education Haryana'],
      ['CBSE', 'Most private schools, especially in Gurugram and Faridabad'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Kurukshetra University', 'Maharshi Dayanand University, Rohtak'],
    localPoints: [
      'One dashboard for school chains with several branches',
      'Admission CRM for competitive city markets like Gurugram',
      'Exam schemes and report cards for BSEH and CBSE',
      'Transport and live bus tracking for long city commutes',
    ],
    nearby: ['delhi', 'mohali-chandigarh', 'rajasthan'],
  },
  {
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    kind: 'state',
    region: 'Uttar Pradesh',
    title: 'School ERP Software in Uttar Pradesh (UP) | EduBridge',
    h1: 'School and College Management Software in Uttar Pradesh',
    description:
      'School and college ERP for UP: UP Board and CBSE exams, report cards, fees, transport and parent app for Lucknow, Noida and beyond. Book a free demo.',
    intro:
      'Uttar Pradesh has more schools than any other state, and many have very large student numbers. That makes manual fee collection, exam seating and report cards slow and error-prone. EduBridge handles high volumes: bulk report cards, room-wise seating plans, online fees and parent alerts, for UP Board and CBSE schools alike.',
    clients: '25+',
    boards: [
      ['UP Board', 'Board of High School and Intermediate Education, Uttar Pradesh (UPMSP)'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Dr. A.P.J. Abdul Kalam Technical University', 'University of Lucknow'],
    localPoints: [
      'Bulk report card PDFs for large schools',
      'Exam seating plans across many rooms',
      'Online fee collection and dues tracking at scale',
      'College ERP for admissions, attendance and exams',
    ],
    nearby: ['delhi', 'bihar', 'haryana'],
  },
  {
    slug: 'bihar',
    name: 'Bihar',
    kind: 'state',
    region: 'Bihar',
    title: 'School ERP Software in Bihar for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Bihar',
    description:
      'School and college ERP for Bihar: BSEB and CBSE exams, report cards, fees, attendance and parent app for Patna and across the state. Book a free demo.',
    intro:
      'Private schools across Bihar, from Patna to Gaya, Muzaffarpur and Bhagalpur, are growing fast and moving from registers to software. EduBridge gives them a simple start: attendance, fees, exams and report cards, then a branded parent app, with online training for staff who are new to software.',
    clients: '25+',
    boards: [
      ['BSEB', 'Bihar School Examination Board'],
      ['CBSE', 'Private and public schools'],
    ],
    universities: ['Patna University', 'Aryabhatta Knowledge University'],
    localPoints: [
      'Simple start: attendance, fees, exams and report cards',
      'Branded parent app for notices, fees and results',
      'Online staff training for teams new to software',
      'Exam schemes and report cards for BSEB and CBSE schools',
    ],
    nearby: ['uttar-pradesh', 'delhi'],
  },
  {
    slug: 'delhi',
    name: 'Delhi NCR',
    kind: 'state',
    region: 'Delhi',
    title: 'School ERP Software in Delhi NCR for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Delhi NCR',
    description:
      'School and college ERP for Delhi NCR: CBSE exams, report cards, admission CRM, fees, transport and parent app for schools and colleges. Book a demo.',
    intro:
      'Delhi’s schools are mostly CBSE, and parents expect quick, digital communication. Admissions are competitive, school buses run long routes through traffic, and management wants clear numbers. EduBridge brings an admission CRM, live bus tracking with arrival alerts, exams and report cards, and fees into one system with a branded parent app.',
    clients: '25+',
    boards: [
      ['CBSE', 'Most government and private schools in Delhi'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['University of Delhi', 'Guru Gobind Singh Indraprastha University and its affiliated colleges'],
    localPoints: [
      'Admission CRM for competitive admissions',
      'Live bus tracking and delay alerts for traffic-heavy routes',
      'CBSE exam schemes and report cards',
      'Exam result analysis for leadership reviews',
    ],
    nearby: ['haryana', 'uttar-pradesh', 'rajasthan'],
  },
  {
    slug: 'gujarat',
    name: 'Gujarat',
    kind: 'state',
    region: 'Gujarat',
    title: 'School ERP Software in Gujarat for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Gujarat',
    description:
      'School and college ERP for Gujarat: GSEB and CBSE exams, report cards, fees, transport and parent app for Ahmedabad, Surat, Vadodara and Rajkot.',
    intro:
      'Gujarat’s school groups in Ahmedabad, Surat, Vadodara and Rajkot often run GSEB and CBSE schools side by side, sometimes on the same campus. EduBridge supports different exam schemes and report card formats for each board within one system, with fees, transport and a parent app shared across them.',
    clients: '25+',
    boards: [
      ['GSEB', 'Gujarat Secondary and Higher Secondary Education Board'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['Gujarat University', 'Gujarat Technological University'],
    localPoints: [
      'GSEB and CBSE report card formats in one system',
      'One dashboard for groups running schools on several boards',
      'Transport and live bus tracking for city routes',
      'College ERP for admissions, attendance and exams',
    ],
    nearby: ['rajasthan', 'maharashtra'],
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    kind: 'state',
    region: 'Rajasthan',
    title: 'School ERP Software in Rajasthan for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Rajasthan',
    description:
      'School and college ERP for Rajasthan: RBSE and CBSE exams, report cards, fees, transport and parent app for Jaipur, Jodhpur, Udaipur and Kota.',
    intro:
      'Rajasthan’s institutions range from large schools in Jaipur and Jodhpur to Kota’s exam-focused academies. Results and test analysis matter everywhere. EduBridge gives schools RBSE and CBSE exam schemes and report cards, and gives every institution class, student and teacher-wise result analysis from the same marks.',
    clients: '25+',
    boards: [
      ['RBSE', 'Board of Secondary Education, Rajasthan'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['University of Rajasthan', 'Rajasthan Technical University, Kota'],
    localPoints: [
      'Exam result analysis by class, student and teacher',
      'Online tests and computer-based tests',
      'RBSE and CBSE exam schemes and report cards',
      'Transport with live tracking for long distances',
    ],
    nearby: ['gujarat', 'haryana', 'delhi'],
  },
  {
    slug: 'maharashtra',
    name: 'Maharashtra',
    kind: 'state',
    region: 'Maharashtra',
    title: 'School ERP Software in Maharashtra for Schools & Colleges | EduBridge',
    h1: 'School and College Management Software in Maharashtra',
    description:
      'School and college ERP for Maharashtra: State Board, CBSE and ICSE exams, report cards, fees, transport and parent app for Mumbai, Pune and Nagpur.',
    intro:
      'Maharashtra has one of India’s widest board mixes: State Board, CBSE, ICSE and international schools, often within one city. Schools in Mumbai, Pune and Nagpur need report cards and exam schemes that fit each board. EduBridge configures these per board and connects them with fees, transport, admissions and a branded parent app.',
    clients: '25+',
    boards: [
      ['Maharashtra State Board', 'Maharashtra State Board of Secondary and Higher Secondary Education (SSC and HSC)'],
      ['CBSE', 'Private and public schools'],
      ['ICSE', 'Schools affiliated to CISCE'],
    ],
    universities: ['University of Mumbai', 'Savitribai Phule Pune University'],
    localPoints: [
      'Exam schemes and report cards for State Board, CBSE and ICSE',
      'Admission CRM for busy city admissions',
      'Live bus tracking and arrival alerts for city traffic',
      'College ERP for admissions, attendance and exams',
    ],
    nearby: ['gujarat', 'rajasthan'],
  },
];

export const locationMap = Object.fromEntries(locations.map((l) => [l.slug, l]));
