export interface WildarionProject {
  id: string;
  name: string;
  category: string;
  group: 'live' | 'products' | 'legacy' | 'archive';
  status: string;
  overview: string;
  image?: string;
  url?: string;
  playStoreUrl?: string;
  location: string;
  discipline: 'ai' | 'brand' | 'web' | 'cloud' | 'portfolio';
  isPortfolio?: boolean;
  isFeatured?: boolean;
  stack: string[];
}

export interface WildarionTeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  focus: string;
  tags: string[];
}

export interface StackMarqueeItem {
  id: string;
  label: string;
  iconSrc?: string;
  faIcon?: string;
  mono?: boolean;
}

export interface ServiceCardItem {
  title: string;
  text: string;
  icon: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  type: 'Full-Time' | 'Internship';
  location: string;
  team: string;
  stack: string[];
  summary: string;
}

export const WHATSAPP_NUMBER = '919445930434';
export const WHATSAPP_DISPLAY = '+91 94459 30434';

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const SOCIAL_LINKS = [
  {
    label: 'GitHub Organization',
    icon: 'fa-brands fa-github',
    url: 'https://github.com/Wildarion-Technologies',
  },
  {
    label: 'WhatsApp Direct',
    icon: 'fa-brands fa-whatsapp',
    url: getWhatsAppUrl('Hi Wildarion Technologies! I would like to discuss a project.'),
  },
  {
    label: 'Email Wildarion',
    icon: 'fa-solid fa-envelope',
    url: 'mailto:wildarion.team@gmail.com',
  },
  {
    label: 'Digital Visiting Card',
    icon: 'fa-solid fa-address-card',
    url: 'https://wildarion-technologies.github.io/visting-card/',
  },
];

export const HERO_TAPE_A = [
  'AI Systems',
  'Computer Vision',
  'Mobile Apps',
  'Full-Stack Web',
  'Brand & 3D',
  'Vellore HQ',
];

export const HERO_TAPE_B = [
  'CEPTRON',
  'FONSI OS',
  'PlatzZonr',
  'FamSafe',
  'MaxSpeed Lift',
  'QYNTEX',
];

export const HERO_ROLES = ['AI Systems', 'Mobile Apps', 'Web Platforms', 'Brand Worlds'];

export const STACK_MARQUEE_ROWS: StackMarqueeItem[][] = [
  [
    { id: 'react', label: 'React', iconSrc: './assets/icons/react.svg' },
    { id: 'python', label: 'Python', faIcon: 'fa-brands fa-python' },
    { id: 'nodedotjs', label: 'Node.js', iconSrc: './assets/icons/nodedotjs.svg' },
    { id: 'swift', label: 'Swift & iOS', faIcon: 'fa-brands fa-swift' },
    { id: 'android', label: 'Android', faIcon: 'fa-brands fa-android' },
    { id: 'postgresql', label: 'PostgreSQL', iconSrc: './assets/icons/postgresql.svg' },
    { id: 'graphql', label: 'GraphQL', iconSrc: './assets/icons/graphql.svg' },
    { id: 'prisma', label: 'Prisma', iconSrc: './assets/icons/prisma.svg', mono: true },
    { id: 'docker', label: 'Docker', faIcon: 'fa-brands fa-docker' },
  ],
  [
    { id: 'tailwindcss', label: 'Tailwind', iconSrc: './assets/icons/tailwindcss.svg' },
    { id: 'gsap', label: 'GSAP', iconSrc: './assets/icons/gsap.svg' },
    { id: 'threedotjs', label: 'Three.js', iconSrc: './assets/icons/threedotjs.svg', mono: true },
    { id: 'figma', label: 'Figma', faIcon: 'fa-brands fa-figma' },
    { id: 'git', label: 'Git', iconSrc: './assets/icons/git.svg' },
    { id: 'html5', label: 'HTML5', iconSrc: './assets/icons/html5.svg' },
    { id: 'vision', label: 'OpenCV & AI', faIcon: 'fa-solid fa-eye' },
    { id: 'cloud', label: 'Cloud APIs', faIcon: 'fa-solid fa-server' },
  ],
];

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    title: 'AI & Vision',
    text: 'Real-time computer vision, automated exam monitoring (CEPTRON), and proactive AI operating systems (FONSI).',
    icon: 'fa-solid fa-brain',
  },
  {
    title: 'Brand, UI & 3D',
    text: 'High-contrast editorial design systems, 3D WebGL experiences, and launch campaigns that stand out.',
    icon: 'fa-solid fa-wand-magic-sparkles',
  },
  {
    title: 'Web & Mobile',
    text: 'Production React/Next.js web apps, native iOS/Swift, and Google Play Android apps like PlatzZonr & FamSafe.',
    icon: 'fa-solid fa-mobile-screen-button',
  },
  {
    title: 'Cloud & Systems',
    text: 'Scalable APIs, enterprise admin dashboards (ZONR, Dhanya Medical), databases, and macOS developer utilities.',
    icon: 'fa-solid fa-server',
  },
];

