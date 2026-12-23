const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  name: 'Shivalika Saini',
  shortName: 'Shivalika',
  initials: 'SS',
  headline: "Hello, I'm Shivalika Saini",
  tagline: 'MBA Student · Data Science & AI · Aspiring Data Analyst · Technology Enthusiast',
  heroIntro:
    'I am an MBA student specializing in Data Science and Artificial Intelligence at Lovely Professional University, with a background in Computer Applications and Full-Stack Web Development. I am passionate about using technology, data analytics, and AI to solve business problems and create meaningful solutions.',
  aboutParagraphs: [
    'I am currently pursuing an MBA in Data Science and AI at Lovely Professional University. I completed my Bachelor of Computer Applications from S.M.D.R.S.D. College, where I developed a strong foundation in programming and web development.',
    'I enjoy exploring emerging technologies, developing practical projects, analysing data, and understanding how technology can improve business decisions.',
    'My interests include Artificial Intelligence, Data Science, Business Analytics, Web Development, and Research.',
  ],
  location: 'Phagwara & Pathankot, Punjab',
  email: 'shivalika235saini@gmail.com',
  phone: '+91 6239250845',
  phoneHref: 'tel:+916239250845',
  linkedin: 'https://linkedin.com/in/shivalika-saini-621982394',
  github: 'https://github.com/shivalika235sainii',
  cvUrl: assetUrl('/assets/aistudio/Shivalika_Saini_CV__4_a8e1a5ce.pdf'),
  cvDownloadName: 'Shivalika_Saini_CV.pdf',
  photoUrl: assetUrl('/assets/images/shivalika-profile.jpg'),
};

export const HERO_STATS = [
  {
    value: 'MBA',
    label: 'Data Science & AI · LPU',
  },
  {
    value: '8.20',
    label: 'BCA CGPA · S.M.D.R.S.D.',
  },
  {
    value: '94.60%',
    label: 'Intermediate · State Board',
  },
  {
    value: '3+',
    label: 'Featured Projects & Venture',
  },
];

export interface SkillItem {
  name: string;
  context: string;
}

export const PROGRAMMING_SKILLS: SkillItem[] = [
  { name: 'Python', context: 'Data analysis & scripting' },
  { name: 'HTML', context: 'Semantic web markup' },
  { name: 'CSS', context: 'Responsive layouts & styling' },
  { name: 'JavaScript', context: 'Interactive front-end logic' },
  { name: 'Node.js', context: 'Server-side runtime' },
  { name: 'Express.js', context: 'REST API & web server' },
  { name: 'React.js', context: 'Component-driven UI' },
  { name: 'Angular', context: 'Structured SPA architecture' },
  { name: 'MongoDB', context: 'Document database modeling' },
  { name: 'SQL', context: 'Relational queries & schemas' },
];

export const PLATFORM_SKILLS: SkillItem[] = [
  { name: 'MS Excel', context: 'Spreadsheets & data formulas' },
  { name: 'MS Word', context: 'Reports & documentation' },
  { name: 'PowerPoint', context: 'Executive presentations' },
  { name: 'Google Sheets', context: 'Collaborative analysis' },
  { name: 'Canva', context: 'Visual design & decks' },
  { name: 'Git', context: 'Version control workflows' },
  { name: 'GitHub', context: 'Code hosting & collaboration' },
];

export interface ProjectScreenshot {
  url: string;
  title: string;
  caption: string;
  alt: string;
}

