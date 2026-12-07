export interface InternCertificate {
  id: string;
  legacyQrCode: string;
  name: string;
  email: string;
  domain: string;
  projectTitle: string;
  college: string;
  startDate: string;
  endDate: string;
  duration: string;
  mode: string;
  issueDate: string;
  signatory: string;
  certificateImage: string;
  skills: string[];
  workDone: string[];
}

export const INTERN_CERTIFICATES: InternCertificate[] = [
  {
    id: 'WLA-INT-2612-SR',
    legacyQrCode: 'WLA2612SR',
    name: 'SIVAKUMAR V',
    email: 'wildarion.team@gmail.com',
    domain: 'Software Development',
    projectTitle: 'Backend Systems & Cloud Architecture',
    college: 'Panimalar Engineering College',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Hybrid',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2612-SR.jpg',
    skills: ['TypeScript', 'Node.js', 'REST APIs', 'Cloud Systems', 'Database Design'],
    workDone: [
      'Engineered scalable backend APIs and structured data models for Wildarion client platforms.',
      'Implemented automated deployment workflows, security headers, and performance tuning.',
      'Collaborated on system architecture reviews and production release verification.',
    ],
  },
  {
    id: 'WLA-INT-2613-SN',
    legacyQrCode: 'WLA2613SN',
    name: 'SARVESH MARAN M',
    email: 'sarveshmsm15@gmail.com',
    domain: 'UI/UX & Motion Design',
    projectTitle: 'Editorial Web Design System & AI Interfaces',
    college: 'Panimalar Engineering College · B.Tech AI & DS',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Offline',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2613-SN.jpg',
    skills: ['UI/UX Design', 'Framer Motion', 'Figma', 'React', 'Design Systems'],
    workDone: [
      'Designed high-contrast editorial layouts, typography scales, and interactive motion prototypes.',
      'Implemented scroll-scrubbed hero choreography and micro-interactions in React & Framer Motion.',
      'Crafted responsive visual systems across desktop and mobile viewports.',
    ],
  },
  {
    id: 'WLA-INT-2614-SM',
    legacyQrCode: 'WLA2614SM',
    name: 'SANJAYRAM CK',
    email: 'sanjayramkumar.m@gmail.com',
    domain: 'Mobile App Development',
    projectTitle: 'Cross-Platform Mobile & Web Interfaces',
    college: 'Panimalar Engineering College · B.Tech AI & DS',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Offline',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2614-SM.jpg',
    skills: ['Mobile UI', 'React', 'TypeScript', 'API Integration', 'Responsive Layout'],
    workDone: [
      'Built mobile-first application screens and smooth navigation flows for client products.',
      'Integrated live backend endpoints with clean loading and error-handling states.',
      'Conducted cross-device QA testing across Android and mobile web browsers.',
    ],
  },
  {
    id: 'WLA-INT-2616-NR',
    legacyQrCode: 'WLA2616NR',
    name: 'S. NAVIN KUMAR',
    email: 's.navinkumar102008@gmail.com',
    domain: 'UI/UX & Motion',
    projectTitle: 'Interactive Product Prototypes & User Flows',
    college: 'Panimalar Engineering College · B.Tech AI & DS',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Online',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2616-NR.jpg',
    skills: ['Figma', 'UI/UX Design', 'Prototyping', 'Motion Design', 'Wireframing'],
    workDone: [
      'Created user journey wireframes and interactive UI prototypes for Wildarion digital products.',
      'Refined spacing, color contrast, and accessibility across mobile and desktop breakpoints.',
      'Delivered reusable UI component specs for engineering handoff.',
    ],
  },
  {
    id: 'WLA-INT-2611-AA',
    legacyQrCode: 'WLA2611AA',
    name: 'ARUL LINTA A',
    email: 'lintaamali@gmail.com',
    domain: 'Mobile App Development',
    projectTitle: 'Mobile Feature Modules & UI Implementation',
    college: 'Panimalar Engineering College · B.Tech AI & DS',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Online',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2611-AA.jpg',
    skills: ['Mobile App Dev', 'UI Components', 'State Management', 'API Integration'],
    workDone: [
      'Developed structured mobile UI components and form validation workflows.',
      'Connected client-side views to REST APIs with clean state handling.',
      'Tested mobile responsiveness and edge-case interactions.',
    ],
  },
  {
    id: 'WLA-INT-2615-AA',
    legacyQrCode: 'WLA2615AA',
    name: 'AASIKKA S',
    email: 'aasikka2007@gmail.com',
    domain: 'Full-Stack Web Development',
    projectTitle: 'Full-Stack Web Application & API Modules',
    college: 'Panimalar Engineering College · B.E CSE',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Online',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2615-AA.jpg',
    skills: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Database Integration'],
    workDone: [
      'Built full-stack web pages and modular React components with TypeScript.',
      'Implemented backend data validation and clean error-handling paths.',
      'Verified responsive layouts and production build optimization.',
    ],
  },
  {
    id: 'WLA-INT-2617-SH',
    legacyQrCode: 'WLA2617SH',
    name: 'SARVESH S',
    email: 'sarveshaids1@gmail.com',
    domain: 'Full-Stack Web Development',
    projectTitle: 'Web Platform Engineering & Deployment',
    college: 'Panimalar Engineering College · B.Tech AI & DS',
    startDate: '06 December 2026',
    endDate: '05 January 2027',
    duration: '4 Weeks (1 Month)',
    mode: 'Offline',
    issueDate: '05 January 2027',
    signatory: 'M Kaushal Maran · Tech Lead Head, Wildarion Technologies',
    certificateImage: './assets/certificates/WLA-INT-2617-SH.jpg',
    skills: ['React', 'TypeScript', 'Full-Stack', 'Git Workflow', 'Web Security'],
    workDone: [
      'Developed responsive frontend sections and interactive UI components.',
      'Integrated form validation, sanitization, and clean production builds.',
      'Collaborated with the engineering team on testing and deployment.',
    ],
  },
];

const normalizeId = (val: string) => val.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');

export const findCertificateById = (query: string): InternCertificate | undefined => {
  const clean = normalizeId(query);
  if (!clean) return undefined;
  return INTERN_CERTIFICATES.find(
    (c) => normalizeId(c.id) === clean || normalizeId(c.legacyQrCode) === clean
  );
};
