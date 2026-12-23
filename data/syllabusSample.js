// Sample units written for the planning demo. They are not a copy of any board's syllabus.
// [title, periods, topics[], objective]
const u = (rows) => rows.map(([title, periods, topics, goal]) => ({ title, periods, topics, goal }));
export const subjects = [
  { id: 'sci8', cls: 'Class 8', name: 'Science', teacher: 'Ms. Rao', units: u([
    ['Crop production', 10, ['Preparing soil', 'Sowing and irrigation', 'Protecting and storing crops'], 'Explain the steps from soil to stored grain'],
    ['Microorganisms', 10, ['Types of microorganisms', 'Useful microorganisms', 'Disease and prevention'], 'Give examples of helpful and harmful microorganisms'],
    ['Metals and materials', 11, ['Physical properties', 'Reactions with air and water', 'Choosing a material'], 'Choose a material for a use and give a reason'],
    ['Photosynthesis', 9, ['What a leaf needs', 'The word equation', 'Testing a leaf for starch'], 'Write the word equation and explain each part'],
    ['Combustion and flame', 9, ['Conditions for burning', 'Zones of a flame', 'Fuels and fire safety'], 'Explain how removing one condition stops a fire'],
    ['Force and pressure', 12, ['Effects of force', 'Types of force', 'Pressure in solids and liquids'], 'Calculate pressure from force and area'],
    ['Sound', 10, ['How sound is made', 'Pitch and loudness', 'Noise and hearing'], 'Relate vibration to pitch and loudness'],
    ['Light', 11, ['Reflection', 'Multiple images', 'The human eye'], 'Draw a ray diagram for a plane mirror'],
  ]) },
  { id: 'mat10', cls: 'Class 10', name: 'Mathematics', teacher: 'Mr. Arora', units: u([
    ['Real numbers', 9, ['Prime factorisation', 'HCF and LCM', 'Irrational numbers'], 'Prove that a given root is irrational'],
    ['Polynomials', 8, ['Zeroes and graphs', 'Zeroes and coefficients'], 'Relate zeroes to coefficients'],
    ['Pairs of linear equations', 14, ['Graphical method', 'Substitution and elimination', 'Word problems'], 'Form and solve a pair of equations from a situation'],
    ['Quadratic equations', 14, ['Factorisation', 'Quadratic formula', 'Nature of roots'], 'Choose a method and solve a quadratic equation'],
    ['Arithmetic progressions', 11, ['The nth term', 'Sum of n terms', 'Applications'], 'Find a term and a sum in a real problem'],
    ['Triangles', 14, ['Similar figures', 'Tests for similarity', 'Proof practice'], 'Prove two triangles similar with reasons'],
    ['Trigonometry', 16, ['Ratios', 'Standard angles', 'Heights and distances'], 'Find a height using an angle of elevation'],
    ['Statistics and probability', 13, ['Mean of grouped data', 'Median and mode', 'Simple probability'], 'Compare averages and calculate a probability'],
  ]) },
  { id: 'acc12', cls: 'Class 12', name: 'Accountancy', teacher: 'Ms. Kaur', units: u([
    ['Partnership basics', 16, ['Partnership deed', 'Profit appropriation', 'Capital accounts'], 'Prepare a profit appropriation account'],
    ['Goodwill', 10, ['Meaning and factors', 'Average profit method', 'Super profit method'], 'Value goodwill by two methods'],
    ['Change in profit ratio', 11, ['Sacrifice and gain', 'Revaluation', 'Reserves'], 'Record the adjustments when a ratio changes'],
    ['Admission of a partner', 17, ['New ratio', 'Goodwill entries', 'Balance sheet'], 'Prepare accounts on the admission of a partner'],
    ['Retirement and death', 15, ['Gaining ratio', 'Settlement', 'Executor’s account'], 'Settle the account of a leaving partner'],
    ['Share capital', 18, ['Issue of shares', 'Calls in arrears', 'Forfeiture and reissue'], 'Pass entries from issue to reissue'],
    ['Financial statement analysis', 14, ['Comparative statements', 'Common-size statements', 'Ratios'], 'Interpret a business using ratios'],
    ['Cash flow statement', 14, ['Operating activities', 'Investing and financing', 'Full statement'], 'Prepare a cash flow statement'],
  ]) },
  { id: 'bst12', cls: 'Class 12', name: 'Business Studies', teacher: 'Mr. Iqbal', units: u([
    ['Nature of management', 10, ['Meaning and importance', 'Levels', 'Coordination'], 'Explain what managers do at each level'],
    ['Principles of management', 12, ['Fayol’s principles', 'Scientific management', 'Case practice'], 'Identify the principle used in a case'],
    ['Business environment', 8, ['Features', 'Dimensions', 'Effects of change'], 'Link a change to its effect on business'],
    ['Planning', 9, ['Features and limits', 'Planning process', 'Types of plans'], 'Put the steps of planning in order'],
    ['Organising', 13, ['Process', 'Structures', 'Delegation and decentralisation'], 'Choose a structure for a business'],
    ['Staffing', 12, ['Recruitment', 'Selection', 'Training'], 'Compare sources of recruitment'],
    ['Directing', 14, ['Leadership', 'Motivation', 'Communication'], 'Suggest ways to motivate a team'],
    ['Marketing', 17, ['Marketing mix', 'Pricing and place', 'Promotion'], 'Build a simple marketing mix'],
  ]) },
  { id: 'eco12', cls: 'Class 12', name: 'Economics', teacher: 'Ms. Thomas', units: u([
    ['National income', 18, ['Circular flow', 'Methods of measurement', 'Real and nominal GDP'], 'Calculate national income by one method'],
    ['Money and banking', 11, ['Functions of money', 'Credit creation', 'Central bank'], 'Explain how banks create credit'],
    ['Income and employment', 15, ['Aggregate demand', 'Multiplier', 'Excess and deficient demand'], 'Find equilibrium income from data'],
    ['Government budget', 9, ['Receipts', 'Expenditure', 'Deficits'], 'Calculate and compare deficits'],
    ['Balance of payments', 10, ['Current and capital accounts', 'Exchange rates'], 'Classify entries in the balance of payments'],
    ['Economy before reforms', 11, ['Economy in 1947', 'Planning goals', 'Sector policies'], 'Describe the aims of early planning'],
    ['Reforms since 1991', 9, ['Liberalisation', 'Privatisation', 'Globalisation'], 'Weigh the effects of the reforms'],
    ['Development challenges', 15, ['Human capital', 'Rural development', 'Employment and environment'], 'Use data to support a policy view'],
  ]) },
];

