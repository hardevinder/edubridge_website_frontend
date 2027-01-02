import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Bell, Clock, FileText, MapPin, Phone, Search } from 'lucide-react';
import Frame from './Frame';
import { Campus, Crest, Ridge } from './Art';
import { img } from '../../data/schoolWebsiteDemo';
import { track } from '../../utils/track';
import c from '../../styles/SchoolConcepts.module.css';

const Pic = ({ src, alt = '', sizes = '(max-width: 700px) 100vw, 700px', className = '' }) => <span className={`${c.pic} ${className}`}><Image src={src} alt={alt} fill sizes={sizes} /></span>;
const Opts = ({ list, on, set, label, className = '' }) => <div role="group" aria-label={label} className={className}>{list.map(([k, t]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => set(k)}>{t}</button>)}</div>;
// Links in a concept say what the finished site would do, instead of doing nothing.
function useSay() { const [m, setM] = useState(''); return [(t) => () => setM(t), <p key="say" role="status" className={c.say} data-on={!!m}>{m && <>{m} <button type="button" onClick={() => setM('')}>Close</button></>}</p>]; }

const board = { Notices: [['12 Jan', 'Registration for 2027–28 opens'], ['9 Jan', 'Winter uniform until 31 January'], ['5 Jan', 'Fee counter timings changed']], Circulars: [['11 Jan', 'Practical examinations, Class XII'], ['7 Jan', 'Transport form for the new session'], ['3 Jan', 'Inter-house quiz: teams and rules']], Results: [['20 Dec', 'Half-yearly results on the portal'], ['18 Dec', 'Olympiad, first round'], ['2 Dec', 'Inter-house debate']] };
function Cbse() {
  const [k, setK] = useState('Notices'); const [say, note] = useSay();
  return <div className={c.cbse}>
    <div className={c.cbseTop}><span>Affiliation No. 0000000 (sample)</span><button type="button" onClick={say('Mandatory public disclosure opens in one step from every page.')}>Mandatory Public Disclosure</button></div>
    <header><Crest a="#6b1524" b="#d8b25a" letter="A" size={62} /><p className={c.cbseName}>Arkavya Senior School</p><p>Scholarship and character</p><nav aria-label="Sample CBSE site">{['The School', 'Academics', 'Admissions', 'Student Life', 'Contact'].map((x) => <button key={x} type="button" onClick={say(`${x} would open here.`)}>{x}</button>)}</nav></header>
    <div className={c.cbseHero}><Campus sky={['#e9d9c2', '#f6ead8', '#fbf6ec']} wall="#e8c9ae" trim="#6b1524" roof="#53101c" leaf="#4a5a34" glass="#4c3a3d" /><div><p>Admissions 2027–28</p><b>A steady school for a changing world.</b><button type="button" onClick={say('The admission form opens, with the class already chosen if the parent came from a class page.')}>Apply for admission</button></div></div>
    <div className={c.cbseCols}>
      <section><h4><Bell size={20} aria-hidden="true" /> Notice board</h4><Opts label="Notice board" list={Object.keys(board).map((x) => [x, x])} on={k} set={setK} className={c.cbseTabs} /><ul aria-live="polite">{board[k].map(([d, t]) => <li key={t}><small>{d}</small>{t}</li>)}</ul></section>
      <section><h4>From the Principal</h4><p className={c.cbseQuote}>“Good habits look ordinary for years. Then one day they look like talent.”</p><p>Mrs. Radhika Sen, Principal</p></section>
      <section><h4>Quick links</h4>{['Fee structure', 'Academic calendar', 'Book list', 'Transfer certificate check'].map((x) => <button key={x} type="button" onClick={say(`${x} would open here.`)}><FileText size={17} aria-hidden="true" /> {x}</button>)}</section>
    </div>{note}
  </div>;
}

const stage = { early: ['Early Years', '3 to 5', 'They ask why. We ask what they think.', img.blocks, ['Play-led mornings', 'Two languages', 'Garden every day']], primary: ['Primary', '6 to 10', 'Questions become projects.', img.globe, ['Inquiry units', 'Swimming', 'Young writers']], middle: ['Middle', '11 to 14', 'Ideas leave the notebook.', img.robot, ['Design and robotics', 'Drama', 'Service projects']], senior: ['Senior', '15 to 18', 'Your subject finds you.', img.chem, ['University guidance', 'Research essay', 'Internships']] };
function International() {
  const [k, setK] = useState('primary'); const [n, age, line, pic, list] = stage[k]; const [say, note] = useSay();
  return <div className={c.intl}>
    <header><b>Meridale<i>International</i></b><span><button type="button" onClick={say('Families book a video call in their own time zone.')}>Talk to us</button><button type="button" className={c.intlMain} onClick={say('The visit form opens with the chosen stage filled in.')}>Plan a visit</button></span></header>
    <div className={c.intlHero}><div><p className={c.intlAge}>Ages {age}</p><p className={c.intlLine} key={line}>{line}</p></div><Pic key={pic} src={pic} alt="" /></div>
    <Opts label="Choose a stage" list={Object.entries(stage).map(([id, x]) => [id, <span key={id}><b>{x[0]}</b>{x[1]} years</span>])} on={k} set={setK} className={c.intlTabs} />
    <div className={c.intlList} aria-live="polite"><p>In {n}</p><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>{note}
  </div>;
}

