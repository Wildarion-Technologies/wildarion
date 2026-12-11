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
}

export interface WildarionTeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  fallbackImage?: string;
  bio: string;
  focus: string;
}

export interface DisciplinePillar {
  id: 'ai' | 'brand' | 'web' | 'cloud' | 'portfolio';
  title: string;
  colorVar: string;
  shapeClass: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  verb: string;
  projectIds: string[];
}

export const WHATSAPP_NUMBER = '919445930434';
export const WHATSAPP_DISPLAY = '+91 94459 30434';

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const HERO_CLOCKS = [
  { code: 'VLR', city: 'Vellore HQ', tz: 'Asia/Kolkata' },
  { code: 'BLR', city: 'Bengaluru', tz: 'Asia/Kolkata' },
  { code: 'DXB', city: 'Dubai', tz: 'Asia/Dubai' },
  { code: 'LON', city: 'London', tz: 'Europe/London' },
  { code: 'SFO', city: 'San Francisco', tz: 'America/Los_Angeles' },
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
  },
  {
    id: 'fonsi',
    name: 'FONSI',
    category: 'Proactive Life Operating System',
    group: 'live',
    status: 'Live Platform',
    overview:
      'The world’s first proactive life operating system. Predicts risks, manages priorities across 12+ Indian languages, and works seamlessly offline and on 2G.',
    image: './assets/images/projects/showcase/fonsi.png',
    url: 'https://fonsiteam.netlify.app/',
    location: 'AI Operating System',
    discipline: 'ai',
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
  },
  {
    id: 'wildarion-advertisements',
    name: 'Wildarion Advertisements',
    category: 'Creative & Campaigns Showcase',
    group: 'live',
    status: 'Live Website',
    overview:
      'A dedicated online presence bringing creative branding, advertising, and digital campaign experiences together.',
    image: './assets/images/projects/wildarion-advertisements/website.webp',
    url: 'https://wildarionadvertisements.netlify.app/',
    location: 'Vellore · Creative Studio',
    discipline: 'brand',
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
  },
  {
    id: 'mituverse-birthday',
    name: 'Mituverse Birthday Experience',
    category: 'Interactive Web Experience',
    group: 'live',
    status: 'Live Website',
    overview:
      'A bespoke, interactive celebratory web experience crafted with custom animations, storytelling, and playful digital moments.',
    url: 'https://sarveshmsm15.github.io/MITUVERSE-BIRTHDAY/',
    location: 'Interactive · Creative Web',
    discipline: 'brand',
  },
  {
    id: 'kaushal-portfolio',
    name: 'Kaushal’s Portfolio',
    category: 'Interactive Developer Portfolio',
    group: 'live',
    status: 'Live Website',
    overview:
      'Interactive showcase for M Kaushal Maran featuring a tactile flip-card role switcher, live Vellore clock, mobile apps, and 3D Pokémon card.',
    image: './assets/images/projects/kaushal/kaushal-portfolio.jpg',
    url: 'https://kaushalboii.github.io/Kaushals-Portfolio/',
    location: 'Portfolio · Mobile & Web',
    discipline: 'portfolio',
    isPortfolio: true,
  },
  {
    id: 'kaushal-portfolio-mini',
    name: 'Kaushal’s Portfolio Mini',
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
  },
  {
    id: 'platzzonr-play',
    name: 'PlatzZonr (Android App)',
    category: 'Google Play Store App',
    group: 'products',
    status: 'Live on Google Play',
    overview:
      'Our owned smart-parking and EV charging mobile application available directly on the Google Play Store.',
    image: './assets/images/projects/showcase/zonr.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace',
    url: 'https://zonr-admin.netlify.app/app/',
    location: 'Google Play · Android',
    discipline: 'cloud',
  },
  {
    id: 'sarvesh-portfolio',
    name: 'Sarvesh Maran — AI Architect',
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
  },
  {
    id: 'sivakumar-portfolio',
    name: 'Sivakumar.V. — Software Developer',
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
  },
  {
    id: 'yaa-mohaideen-biriyani',
    name: 'Yaa Mohaideen Biriyani',
    category: 'QR 3D Menu & Ordering',
    group: 'live',
    status: 'Live Website',
    overview:
      'Heritage dining web experience in Vellore featuring an interactive QR 3D table menu, catering showcase, and instant ordering.',
    image: './assets/images/projects/showcase/yaa-mohaideen-biriyani.jpg',
    url: 'https://sarveshmsm15.github.io/yaa-mohaideen-biriyani/',
    location: 'Vellore · 3D Dining Web',
    discipline: 'brand',
  },
  {
    id: 'strydo-redesign',
    name: 'Strydo Technologies Redesign',
    category: 'EdTech & IEEE Projects Platform',
    group: 'live',
    status: 'Live Website',
    overview:
      'Complete digital redesign for ISO 9001:2015 certified Strydo Technologies — showcasing IEEE academic projects, internships, and placement programs across Vellore & Tirupati.',
    image: './assets/images/projects/showcase/strydo-redesign.jpg',
    url: 'https://sarveshmsm15.github.io/strydo-every-redesign/',
    location: 'Vellore & Tirupati · EdTech',
    discipline: 'web',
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
  },
  {
    id: 'dhanya-admin',
    name: 'Dhanya Medical — Admin Portal',
    category: 'Hospital Management Dashboard',
    group: 'live',
    status: 'Live Admin System',
    overview:
      'Role-based hospital administration console for Dhanya Medical Centre managing appointments, patients, doctors, reports, and audit security.',
    image: './assets/images/projects/showcase/dhanya-admin.png',
    url: 'https://sarveshmsm15.github.io/dhanya-medical-centre/admin/',
    location: 'Vellore · Enterprise Dashboard',
    discipline: 'cloud',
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
  },
  {
    id: 'sanjayram-portfolio',
    name: 'Sanjayram CK — Developer Portfolio',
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
  },
  {
    id: 'ooda',
    name: 'OODA — Fashion E-commerce',
    category: 'Apparel Commerce',
    group: 'legacy',
    status: 'Archive',
    overview:
      'A fashion-commerce project focused on apparel presentation, sizing information, and streamlined shopping flows.',
    location: 'E-commerce',
    discipline: 'web',
  },
];