// ---- Progress sample, end of August. Unit = [title, planned month, status] ----
// done, sheet (worksheet needed), test (test needed), marks (evaluation pending), again (needs reinforcement), part (in progress), none
const r = (cls, subject, teacher, units) => ({ id: `${cls}-${subject}`, cls, subject, teacher, units });
export const progress = [
  r('Class 8', 'Science', 'Ms. Rao', [['Crop production', 'Apr', 'done'], ['Microorganisms', 'May', 'done'], ['Metals and materials', 'Jul', 'done'], ['Photosynthesis', 'Aug', 'marks'], ['Combustion and flame', 'Oct', 'none'], ['Force and pressure', 'Nov', 'none'], ['Sound', 'Dec', 'none'], ['Light', 'Jan', 'none']]),
  r('Class 8', 'Mathematics', 'Mr. Sethi', [['Rational numbers', 'Apr', 'done'], ['Linear equations', 'May', 'done'], ['Quadrilaterals', 'Jul', 'again'], ['Data handling', 'Aug', 'part'], ['Squares and roots', 'Oct', 'none'], ['Algebraic expressions', 'Nov', 'none'], ['Mensuration', 'Dec', 'none'], ['Graphs', 'Jan', 'none']]),
  r('Class 8', 'English', 'Ms. Dsouza', [['Short stories', 'Apr', 'done'], ['Letter writing', 'May', 'done'], ['Poetry', 'Jul', 'done'], ['Tenses', 'Aug', 'done'], ['Reports', 'Oct', 'sheet'], ['Drama', 'Nov', 'none'], ['Reported speech', 'Dec', 'none'], ['Essay writing', 'Jan', 'none']]),
  r('Class 10', 'Mathematics', 'Mr. Arora', [['Real numbers', 'Apr', 'done'], ['Polynomials', 'Apr', 'done'], ['Linear equations', 'May', 'done'], ['Quadratic equations', 'Jul', 'done'], ['Arithmetic progressions', 'Aug', 'test'], ['Triangles', 'Oct', 'none'], ['Trigonometry', 'Nov', 'none'], ['Statistics', 'Dec', 'none']]),
  r('Class 10', 'Science', 'Ms. Bedi', [['Chemical reactions', 'Apr', 'done'], ['Acids and bases', 'May', 'done'], ['Life processes', 'Jul', 'part'], ['Electricity', 'Aug', 'none'], ['Metals', 'Oct', 'none'], ['Reproduction', 'Nov', 'none'], ['Light', 'Dec', 'none'], ['Our environment', 'Jan', 'none']]),
  r('Class 10', 'Social Science', 'Mr. Khan', [['Resources', 'Apr', 'done'], ['Power sharing', 'May', 'done'], ['Nationalism', 'Jul', 'done'], ['Agriculture', 'Aug', 'sheet'], ['Sectors of the economy', 'Oct', 'none'], ['Political parties', 'Nov', 'none'], ['Industries', 'Dec', 'none'], ['Consumer rights', 'Jan', 'none']]),
  r('Class 12', 'Business Studies', 'Mr. Iqbal', [['Nature of management', 'Apr', 'done'], ['Principles of management', 'May', 'done'], ['Business environment', 'Jul', 'done'], ['Planning', 'Aug', 'done'], ['Organising', 'Oct', 'part'], ['Staffing', 'Nov', 'none'], ['Directing', 'Dec', 'none'], ['Marketing', 'Jan', 'none']]),
  r('Class 12', 'Economics', 'Ms. Thomas', [['National income', 'Apr', 'done'], ['Money and banking', 'May', 'again'], ['Income and employment', 'Jul', 'marks'], ['Government budget', 'Aug', 'none'], ['Balance of payments', 'Oct', 'none'], ['Before reforms', 'Nov', 'none'], ['Reforms since 1991', 'Dec', 'none'], ['Development challenges', 'Jan', 'none']]),
];
export const taught = (s) => !['none', 'part'].includes(s); // the lesson plan is marked completed