const day = [[5, 'Before sunrise', 'A bell, a jumper and a cup of warm milk.'], [6.5, 'Morning run', 'Round the lower field. House captains lead.'], [8.5, 'First lesson', 'Mountains in the window, mathematics on the board.'], [13, 'Lunch in the dining hall', 'Everyone at one sitting, teachers too.'], [16, 'Games', 'Football, climbing or the pottery shed.'], [18.5, 'Prep', 'Two quiet hours. Tutors walk the room.'], [20, 'Call home', 'Each house has its evening slot for families.'], [21.5, 'Lights down', 'Someone is always telling one more story.']];
function Boarding() {
  const [t, setT] = useState(18.5); const now = [...day].reverse().find((x) => t >= x[0]); const clock = `${Math.floor(t)}:${t % 1 ? '30' : '00'}`.padStart(5, '0'); const [say, note] = useSay();
  return <div className={c.board}><Ridge t={t} />
    <header><b>Deodar Ridge</b><nav aria-label="Sample boarding school site">{['Houses', 'Learning', 'Pastoral care', 'Joining'].map((x) => <button key={x} type="button" onClick={say(`${x} would open here.`)}>{x}</button>)}</nav></header>
    <div className={c.boardText}><p>{clock}</p><p className={c.boardHead}>{now[1]}</p><p aria-live="polite">{now[2]}</p></div>
    <div className={c.boardDial}><label htmlFor="ridge-day">Move through a day at Deodar Ridge</label><input id="ridge-day" type="range" min="5" max="22" step="0.5" value={t} aria-valuetext={`${clock}, ${now[1]}`} onChange={(e) => setT(+e.target.value)} /><div aria-hidden="true"><span>5 AM</span><span>Noon</span><span>10 PM</span></div><button type="button" onClick={say('Parents choose a weekend, and the school confirms the stay.')}>Spend a weekend with us <ArrowRight size={17} aria-hidden="true" /></button></div>{note}
  </div>;
}

const play = { build: ['Build', '#ff6b4a', 'Towers fall. That is the best part.', img.blocks, 'Blocks, balance and taking turns'], draw: ['Draw', '#2f7de1', 'The sky can be any colour.', img.pencils, 'Colour, grip and big ideas'], dig: ['Dig', '#1f9d68', 'Mud is allowed here.', img.garden, 'Plants, worms and wellies'], sing: ['Sing', '#8a55d7', 'Loud is a skill too.', img.music, 'Songs, rhythm and listening'] };
function Preschool() {
  const [k, setK] = useState('draw'); const [, col, line, pic, sub] = play[k]; const [say, note] = useSay();
  return <div className={c.pom} style={{ '--c': col }}>
    <header><b><i aria-hidden="true" />Pompom House</b><button type="button" onClick={say('Three taps: pick a morning, leave a number, done.')}>Come and play</button></header>
    <div className={c.pomHero}><div><p className={c.pomLine} key={line}>{line}</p><p>Playgroup, Nursery and KG. Ages 2 to 6.</p></div><div className={c.pomPic} key={pic}><Pic src={pic} sizes="(max-width: 700px) 80vw, 460px" /></div></div>
    <p className={c.pomAsk}>What shall we do today?</p>
    <Opts label="Choose an activity" list={Object.entries(play).map(([id, x]) => [id, <span key={id} style={{ '--b': x[1] }}>{x[0]}</span>])} on={k} set={setK} className={c.pomBlocks} />
    <p className={c.pomSub} aria-live="polite">{sub}</p>{note}
  </div>;
}

