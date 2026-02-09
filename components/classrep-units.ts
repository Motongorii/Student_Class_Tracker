// Interfaces for Class Rep flows
// Generated from 2026 School of Engineering and Technology timetable

export type Year = 1 | 2 | 3 | 4;
export type Program =
  | 'BSc Computer Science'
  | 'BSc Information Technology'
  | 'BSc Cloud Computing';

export interface Unit {
  code: string;
  name: string;
  lecturer?: string;
}

export interface YearUnits {
  year: Year;
  program: Program;
  units: Unit[];
}

export const classRepUnits: YearUnits[] = [
  // BSc Computer Science
  {
    year: 1,
    program: 'BSc Computer Science',
    units: [
      { code: 'SIT122', name: 'Structured Programming' },
      { code: 'UCU 103', name: 'Introduction to Critical and Creative Thinking' },
      { code: 'SCS120', name: 'Introduction to Operating System' },
      { code: 'SIT170', name: 'Introduction to Data Comm & Networking' },
      { code: 'SCS123', name: 'OOAD' },
      { code: 'SMA104', name: 'Calculus 1' },
      { code: 'SCO109', name: 'Linear Algebra for Comp Scie' },
    ],
  },
  {
    year: 2,
    program: 'BSc Computer Science',
    units: [
      { code: 'SCS220', name: 'Computer Organization and Arch' },
      { code: 'SCS222', name: 'Web Design and Development' },
      { code: 'SCS226', name: 'Internal Attachment' },
      { code: 'SCS225', name: 'Human Centred Computing' },
      { code: 'SCS221', name: 'Assembly Language and Programming' },
      { code: 'SIT226', name: 'Logic Programming' },
      { code: 'SCS223/SCO213', name: 'Numerical Analysis for Comp Scie' },
      { code: 'SCS224', name: 'Artificial Intelligence' },
    ],
  },
  {
    year: 3,
    program: 'BSc Computer Science',
    units: [
      { code: 'SCO301', name: 'Compiler Construction' },
      { code: 'SCO311', name: 'Electronic Commerce' },
      { code: 'SCO307', name: 'Human Computer Interface' },
      { code: 'SCO303', name: 'Simulation and Modelling' },
      { code: 'SCO305', name: 'Computer Graphics' },
      { code: 'SCO309', name: 'Research Methods' },
    ],
  },
  {
    year: 4,
    program: 'BSc Computer Science',
    units: [
      { code: 'SCO415', name: 'Data Warehouse and Data Mining' },
      { code: 'SCO409', name: 'Natural Language Processing' },
      { code: 'SCO419', name: 'Enterprise Resource Planning' },
      { code: 'SCO405', name: 'Compression Techniques' },
      { code: 'SCO417', name: 'Geographic Information System' },
      { code: 'SCO413', name: 'Robotics' },
      { code: 'SCO411', name: 'Neural Networks' },
      { code: 'SCO401', name: 'Network Management' },
      { code: 'SCO414', name: 'Multimedia Technologies' },
      { code: 'SCO423', name: 'Information System Auditing' },
      { code: 'SCO421', name: 'Decision Support Systems' },
      { code: 'SCO403', name: 'Network Applications' },
    ],
  },
  // BSc Information Technology
  {
    year: 1,
    program: 'BSc Information Technology',
    units: [
      { code: 'SIT160', name: 'Information Systems' },
      { code: 'SIT181', name: 'Logic for IT' },
      { code: 'UCU 103', name: 'Introduction to Critical and Creative Thinking' },
      { code: 'SIT170', name: 'Data Communication' },
      { code: 'SIT121', name: 'Operating Systems' },
      { code: 'SIT191', name: 'Probability and Statistics' },
      { code: 'SIT122', name: 'Structured Programming' },
      { code: 'SIT192', name: 'Calculus for IT' },
    ],
  },
  {
    year: 2,
    program: 'BSc Information Technology',
    units: [
      { code: 'SIT225', name: 'Web Application Development' },
      { code: 'SIT264', name: 'Unified Modelling Language' },
      { code: 'SIT241', name: 'Foundations of AI' },
      { code: 'SIT226', name: 'Logic Programming' },
      { code: 'SIT293', name: 'Internal Attachement' },
      { code: 'SIT283', name: 'Entrepreneurship and Business Management' },
      { code: 'SIT230', name: 'Computer and Information Security' },
      { code: 'SIT240', name: 'Multimedia Technologies' },
    ],
  },
  {
    year: 3,
    program: 'BSc Information Technology',
    units: [
      { code: 'SIT351', name: 'Database Implementation' },
      { code: 'SIT293', name: 'Internal Attachement' },
      { code: 'SIT366', name: 'System Development' },
      { code: 'SIT395', name: 'Research Methodology in IT' },
      { code: 'SIT385', name: 'System Administration' },
      { code: 'SIT311', name: 'Computer Architecture' },
      { code: 'SIT343', name: 'Computer Graphical Systems' },
      { code: 'SIT374', name: 'Distributed Systems' },
    ],
  },
  {
    year: 4,
    program: 'BSc Information Technology',
    units: [
      { code: 'SIT452', name: 'Data Warehouse and Data Mining' },
      { code: 'SIT468', name: 'Software Testing and Quality Assurance' },
      { code: 'SIT476', name: 'Wireless and Mobile Computing' },
      { code: 'SIT469', name: 'Software Architecture' },
      { code: 'SIT445', name: 'Decision Support Systems' },
    ],
  },
  // BSc Cloud Computing
  {
    year: 1,
    program: 'BSc Cloud Computing',
    units: [
      { code: 'SCC150', name: 'Data Storage' },
      { code: 'SIT160', name: 'Information Systems' },
      { code: 'SIT192', name: 'Calculus for IT' },
      { code: 'SCC110', name: 'Cloud Computing Technology' },
      { code: 'SCC130', name: 'Cyber Security' },
      { code: 'SIT121', name: 'Python Programming' },
      { code: 'SIT112', name: 'Introduction to Digital Electronics' },
      { code: 'SCC120', name: 'Network Operating Systems' },
    ],
  },
  {
    year: 2,
    program: 'BSc Cloud Computing',
    units: [
      { code: 'SCC230', name: 'Network Security Concepts' },
      { code: 'SCO202', name: 'Event Driven Programming' },
      { code: 'SCC241', name: 'Enterprise Network Planning and Administration' },
      { code: 'SIT240', name: 'Desktop Cloud Technology Application' },
      { code: 'SCO205', name: 'Foundations of Artificial Intelligence' },
      { code: 'SCC220', name: 'Cloud OS Application Technology' },
      { code: 'SIT283', name: 'Entrepreneurship and Business Management' },
    ],
  },
  {
    year: 3,
    program: 'BSc Cloud Computing',
    units: [
      { code: 'SCC363', name: 'Routing and Switching Protocols' },
      { code: 'SCC362', name: 'Server Technology and Application' },
      { code: 'SIT321', name: 'Embedded Systems and Design' },
      { code: 'SCC330', name: 'Building a Secure Network Architecture' },
      { code: 'SCC351', name: 'Big Data Principles and Applications' },
      { code: 'SCC331', name: 'Virtualization' },
    ],
  },
  {
    year: 4,
    program: 'BSc Cloud Computing',
    units: [
      { code: 'SCC480', name: 'Data Visualization' },
      { code: 'SCC432', name: 'Data Recovery' },
      { code: 'SCC460', name: 'Applied Cyber Security' },
      { code: 'SCC471', name: 'Cloud Services Management' },
      { code: 'SCC442', name: 'Cloud Computing Applications' },
    ],
  },
];