export const WANDERLUST_SCREENSHOTS: ProjectScreenshot[] = [
  {
    url: assetUrl('/assets/aistudio/Screenshot_2026-03-31_142021_af4a9b4d.png'),
    title: 'Explore Listings',
    caption:
      'Main homepage featuring search bar, category filters, tax display toggle, user auth links, and property cards.',
    alt: 'Wanderlust travel booking homepage showing search bar, categories, and four featured stay listings',
  },
  {
    url: assetUrl('/assets/aistudio/Screenshot_2026-12-22_224921_6c6b0dfd.png'),
    title: 'Beachfront Card',
    caption:
      'Property listing card view highlighting Trending status, category tag, and nightly pricing in INR.',
    alt: 'Wanderlust listing card for Cozy Beachfront Cottage priced at 1,500 rupees per night',
  },
  {
    url: assetUrl('/assets/aistudio/Screenshot_2026-12-22_224945_645db994.png'),
    title: 'Mountain Retreat',
    caption:
      'Property card detail for Mountain Retreat featuring Rooms category and nightly pricing.',
    alt: 'Wanderlust listing card for Mountain Retreat priced at 6,000 rupees per night',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'fullstack' | 'interactive' | 'venture';
  categoryLabel: string;
  duration: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wanderlust',
    index: '01',
    title: 'Wanderlust – Travel Booking Website',
    subtitle: 'Full-Stack Web Application',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Development',
    duration: 'January 2026',
    description:
      'Developed a full-stack travel booking website featuring user authentication, property listings, wishlist management, and booking functionality with database integration.',
    features: [
      'User registration and login authentication flow',
      'Property management and structured travel listings',
      'Wishlist functionality for saving preferred stays',
      'End-to-end booking management workflow',
      'Backend integration with relational and document databases',
    ],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Angular',
      'Node.js',
      'Express.js',
      'MongoDB',
      'SQL',
    ],
    githubUrl: PROFILE.github,
  },
  {
    id: 'simon-says',
    index: '02',
    title: 'Simon Says – Memory-Based Game',
    subtitle: 'Interactive Front-End Project',
    category: 'interactive',
    categoryLabel: 'Interactive Game',
    duration: 'October 2025',
    description:
      'Developed an interactive memory-based game where users repeat sequences of colours, combining clean visual feedback with an accessible, engaging interface.',
    features: [
      'Interactive game interface with clear visual tiles',
      'Colour sequence memory challenge with progressive rounds',
      'User-friendly visual design built with HTML and CSS',
    ],
    technologies: ['HTML', 'CSS'],
    githubUrl: PROFILE.github,
  },
];

export const VENTURE_EXPERIENCE = {
  id: 'aura-unlimited',
  brand: 'Aura Unlimited – LPU',
  role: 'Chief Operating Officer (COO)',
  duration: 'September 2026 – October 2026',
  summary:
    'Served as Chief Operating Officer of an oversized streetwear brand venture at Lovely Professional University, overseeing operations, unit sales, and financial outcomes.',
  metrics: [
    { value: '56', label: 'T-Shirts Sold', note: 'Total units moved during campaign' },
    { value: '₹34,698', label: 'Revenue Generated', note: 'Gross sales across orders' },
    { value: '₹18,358', label: 'Net Profit Achieved', note: '52.9% operating profit margin' },
  ],
  highlights: [
    'Directed day-to-day operations for an oversized streetwear apparel venture at LPU.',
    'Coordinated sales execution resulting in 56 T-shirts sold within a two-month operating window.',
    'Tracked revenue and cost structure to deliver ₹18,358 profit on ₹34,698 total revenue.',
  ],
};

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  organization: string;
  date: string;
  credentialNote: string;
  credentialId?: string;
  imageUrl: string;
  imageAlt: string;
  focusAreas: string[];
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'skill-india',
    index: '01',
    title: 'IT Coordinator in School',
    organization: 'Skill India (NSQF Level 4), ESSCI',
    date: 'November 2023',
    credentialNote:
      'National Skills Qualifications Framework Level 4 assessment (ELE/Q4701), issued via TBL Education (I) Pvt Ltd, Pathankot Centre.',
    credentialId: 'PRHBTUED762WP1SH · Issued 03/11/2023',
    imageUrl: assetUrl('/assets/aistudio/Skill_India_certificate_605ac736.jpeg'),
    imageAlt:
      'Skill India NSQF Level 4 certificate awarded to Shivalika Saini for IT Coordinator in School by ESSCI',
    focusAreas: [
      'IT infrastructure coordination (ELE/Q4701)',
      'Digital workflow administration',
      'Skill India & ESSCI competency assessment',
    ],
  },
  {
    id: 'apna-college',
    index: '02',
    title: 'Full Stack Web Development (Delta)',
    organization: 'Apna College',
    date: 'June 2025 – August 2026',
    credentialNote:
      'Certificate of Completion for Delta (Full Stack Web Development), signed by Co-Founder Shradha Khapra.',
    credentialId: 'ID: 6b02fbc4963453c8aa03ebb5',
    imageUrl: assetUrl('/assets/aistudio/Screenshot_2026-12-22_224023_72dca6ea.png'),
    imageAlt:
      'Apna College Delta Full Stack Web Development certificate of completion awarded to Shivalika Saini',
    focusAreas: [
      'HTML, CSS, JavaScript & React',
      'Node.js & Express.js backends',
      'MongoDB & SQL integration',
    ],
  },
  {
    id: 'new-gen-ai',
    index: '03',
    title: 'NewGen AI: Future-Ready Skills for Emerging Professionals',
    organization: 'Lovely Professional University (LPU)',
    date: 'September 2026 – October 2026',
    credentialNote:
      'Certificate of Merit from Centre for Professional Enhancement, Mittal School of Business · Grade A (held 01-09-2026 to 15-10-2026).',
    credentialId: 'Cert. No. 518630 · Issued 25-11-2026',
    imageUrl: assetUrl('/assets/aistudio/Screenshot_2026-12-22_224504_8b719544.png'),
    imageAlt:
      'Lovely Professional University Certificate of Merit awarded to Shivalika Saini for NewGen AI course with Grade A',
    focusAreas: [
      'Emerging AI workflows',
      'Analytical problem solving',
      'Grade A · Centre for Professional Enhancement',
    ],
  },
  {
    id: 'python-linkedin',
    index: '04',
    title: 'Complete Guide to Python for Data Engineering',
    organization: 'LinkedIn Learning',
    date: 'December 15, 2026',
    credentialNote:
      'From Beginner to Advanced · 5 hours 31 minutes covering Python (Programming Language) and Data Engineering.',
    credentialId: 'ID: f54145cd12a6fde6a5e2734946b938ad335fb0478f258f8e49c4fbaa1531da92',
    imageUrl: assetUrl('/assets/aistudio/Screenshot_2026-12-22_224058_01e85228.png'),
    imageAlt:
      'LinkedIn Learning completion certificate for Complete Guide to Python for Data Engineering awarded to Shivalika Saini',
    focusAreas: [
      'Python syntax & data structures',
      'Data Engineering foundations',
      'Beginner to advanced workflows (5h 31m)',
    ],
  },
];

