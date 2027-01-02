// Fictional content for the sample school websites on /school-website. Loaded only when a visitor reaches the demo.
const p = (n) => `/images/school-website/${n}.webp`;
export const img = { lawn: p('school-campus-lawn'), micro: p('school-science-laboratory-microscope'), chem: p('school-chemistry-laboratory'), exp: p('school-science-experiment'), books: p('school-library-books'), track: p('school-athletics-track'), field: p('school-football-field'), pool: p('school-swimming-pool'), hall: p('school-auditorium'), art: p('school-art-room-paint'), pencils: p('preschool-colour-pencils'), blocks: p('preschool-building-blocks'), robot: p('school-robotics-kit'), music: p('school-music-room'), chess: p('school-chess-club'), maths: p('school-maths-blackboard'), globe: p('school-geography-globe'), trophy: p('school-trophy'), stage: p('school-stage'), garden: p('school-garden-path'), court: p('school-basketball-court') };

export const school = { name: 'Navdhara Public School', motto: 'Learn deeply. Live kindly.', url: 'navdharaschool.example', phone: '+91 00000 00000', mail: 'office@navdharaschool.example', place: 'Sample Road, Demo Nagar' };
export const nav = [['home', 'Home'], ['about', 'About'], ['academics', 'Academics'], ['campus', 'Campus'], ['news', 'News & Events'], ['gallery', 'Gallery'], ['disclosure', 'Disclosure'], ['contact', 'Contact']];
export const slides = [
  { img: null, h: 'A school that knows your child by name.', t: 'Nursery to Class XII, on a green campus with room to grow.', go: 'campus', cta: 'See the campus' },
  { img: img.chem, h: 'Science you can hold in your hands.', t: 'Every child from Class VI works in a laboratory each week.', go: 'academics', cta: 'Explore academics' },
  { img: img.track, h: 'Six lanes, and a place for everyone.', t: 'Sport is part of the timetable, not a reward for finishing work.', go: 'gallery', cta: 'Open the gallery' },
];
export const notices = [
  ['Admission', '12 Jan', 'Registration for 2027–28 is open for Nursery to Class IX'],
  ['Academic', '10 Jan', 'Pre-board timetable for Classes X and XII'],
  ['General', '8 Jan', 'Winter timings continue until 25 January'],
  ['Admission', '6 Jan', 'Campus visits every Saturday from 10 AM to 1 PM'],
  ['Academic', '4 Jan', 'Science exhibition: projects due by 20 January'],
  ['General', '2 Jan', 'Bus route 4 has a new stop at Demo Chowk'],
];
export const principal = { name: 'Dr. Ira Menon', role: 'Principal', look: { skin: '#c98d62', hair: 'bob', color: '#2b211d', shirt: '#f4efe4', tie: '#0f4a3e', blazer: '#0f4a3e', bg: '#dfe9dd', glasses: true, age: 4 }, short: 'Children do their best work where they feel safe enough to ask a silly question. That is the school we try to run every day.', letter: ['Welcome to Navdhara. Parents often ask me what makes a good school. I think you can hear it in the corridor: teachers who know names, and children who are not afraid to speak.', 'We keep classes small in the early years, give science and sport real time, and write to parents before a small worry becomes a large one.', 'Come on a Saturday morning. Walk around, talk to our teachers and let your child try the library chairs.'] };
export const programmes = [
  { k: 'Foundational', c: 'Nursery to Class II', img: img.blocks, t: 'Play, stories and early numbers. No homework on weekends.', x: ['Phonics and story circle', 'Number games', 'Art and clay', 'Outdoor play'] },
  { k: 'Preparatory', c: 'Classes III to V', img: img.globe, t: 'Reading for meaning, simple experiments and a second language.', x: ['Languages', 'Mathematics', 'The world around us', 'Computing'] },
  { k: 'Middle', c: 'Classes VI to VIII', img: img.exp, t: 'Separate science subjects, a weekly laboratory and a skill subject.', x: ['Science laboratory', 'Social science', 'Robotics club', 'Third language'] },
  { k: 'Secondary', c: 'Classes IX to XII', img: img.maths, t: 'Board preparation with time kept for sport, music and debate.', x: ['Science stream', 'Commerce stream', 'Humanities stream', 'Career guidance'] },
];
export const facilities = [
  { n: 'Library', img: img.books, t: 'Open shelves, and one library period a week for every class.' },
  { n: 'Science laboratories', img: img.micro, t: 'Separate rooms for physics, chemistry and biology.' },
  { n: 'Auditorium', img: img.hall, t: 'For assemblies, theatre and annual day.' },
  { n: 'Swimming pool', img: img.pool, t: 'Lessons from Class III, with a lifeguard present.' },
  { n: 'Robotics room', img: img.robot, t: 'Kits, sensors and a wall of half-finished ideas.' },
  { n: 'Art studio', img: img.art, t: 'Paint, print and clay. Aprons provided.' },
];
export const wins = [['Academics', 'Class XII average', '84.6%', 'Board examination, sample year'], ['Sport', 'District athletics', '11 medals', 'Under-14 and under-17'], ['Arts', 'Youth theatre festival', 'Best script', 'A play written by Class IX'], ['Science', 'Regional robotics meet', 'Finalists', 'Two teams from the middle school']];
export const events = [
  ['Academic', '20 Jan', 'Science exhibition', 'Auditorium, 9 AM to 1 PM'],
  ['Festival', '26 Jan', 'Republic Day assembly', 'Main ground, 8 AM'],
  ['Sport', '6 Feb', 'Annual sports day', 'Athletics track, all day'],
  ['Parents', '13 Feb', 'Parent-teacher meeting, Classes I to V', 'Classrooms, by appointment'],
  ['Academic', '22 Feb', 'Annual examinations begin', 'Classes III to IX'],
  ['Festival', '12 Mar', 'Spring music evening', 'Auditorium, 5 PM'],
];
export const photos = [['Campus', img.lawn, 'The palm walk'], ['Sport', img.track, 'Athletics track'], ['Arts', img.stage, 'Stage before annual day'], ['Learning', img.chem, 'Chemistry laboratory'], ['Sport', img.pool, 'Swimming pool'], ['Learning', img.maths, 'Pythagoras, Class VIII'], ['Campus', img.garden, 'Garden path'], ['Arts', img.music, 'Piano in the music room'], ['Sport', img.court, 'Court at sunset'], ['Learning', img.robot, 'Robotics kit'], ['Arts', img.art, 'Art studio'], ['Sport', img.chess, 'Chess club']];
export const disclosureRows = [
  ['General information', [['Name of the school', 'Navdhara Public School'], ['Affiliation number', '0000000 (sample)'], ['Principal', 'Dr. Ira Menon'], ['School email', 'office@navdharaschool.example']]],
  ['Documents and information', [['Affiliation letter', 'Sample PDF'], ['Society registration certificate', 'Sample PDF'], ['Building safety certificate', 'Sample PDF'], ['Fire safety certificate', 'Sample PDF']]],
  ['Results and academics', [['Fee structure', 'Sample PDF'], ['Academic calendar', 'Sample PDF'], ['School management committee', 'Sample PDF'], ['Board result, last three years', 'Sample table']]],
  ['Teaching staff', [['Teachers', '74 (sample)'], ['PGT / TGT / PRT', '18 / 26 / 30 (sample)'], ['Special educator', '1 (sample)'], ['Counsellor', '1 (sample)']]],
  ['School infrastructure', [['Campus area', '16,000 sq m (sample)'], ['Classrooms', '52 (sample)'], ['Laboratories', '7 (sample)'], ['Internet facility', 'Yes']]],
];
export const classes = ['Nursery', 'LKG', 'UKG', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX'];