export const DISCIPLINES: DisciplinePillar[] = [
  {
    id: 'ai',
    title: 'AI, Vision & Strategy',
    colorVar: 'var(--lavande)',
    shapeClass: 'forme--sceau forme--lavande',
    summary:
      'Practical AI applications, computer vision monitoring, and product consulting engineered for real-world operational impact.',
    deliverables: [
      'AI & Machine Learning',
      'Computer Vision & Monitoring',
      'Enterprise Automation',
      'Technical & Product Consulting',
    ],
    ctaLabel: 'Engineer your AI roadmap',
    verb: 'Explore AI',
    projectIds: ['ceptron', 'fonsi', 'india-news-radar'],
  },
  {
    id: 'brand',
    title: 'Brand, UI/UX & Campaigns',
    colorVar: 'var(--papaye)',
    shapeClass: 'forme--fleur forme--papaye',
    summary:
      'Distinctive visual identities, high-fidelity UI/UX prototypes, and digital advertising campaigns built to stand out.',
    deliverables: [
      'UI/UX Design & Prototyping',
      'Brand Identity & Creative Design',
      'Advertising & Digital Campaigns',
      'Motion & Visual Systems',
    ],
    ctaLabel: 'Elevate your brand presence',
    verb: 'View Brand',
    projectIds: ['qyntex-water', 'wildarion-advertisements', 'color-combinations', 'nothing-to-listen-to'],
  },
  {
    id: 'web',
    title: 'Web, Mobile & E-commerce',
    colorVar: 'var(--citron)',
    shapeClass: 'forme--etoile-huit forme--citron',
    summary:
      'Responsive websites, purpose-built web apps, Google Play Android apps, and high-converting e-commerce experiences.',
    deliverables: [
      'Website Design & Development',
      'Web Application Development',
      'Android & iOS Apps (PlatzZonr, FamSafe)',
      'E-commerce Solutions',
    ],
    ctaLabel: 'Launch your digital product',
    verb: 'Go Digital',
    projectIds: ['maxspeed-lift', 'famsafe', 'voluntess', 'fuelrush', 'ridedrag'],
  },
  {
    id: 'cloud',
    title: 'Cloud, APIs & Automation',
    colorVar: 'var(--vert)',
    shapeClass: 'forme--trefle forme--vert',
    summary:
      'Maintainable backend services, admin consoles, structured databases, and automated business systems that scale effortlessly.',
    deliverables: [
      'Cloud & Backend Engineering',
      'Database Design & APIs',
      'Admin Consoles (ZONR)',
      'Developer & macOS Tooling',
    ],
    ctaLabel: 'Scale your architecture',
    verb: 'Scale Systems',
    projectIds: ['zonr', 'codeshift', 'clean-your-mac-keyboard'],
  },
  {
    id: 'portfolio',
    title: 'Portfolios Developed by Wildarion',
    colorVar: 'var(--saumon)',
    shapeClass: 'forme--fleur forme--papaye',
    summary:
      'Bespoke personal & executive portfolio websites engineered with tactile interactions, 3D motion, and editorial typography. Switch thumbnails to preview and open any portfolio.',
    deliverables: [
      'Kaushal’s Portfolio',
      'Kaushal’s Portfolio Mini',
      'Sarvesh Maran — AI Architect',
      'Sivakumar.V. — Software Dev',
      'Sanjayram CK — Portfolio',
    ],
    ctaLabel: 'Commission your portfolio',
    verb: 'View Portfolios',
    projectIds: [
      'kaushal-portfolio',
      'kaushal-portfolio-mini',
      'sarvesh-portfolio',
      'sivakumar-portfolio',
      'sanjayram-portfolio',
    ],
  },
];