export const PROJECTS: WildarionProject[] = [
  {
    id: 'ceptron',
    name: 'CEPTRON',
    category: 'AI Surveillance & Attendance',
    group: 'live',
    status: 'Live Platform',
    overview:
      'AI exam surveillance and automated attendance for schools and colleges — monitor 250+ cameras on a single GPU, detect cheating behaviors in real time, and alert parents in under 8 seconds.',
    image: './assets/images/projects/showcase/ceptron.png',
    url: 'https://ceptronteam.netlify.app/',
    location: 'AI & Computer Vision',
    discipline: 'ai',
    isFeatured: true,
    stack: ['PyTorch', 'OpenCV', 'FastAPI', 'React'],
  },
  {
    id: 'fonsi',
    name: 'FONSI OS',
    category: 'Proactive Life Operating System',
    group: 'live',
    status: 'Live Platform',
    overview:
      'The world’s first proactive life operating system. Predicts risks, manages priorities across 12+ Indian languages, and works seamlessly offline and on 2G.',
    image: './assets/images/projects/showcase/fonsi.png',
    url: 'https://fonsiteam.netlify.app/',
    location: 'AI Operating System',
    discipline: 'ai',
    isFeatured: true,
    stack: ['AI Agents', 'Offline Sync', 'TypeScript', 'Mobile'],
  },
  {
    id: 'zonr',
    name: 'ZONR · PlatzZonr',
    category: 'Smart Parking & EV App',
    group: 'live',
    status: 'Google Play + Web',
    overview:
      'Smart parking and EV charging ecosystem. Includes the ZONR web & admin console plus our owned PlatzZonr Android app published on Google Play.',
    image: './assets/images/projects/showcase/zonr.png',
    url: 'https://zonr-admin.netlify.app/app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace',
    location: 'Mobile App · Google Play',
    discipline: 'cloud',
    isFeatured: true,
    stack: ['Android', 'React', 'Cloud APIs', 'Google Play'],
  },
  {
    id: 'famsafe',
    name: 'FamSafe',
    category: 'Family Safety & Live Location App',
    group: 'live',
    status: 'Live Website & App',
    overview:
      'Your Family. Your Safety. Always Connected. Real-time location sharing, family groups, emergency SOS, and safety notifications.',
    image: './assets/images/projects/showcase/famsafe.jpg',
    url: 'https://www.famsafe.in/',
    location: 'SafetyTech · Mobile & Web',
    discipline: 'cloud',
    isFeatured: true,
    stack: ['Realtime GPS', 'Mobile App', 'Node.js', 'SOS'],
  },
  {
    id: 'maxspeed-lift',
    name: 'MaxSpeed Lift',
    category: 'Architectural Elevator Solutions',
    group: 'live',
    status: 'Live Website',
    overview:
      'Moving spaces and elevating experiences. Professional elevator solutions engineered for safety, comfort, and architectural excellence across Tamil Nadu.',
    image: './assets/images/projects/showcase/maxspeed-lift.png',
    url: 'https://maxspeed-lift.netlify.app/',
    location: 'Tamil Nadu · Web Experience',
    discipline: 'web',
    stack: ['React', 'Motion UI', 'Responsive', 'SEO'],
  },
  {
    id: 'qyntex-water',
    name: 'QYNTEX Waters',
    category: 'Premium Customized Water',
    group: 'live',
    status: 'Live Website',
    overview:
      'Every bottle, a statement of your brand. Premium customized bottled water for businesses, hospitality, and celebrations with 2,000+ bottles delivered.',
    image: './assets/images/projects/showcase/qyntex-waters.png',
    url: 'https://qyntexwater.netlify.app/',
    location: 'Tamil Nadu · Brand & Commerce',
    discipline: 'brand',
    isFeatured: true,
    stack: ['Brand Design', 'Commerce', 'Web UI'],
  },
  {
    id: 'pandiyas-heritage',
    name: 'Pandiyas Heritage',
    category: 'Chettinad Dining & 3D Menu',
    group: 'live',
    status: 'Live Website',
    overview:
      'Chettinad House in Vellore — an editorial heritage dining website featuring an interactive 3D menu, Google review highlights, and instant ordering.',
    image: './assets/images/projects/showcase/pandiyas-heritage.jpg',
    url: 'https://sarveshmsm15.github.io/pandiyas-heritage/',
    location: 'Vellore · Hospitality & 3D Web',
    discipline: 'brand',
    isFeatured: true,
    stack: ['Three.js', '3D Menu', 'Editorial UI'],
  },
  {
    id: 'dhanya-medical',
    name: 'Dhanya Medical Centre',
    category: 'Healthcare & Appointment Portal',
    group: 'live',
    status: 'Live Website',
    overview:
      'Precision healthcare web platform in Vellore featuring department directories, doctor profiles, patient tracking, and online appointment booking.',
    image: './assets/images/projects/showcase/dhanya-medical.jpg',
    url: 'https://sarveshmsm15.github.io/dhanya-medical-centre/',
    location: 'Velapadi, Vellore · HealthTech',
    discipline: 'web',
    stack: ['HealthTech', 'Booking Flow', 'Web App'],
  },
  {
    id: 'dhanya-admin',
    name: 'Dhanya Admin Portal',
    category: 'Hospital Management Dashboard',
    group: 'live',
    status: 'Live Admin System',
    overview:
      'Role-based hospital administration console for Dhanya Medical Centre managing appointments, patients, doctors, reports, and audit security.',
    image: './assets/images/projects/showcase/dhanya-admin.png',
    url: 'https://sarveshmsm15.github.io/dhanya-medical-centre/admin/',
    location: 'Vellore · Enterprise Dashboard',
    discipline: 'cloud',
    stack: ['RBAC', 'Dashboard', 'Audit Logs'],
  },
  {
    id: 'voluntess',
    name: 'Voluntess',
    category: 'Community & NGO Platform',
    group: 'live',
    status: 'Live Platform',
    overview:
      'Connect with people, help your community, and change lives. Verified volunteer opportunities, NGO partnerships, and service hour certificates.',
    image: './assets/images/projects/showcase/voluntess.png',
    url: 'https://voluntess.vercel.app/',
    location: 'Community · Web Platform',
    discipline: 'web',
    stack: ['Next.js', 'Community', 'Certificates'],
  },
  {
    id: 'wildarion-advertisements',
    name: 'Wildarion Ads',
    category: 'Creative & Campaigns Showcase',
    group: 'live',
    status: 'Live Website',
    overview:
      'A dedicated online presence bringing creative branding, advertising, and digital campaign experiences together.',
    image: './assets/images/projects/wildarion-advertisements/website.webp',
    url: 'https://wildarionadvertisements.netlify.app/',
    location: 'Vellore · Creative Studio',
    discipline: 'brand',
    stack: ['Campaigns', 'Brand Identity', 'Motion'],
  },
  {
    id: 'fuelrush',
    name: 'FuelRush',
    category: 'Digital Product Website',
    group: 'live',
    status: 'Live Website',
    overview:
      'A published website presenting the FuelRush fuel-delivery brand, its product story, and digital experience.',
    image: './assets/images/projects/fuelrush/website.webp',
    url: 'https://fuelrush.netlify.app/',
    location: 'Vellore · Live Product',
    discipline: 'web',
    stack: ['Product Web', 'React', 'UI/UX'],
  },
  {
    id: 'ridedrag',
    name: 'RideDrag',
    category: 'Mobility & Rental Website',
    group: 'live',
    status: 'Live Website',
    overview:
      'A mobility-focused digital brand with a dedicated website presenting car, bike, and electric-vehicle rental concepts.',
    image: './assets/images/projects/ridedrag/website.webp',
    url: 'https://ridedrag-info.netlify.app/',
    location: 'India · Live Product',
    discipline: 'web',
    stack: ['Mobility', 'EV Rental', 'Web UI'],
  },
  {
    id: 'india-news-radar',
    name: 'India News Radar',
    category: 'Real-Time Geotagged Intelligence',
    group: 'live',
    status: 'Live Platform',
    overview:
      'Interactive map intelligence tracking 780+ live news detections across 120+ Indian cities with category filters and timeline controls.',
    image: './assets/images/projects/kaushal/india-news-radar.jpg',
    url: 'https://kaushalboii.github.io/Live-news-updated-India/',
    location: 'Data Visualization · Map',
    discipline: 'ai',
    stack: ['Geo-Data', 'Timeline UI', 'Live Feed'],
  },
  {
    id: 'color-combinations',
    name: 'Wada Color Studio',
    category: '348 Curated Color Harmonies',
    group: 'live',
    status: 'Live Studio',
    overview:
      '348 curated Japanese color harmonies with 3D interior/fashion simulator, contrast checker, poster generator, and CSS export.',
    image: './assets/images/projects/kaushal/color-combinations.png',
    url: 'https://kaushalboii.github.io/color-combinations/#palette-1',
    location: 'Design Tool · 3D Studio',
    discipline: 'brand',
    stack: ['3D Studio', 'Color Science', 'CSS Export'],
  },
  {
    id: 'nothing-to-listen-to',
    name: 'Nothing to Listen To',
    category: '3D Spatial Music Discovery',
    group: 'live',
    status: 'Live Experience',
    overview:
      'An immersive 3D spherical wall of curated album art and soundtracks with spatial zoom, search, and instant discovery.',
    image: './assets/images/projects/kaushal/nothing-to-listen-to.jpg',
    url: 'https://kaushalboii.github.io/Nothing-to-listen-to/',
    location: '3D Canvas · Music',
    discipline: 'brand',
    stack: ['3D Canvas', 'Spatial UI', 'Audio'],
  },
  {
    id: 'codeshift',
    name: 'CodeShift',
    category: 'Real-Time Code Sharing',
    group: 'live',
    status: 'Open Source',
    overview:
      'Code together anywhere, instantly. Open a room, share the URL, and collaborate in real time with zero login and end-to-end encryption.',
    image: './assets/images/projects/kaushal/codeshift.jpg',
    url: 'https://github.com/kaushalboii/codeshift',
    location: 'GitHub · Developer Tool',
    discipline: 'cloud',
    stack: ['WebSockets', 'E2EE', 'Open Source'],
  },
  {
    id: 'clean-your-mac-keyboard',
    name: 'CleanYourMacKeyboard',
    category: 'macOS Utility App',
    group: 'live',
    status: 'macOS · Open Source',
    overview:
      'Free & open-source macOS utility that locks every key with one click so you can clean your Mac keyboard stress-free.',
    image: './assets/images/projects/kaushal/clean-your-mac-keyboard.png',
    url: 'https://kaushalboii.github.io/CleanYourMacKeyboard/',
    location: 'macOS 14+ · Utility',
    discipline: 'cloud',
    stack: ['Swift', 'macOS', 'Open Source'],
  },
  {
    id: 'kaushal-portfolio',
    name: 'Kaushal’s Portfolio',
    category: 'Interactive Developer Portfolio',
    group: 'live',
    status: 'Live Website',
    overview:
      'Interactive showcase for M Kaushal Maran featuring a tactile flip-card role switcher, live Vellore clock, mobile apps, and 3D card.',
    image: './assets/images/projects/kaushal/kaushal-portfolio.jpg',
    url: 'https://kaushalboii.github.io/Kaushals-Portfolio/',
    location: 'Portfolio · Mobile & Web',
    discipline: 'portfolio',
    isPortfolio: true,
    stack: ['Interactive UI', '3D Motion', 'Portfolio'],
  },
  {
    id: 'kaushal-portfolio-mini',
    name: 'Kaushal Portfolio Mini',
    category: 'Bento Systems Portfolio',
    group: 'live',
    status: 'Live Website',
    overview:
      'A sleek, dark-mode Bento grid portfolio highlighting native iOS, Android, macOS, and 120 FPS systems architecture.',
    image: './assets/images/projects/kaushal/kaushal-portfolio-mini.jpg',
    url: 'https://kaushalboii.github.io/Kaushals-Portfolio-Mini/',
    location: 'Bento UI · Systems',
    discipline: 'portfolio',
    isPortfolio: true,
    stack: ['Bento Grid', '120 FPS', 'Systems'],
  },
  {
    id: 'sarvesh-portfolio',
    name: 'Sarvesh Maran — AI',
    category: 'Co-Founder AI & CV Portfolio',
    group: 'legacy',
    status: 'Live Website',
    overview:
      'The personal portfolio of M Sarvesh Maran, presenting his AI, computer-vision, and full-stack software engineering work.',
    image: './assets/images/projects/sarvesh-portfolio/website.webp',
    url: 'https://sarveshmaran.netlify.app/',
    location: 'Vellore · AI & Vision',
    discipline: 'portfolio',
    isPortfolio: true,
    stack: ['AI & CV', 'Full-Stack', 'Portfolio'],
  },
  {
    id: 'sivakumar-portfolio',
    name: 'Sivakumar.V. — CTO',
    category: 'Co-Founder Engineering Portfolio',
    group: 'legacy',
    status: 'Live Website',
    overview:
      'The professional portfolio of Sivakumar.V., introducing his software engineering, backend systems, and digital product work.',
    image: './assets/images/projects/sivakumar-portfolio/website.webp',
    url: 'https://sivakumarporfolio.netlify.app/',
    location: 'Vellore · Systems',
    discipline: 'portfolio',
    isPortfolio: true,
    stack: ['Backend', 'Architecture', 'Portfolio'],
  },
  {
    id: 'sanjayram-portfolio',
    name: 'Sanjayram CK',
    category: 'Creative Web & Tech Portfolio',
    group: 'live',
    status: 'Live Website',
    overview:
      'Personal developer portfolio of Sanjay Ram. CK, exploring modern web technology, interactive layouts, and digital experiences from Tamil Nadu.',
    image: './assets/images/projects/showcase/sanjayram-portfolio.jpg',
    url: 'https://sanjayram-portfolio.vercel.app/',
    location: 'Tamil Nadu · Web Engineering',
    discipline: 'portfolio',
    isPortfolio: true,
    stack: ['Interactive', 'React', 'Portfolio'],
  },
  {
    id: 'mituverse-birthday',
    name: 'Mituverse Experience',
    category: 'Interactive Web Experience',
    group: 'live',
    status: 'Live Website',
    overview:
      'A bespoke, interactive celebratory web experience crafted with custom animations, storytelling, and playful digital moments.',
    url: 'https://sarveshmsm15.github.io/MITUVERSE-BIRTHDAY/',
    location: 'Interactive · Creative Web',
    discipline: 'brand',
    stack: ['Storytelling', 'Animation', 'Creative Web'],
  },
  {
    id: 'vellore-connect',
    name: 'Vellore Connect',
    category: 'Civic-Services Platform',
    group: 'products',
    status: 'Research / Concept',
    overview:
      'A civic-services platform concept intended to help citizens submit and track public service requests in Vellore.',
    location: 'Vellore · Civic',
    discipline: 'cloud',
    stack: ['CivicTech', 'Tracking', 'Concept'],
  },
  {
    id: 'mediscan',
    name: 'MediScan',
    category: 'Healthcare AI Concept',
    group: 'products',
    status: 'Research / Concept',
    overview:
      'A medicine-scanning application concept focused on barcode-based identification and clear patient guidance.',
    location: 'HealthTech',
    discipline: 'ai',
    stack: ['Healthcare AI', 'Scanner', 'Concept'],
  },
  {
    id: 'chicview',
    name: 'CHICVIEW',
    category: 'Virtual Try-On Initiative',
    group: 'products',
    status: 'In Development',
    overview:
      'An existing virtual try-on initiative retained from our core company R&D roadmap.',
    location: 'Fashion AI',
    discipline: 'brand',
    stack: ['Virtual Try-On', 'Computer Vision', 'R&D'],
  },
];