export const RESEARCH_PAPER = {
  title: "Operational Excellence Through Nestlé's Embedded Values",
  journal: 'Journal of Emerging Technologies and Innovative Research (JETIR)',
  shortJournal: 'JETIR',
  duration: 'June – October 2026',
  publishedDate: 'October 5, 2026',
  volumeIssue: 'Volume 13, Issue 10',
  issn: '2349-5162',
  paperId: 'JETIR2610004',
  registrationId: '586587',
  journalNo: '63975',
  impactFactor: '7.95',
  paperUrl: 'http://www.jetir.org/view?paper=JETIR2610004',
  certificateImageUrl: assetUrl('/assets/aistudio/Research_paper_certifi_8e052fc9.jpeg'),
  certificateImageAlt:
    "JETIR Certificate of Publication awarded to Shivalika Saini for Operational Excellence Through Nestlé's Embedded Values",
  description:
    'Published research exploring how embedded organisational values contribute to operational excellence, organisational performance, and effective business practices through the case of Nestlé.',
  keyThemes: [
    'Role of embedded organizational values in daily operational discipline',
    'Linkage between corporate culture, governance, and sustained business performance',
    'Applied case analysis of Nestlé business practices and value alignment',
  ],
};

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  score?: string;
  current?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Lovely Professional University',
    degree: 'Master of Business Administration (MBA) – Data Science and AI',
    duration: 'August 2026 – Present',
    location: 'Phagwara, Punjab',
    current: true,
  },
  {
    institution: 'S.M.D.R.S.D. College',
    degree: 'Bachelor of Computer Applications (BCA)',
    duration: 'August 2023 – April 2026',
    location: 'Pathankot, Punjab',
    score: 'CGPA: 8.20',
  },
  {
    institution: 'SMS Government Girls Senior Secondary School',
    degree: 'Intermediate (Senior Secondary)',
    duration: 'April 2022 – May 2023',
    location: 'Pathankot, Punjab',
    score: 'Percentage: 94.60%',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'State-Level Representation in Kho-Kho',
    description:
      'Represented at the state level in Kho-Kho, demonstrating teamwork, discipline, resilience, and sportsmanship.',
    category: 'Sports · State Level',
  },
  {
    title: 'Skill India IT Coordinator Assessment',
    description:
      'Successfully completed the national Skill India assessment for IT Coordinator in School (NSQF Level 4) under ESSCI.',
    category: 'National Assessment · Nov 2023',
  },
];

export const EXTRACURRICULARS = [
  {
    title: 'College Event Anchor – S.M.D.R.S.D. College',
    description:
      'Served as an anchor at college events, demonstrating public speaking, clear communication, stage presence, confidence, and event coordination skills.',
    period: 'S.M.D.R.S.D. College',
  },
  {
    title: 'Presentations and Group Discussions – LPU',
    description:
      'Actively participated in college presentations and group discussions at Lovely Professional University, strengthening teamwork, structured communication, and presentation skills.',
    period: 'Lovely Professional University · Nov 2026',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Me', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Research', href: '#research', id: 'research' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