export const TEAM_MEMBERS: WildarionTeamMember[] = [
  {
    id: 'founder',
    name: 'M Kaushal Maran',
    role: 'Founder & HR',
    image: './assets/images/team/member-03.jpg',
    bio: 'Leads Wildarion Technologies’ company vision, human resources, talent onboarding, and engineering delivery standards across all teams.',
    focus: 'Founder · HR & Leadership',
  },
  {
    id: 'cofounder-sarvesh',
    name: 'M Sarvesh Maran',
    role: 'Co-Founder · AI & Computer Vision Architect',
    image: './assets/images/sarvesh-ceo.jpg',
    bio: 'Leads applied artificial intelligence, computer vision, and full-stack product engineering across Wildarion’s AI platforms and global client solutions.',
    focus: 'Co-Founder · AI & Computer Vision',
  },
  {
    id: 'cofounder-sivakumar',
    name: 'Sivakumar.V.',
    role: 'Co-Founder & Chief Technology Officer',
    image: './assets/images/sivakumar-portrait.jpg',
    bio: 'Oversees software architecture, backend engineering, cloud systems, and scalable deployment pipelines across client deliveries and internal products.',
    focus: 'Co-Founder · Cloud & Systems',
  },
  {
    id: 'vishal-rao',
    name: 'Vishal Rao M',
    role: 'Senior iOS Developer',
    image: './assets/images/team/member-09.jpg',
    bio: 'Architects high-performance native iOS applications using Swift, SwiftUI, and CoreData — delivering fluid 120 FPS Apple ecosystem experiences.',
    focus: 'Senior iOS · Swift & SwiftUI',
  },
  {
    id: 'shyam-ganesh',
    name: 'Shyam Ganesh.S',
    role: 'Network Engineer',
    image: './assets/images/team/member-10.jpg',
    bio: 'Designs, secures, and maintains resilient network infrastructure, server routing, and low-latency connectivity across Wildarion’s cloud and on-premise deployments.',
    focus: 'Network Engineering · Infrastructure',
  },
  {
    id: 'member-04',
    name: 'Suriya Priyan J.',
    role: 'Tech Team · Full-Stack Web Engineer',
    image: './assets/images/team/member-04.jpg',
    bio: 'Builds responsive frontends, interactive interfaces, and full-stack application modules with modern web frameworks.',
    focus: 'Full-Stack · React & APIs',
  },
  {
    id: 'member-05',
    name: 'Sanjay Ram. CK',
    role: 'Tech Team · Frontend & Interactive Systems Developer',
    image: './assets/images/team/member-05.jpg',
    bio: 'Engineers interactive web experiences, modern frontend architectures, and performance-tuned digital products.',
    focus: 'Tech Team · Web & Interactive UI',
  },
  {
    id: 'member-06',
    name: 'Kavusik',
    role: 'Tech Team · UI/UX Engineer & Product Strategist',
    image: './assets/images/team/member-06.jpg',
    bio: 'Leads product design systems, user experience architecture, and digital growth strategy across Wildarion and partner platforms.',
    focus: 'UI/UX Engineering · Product Design',
  },
  {
    id: 'member-07',
    name: 'Sivvasubramaniyan',
    role: 'Tech Team · Motion & Creative Technologist',
    image: './assets/images/team/member-07.jpg',
    bio: 'Builds interactive motion systems, visual assets, and frontend creative tooling for high-engagement web launches.',
    focus: 'Motion Systems · Creative Tech',
  },
  {
    id: 'member-08',
    name: 'Sivamoorthy',
    role: 'Tech Team · Backend & API Developer',
    image: './assets/images/team/member-08.jpg',
    bio: 'Develops core software services, database integrations, and performance optimizations across client and internal platforms.',
    focus: 'Backend · APIs & Databases',
  },
  {
    id: 'member-10',
    name: 'Shyam Ganesh S',
    role: 'Senior Network Engineer',
    image: './assets/images/team/member-10.jpg',
    bio: 'Architects, secures, and maintains high-reliability network infrastructure, cloud connectivity, and enterprise routing systems across Wildarion deployments.',
    focus: 'Senior Network · Infrastructure & Security',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description:
      'We immerse ourselves in your business, audience, and goals. Through focused workshops, we craft a strategic blueprint for success.',
    shape: 'forme--sceau forme--lavande',
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description:
      'Wireframes evolve into high-fidelity prototypes. We test, iterate, and refine until every interaction feels intuitive.',
    shape: 'forme--fleur forme--papaye',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Clean, scalable code with modern frameworks. Every line is engineered and optimized for speed, reliability, and accessibility.',
    shape: 'forme--etoile-huit forme--citron',
  },
  {
    step: '04',
    title: 'Launch & Optimize',
    description:
      'We deploy with precision, monitor live performance, and iterate based on real user data and business outcomes.',
    shape: 'forme--trefle forme--vert',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What does Wildarion Technologies specialize in?',
    a: 'We build intelligent software across four core disciplines: AI & Computer Vision (CEPTRON, FONSI), Brand & UI/UX Design (QYNTEX Waters, Wildarion Ads), Web & Mobile Apps (MaxSpeed Lift, FuelRush, RideDrag, PlatzZonr on Google Play), and Cloud & Business Automation.',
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
    q: 'What is your typical project workflow?',
    a: 'Every engagement follows our battle-tested 4-step workflow refined across 15+ projects: Discovery & Strategy, Design & Prototyping, Development, and Launch & Optimize.',
  },
  {
    q: 'How can we start a project or send a request to Wildarion?',
    a: 'All project inquiries and messages go directly to our official WhatsApp line at +91 94459 30434. Fill out the form below or tap any WhatsApp CTA to message us instantly.',
  },
];

export interface CareerOpening {
  id: string;
  title: string;
  type: 'Full-Time' | 'Internship';
  location: string;
  team: string;
  stack: string[];
  summary: string;
  shapeClass: string;
}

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
    shapeClass: 'forme--sceau forme--lavande',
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
    shapeClass: 'forme--etoile-huit forme--citron',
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
    shapeClass: 'forme--trefle forme--vert',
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
    shapeClass: 'forme--fleur forme--papaye',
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
};