const streams = { Science: [['Physics', 'Chemistry', 'Mathematics or Biology', 'English', 'Computer Science'], ['Engineering', 'Medicine', 'Research', 'Design'], img.micro, 'Two laboratory sessions a week'], Commerce: [['Accountancy', 'Business Studies', 'Economics', 'English', 'Applied Mathematics'], ['Chartered accountancy', 'Management', 'Banking', 'Law'], img.chess, 'A student-run company, with real minutes'], Humanities: [['History', 'Political Science', 'Psychology', 'English', 'Economics'], ['Law', 'Civil services', 'Journalism', 'Social work'], img.books, 'One long essay, defended aloud'] };
function Senior() {
  const [k, setK] = useState('Science'); const [sub, lead, pic, x] = streams[k]; const [say, note] = useSay();
  return <div className={c.sen}>
    <header><b>Ekatva</b><span>Senior Secondary, Classes IX to XII</span><button type="button" onClick={say('Registration asks for the stream first, then the Class X result when it is out.')}>Register for Class XI</button></header>
    <p className={c.senHead}>After Class X, I choose</p>
    <Opts label="Choose a stream" list={Object.keys(streams).map((s) => [s, s])} on={k} set={setK} className={c.senTabs} />
    <div className={c.senGrid} aria-live="polite"><section><h4>Subjects</h4><ol>{sub.map((s) => <li key={s}>{s}</li>)}</ol></section><Pic key={pic} src={pic} alt="" /><section><h4>Where it can lead</h4><ul>{lead.map((s) => <li key={s}>{s}</li>)}</ul><p>{x}</p></section></div>{note}
  </div>;
}

const campuses = [['North Campus', 'Green Sector', 'Nursery to XII', 12, '#1d4ed8', 92, 76], ['Lakeside', 'Lake Road', 'Nursery to V', 5, '#0f766e', 300, 128], ['City Campus', 'Old Town', 'VI to XII', 12, '#b91c1c', 196, 214], ['Saanvira Early Years', 'Green Sector', 'Nursery to KG', 0, '#a16207', 392, 232]];
const fits = { all: () => true, early: (x) => !x[2].startsWith('VI'), primary: (x) => x[3] >= 5 && !x[2].startsWith('VI'), senior: (x) => x[3] === 12 };
function Group() {
  const [f, setF] = useState('all'); const [on, setOn] = useState(0); const list = campuses.filter(fits[f]); const cur = list.includes(campuses[on]) ? campuses[on] : list[0]; const [say, note] = useSay();
  return <div className={c.grp} style={{ '--c': cur[4] }}>
    <header><b>Saanvira Schools</b><span>Four campuses. One promise.</span></header>
    <div className={c.grpTop}><p className={c.grpHead}>Find your campus</p><label><Search size={18} aria-hidden="true" /><span>My child is going into</span><select value={f} onChange={(e) => setF(e.target.value)}><option value="all">any class</option><option value="early">Nursery or KG</option><option value="primary">Class I to V</option><option value="senior">Class VI to XII</option></select></label></div>
    <div className={c.grpCols}>
      <svg viewBox="0 0 480 300" aria-hidden="true"><rect width="480" height="300" fill="#e9eef3" /><path d="M250 -10 C240 70 330 90 370 150 C400 200 360 250 380 310 H490 V-10Z" fill="#c9dfea" /><path d="M-10 120 L490 180 M150 -10 L240 310 M-10 250 L300 130" stroke="#fff" strokeWidth="13" fill="none" />{campuses.map((x) => { const ok = list.includes(x); const sel = x === cur; return <g key={x[0]} transform={`translate(${x[5]} ${x[6]}) scale(${sel ? 1.5 : 1})`} opacity={ok ? 1 : 0.25}><path d="M0 0 C-16 -18 -15 -38 0 -38 C15 -38 16 -18 0 0Z" fill={x[4]} /><circle cy="-25" r="6" fill="#fff" /></g>; })}</svg>
      <ul>{list.map((x) => <li key={x[0]}><button type="button" aria-pressed={x === cur} onClick={() => setOn(campuses.indexOf(x))} style={{ '--c': x[4] }}><b>{x[0]}</b><span>{x[1]}, {x[2]}</span></button></li>)}</ul>
    </div>
    <div className={c.grpCard} aria-live="polite"><p><b>{cur[0]}</b><MapPin size={17} aria-hidden="true" /> {cur[1]}</p><p><Phone size={17} aria-hidden="true" /> +91 00000 00000</p><p><Clock size={17} aria-hidden="true" /> Visits on Saturday</p><button type="button" onClick={say(`The visitor moves to ${cur[0]}’s own website, with its own notices and staff.`)}>Open campus website <ArrowRight size={17} aria-hidden="true" /></button></div>{note}
  </div>;
}

const sites = { cbse: [Cbse, 'arkavya.example'], international: [International, 'meridale.example'], boarding: [Boarding, 'deodarridge.example'], preschool: [Preschool, 'pompomhouse.example'], senior: [Senior, 'ekatva.example'], group: [Group, 'saanvira.example'] };
export default function ConceptSites({ id, name }) {
  const [Site, url] = sites[id];
  return <Frame url={url} label={`Working concept: ${name}`} onDevice={(x) => track('sw_concept', { concept: id, device: x })}><div key={id} className={c.site} tabIndex={0} role="region" aria-label={`${name} concept, scrollable`}><Site /></div></Frame>;
}