export const TEAM_MEMBERS: WildarionTeamMember[] = [
  {
    id: 'founder',
    name: 'M Kaushal Maran',
    role: 'Founder & HR',
    image: './assets/images/team/member-03.jpg',
    bio: 'Leads Wildarion Technologies’ company vision, human resources, talent onboarding, and engineering delivery standards across all teams.',
    focus: 'Founder · Leadership',
    tags: ['Strategy', 'iOS / macOS', 'Operations'],
  },
  {
    id: 'cofounder-sarvesh',
    name: 'M Sarvesh Maran',
    role: 'Co-Founder · AI & Computer Vision Architect',
    image: './assets/images/sarvesh-ceo.jpg',
    bio: 'Leads applied artificial intelligence, computer vision, and full-stack product engineering across Wildarion’s AI platforms and global client solutions.',
    focus: 'Co-Founder · AI Lab',
    tags: ['PyTorch', 'OpenCV', 'AI Systems'],
  },
  {
    id: 'cofounder-sivakumar',
    name: 'Sivakumar.V.',
    role: 'Co-Founder & Chief Technology Officer',
    image: './assets/images/sivakumar-portrait.jpg',
    bio: 'Oversees software architecture, backend engineering, cloud systems, and scalable deployment pipelines across client deliveries and internal products.',
    focus: 'Co-Founder · CTO',
    tags: ['Architecture', 'Node.js', 'Cloud'],
  },
  {
    id: 'vishal-rao',
    name: 'Vishal Rao M',
    role: 'Senior iOS Developer',
    image: './assets/images/team/member-09.jpg',
    bio: 'Architects high-performance native iOS applications using Swift, SwiftUI, and CoreData — delivering fluid 120 FPS Apple ecosystem experiences.',
    focus: 'Senior iOS',
    tags: ['Swift', 'SwiftUI', 'CoreData'],
  },
  {
    id: 'member-04',
    name: 'Suriya Priyan J.',
    role: 'Full-Stack Web Engineer',
    image: './assets/images/team/member-04.jpg',
    bio: 'Builds responsive frontends, interactive interfaces, and full-stack application modules with modern web frameworks.',
    focus: 'Full-Stack Web',
    tags: ['React', 'TypeScript', 'APIs'],
  },
  {
    id: 'member-05',
    name: 'Sanjay Ram. CK',
    role: 'Frontend & Interactive Systems Developer',
    image: './assets/images/team/member-05.jpg',
    bio: 'Engineers interactive web experiences, modern frontend architectures, and performance-tuned digital products.',
    focus: 'Interactive UI',
    tags: ['React', 'Motion', 'Web UI'],
  },
  {
    id: 'member-06',
    name: 'Kavusik',
    role: 'UI/UX Engineer & Product Strategist',
    image: './assets/images/team/member-06.jpg',
    bio: 'Leads product design systems, user experience architecture, and digital growth strategy across Wildarion and partner platforms.',
    focus: 'UI/UX & Strategy',
    tags: ['Figma', 'Design Systems', 'UX'],
  },
  {
    id: 'member-07',
    name: 'Sivvasubramaniyan',
    role: 'Motion & Creative Technologist',
    image: './assets/images/team/member-07.jpg',
    bio: 'Builds interactive motion systems, visual assets, and frontend creative tooling for high-engagement web launches.',
    focus: 'Creative Tech',
    tags: ['Motion', '3D Web', 'Visuals'],
  },
  {
    id: 'member-08',
    name: 'Sivamoorthy',
    role: 'Backend & API Developer',
    image: './assets/images/team/member-08.jpg',
    bio: 'Develops core software services, database integrations, and performance optimizations across client and internal platforms.',
    focus: 'Backend & APIs',
    tags: ['PostgreSQL', 'REST', 'Systems'],
  },
  {
    id: 'member-10',
    name: 'Shyam Ganesh S',
    role: 'Senior Network Engineer',
    image: './assets/images/team/member-10.jpg',
    bio: 'Architects, secures, and maintains high-reliability network infrastructure, cloud connectivity, and enterprise routing systems across Wildarion deployments.',
    focus: 'Senior Network',
    tags: ['Networking', 'Infrastructure', 'Security'],
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'ai-cv-intern',
    title: 'AI & Computer Vision Intern',
    type: 'Internship',
    location: 'Vellore / Hybrid',
    team: 'AI & Vision Lab',
    stack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI'],
    summary:
      'Work alongside M Sarvesh Maran on real-time video analytics, model optimization, and applied AI workflows like CEPTRON and FONSI.',
  },
  {
    id: 'fullstack-dev',
    title: 'Full-Stack Web Developer',
    type: 'Full-Time',
    location: 'Vellore / Remote',
    team: 'Engineering',
    stack: ['React', 'TypeScript', 'Next.js', 'Node.js'],
    summary:
      'Architect fast, accessible B2B web platforms, admin consoles, and client digital experiences from prototype to production.',
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Developer (Android / iOS)',
    type: 'Full-Time',
    location: 'Vellore / Hybrid',
    team: 'Mobile Systems',
    stack: ['Kotlin', 'SwiftUI', 'REST APIs', 'Play Store'],
    summary:
      'Build and scale consumer & B2B mobile applications like PlatzZonr with 120 FPS responsiveness and rock-solid offline sync.',
  },
  {
    id: 'uiux-motion-intern',
    title: 'UI/UX & Motion Design Intern',
    type: 'Internship',
    location: 'Vellore / Remote',
    team: 'Creative Studio',
    stack: ['Figma', 'Motion Design', 'Brand Systems', 'Prototyping'],
    summary:
      'Craft bold editorial interfaces, interactive prototypes, and digital brand identities across client launches and internal products.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What does Wildarion Technologies specialize in?',
    a: 'We build intelligent software across four core disciplines: AI & Computer Vision (CEPTRON, FONSI), Brand & UI/UX Design (QYNTEX Waters, Pandiyas Heritage), Web & Mobile Apps (MaxSpeed Lift, FamSafe, PlatzZonr on Google Play), and Cloud & Business Automation.',
  },
  {
    q: 'Where is Wildarion Technologies located, and do you work globally?',
    a: 'Our headquarters are in Velapadi, Vellore, Tamil Nadu, India. Born in Vellore and built for the world, we collaborate seamlessly with startups, enterprises, and founders across India and international time zones.',
  },
  {
    q: 'Do you have published mobile apps as well as websites?',
    a: 'Yes! Alongside our live web platforms, we own and operate PlatzZonr on Google Play (Smart Parking & EV Charging) along with its ZONR web and admin ecosystem.',
  },
  {
    q: 'Who owns and operates Wildarion Technologies?',
    a: 'Wildarion Technologies is the B2B technology & digital engineering brand owned by Qyntex Technologies, registered as a Micro Enterprise under MSME Udyam (UDYAM-TN-30-0118079).',
  },
  {
    q: 'How can we start a project or verify an internship certificate?',
    a: 'All project inquiries go directly to our official WhatsApp line at +91 94459 30434 via the contact form below. Internship credentials can be verified instantly using an exact Certificate ID (WLA-INT-XXXX-XX) in the Verification Portal.',
  },
];

export const CONTACT_INFO = {
  brand: 'WILDARION TECHNOLOGIES',
  parentCompany: 'QYNTEX TECHNOLOGIES',
  udyamNumber: 'UDYAM-TN-30-0118079',
  enterpriseCategory: 'Micro Enterprise · Services (B2B IT & Software)',
  address: 'No. 18, Varriyar Street, Indra Nagar, Poonthotham, Velapadi, Vellore, Tamil Nadu — 632001',
  email: 'wildarion.team@gmail.com',
  whatsapp: WHATSAPP_DISPLAY,
  whatsappNumber: WHATSAPP_NUMBER,
  qrImage: './assets/images/location-qr.png',
  msmeImage: './assets/images/msme-badge.jpg',
};
