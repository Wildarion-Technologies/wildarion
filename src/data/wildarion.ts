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
  discipline: 'ai' | 'brand' | 'web' | 'cloud';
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
  id: 'ai' | 'brand' | 'web' | 'cloud';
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
    discipline: 'brand',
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
    discipline: 'brand',
  },
  {
    id: 'fuelme',
    name: 'FuelMe',
    category: '0% Fee UPI Creator Platform',
    group: 'live',
    status: 'Live Website',
    overview:
      'The Indian alternative to Buy Me a Coffee — instant UPI support (GPay, PhonePe, Paytm) directly to creators with 0% platform cut.',
    image: './assets/images/projects/kaushal/fuelme.jpg',
    url: 'https://kaushalboii.github.io/FuelMe/',
    location: 'FinTech · Creator Economy',
    discipline: 'web',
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
    id: '3d-ticket-booking',
    name: 'Cinescape · 3D Ticket Booking',
    category: '3D Cinema & Seat Preview',
    group: 'live',
    status: 'Live Website',
    overview:
      'Inspect exact seat distance, screen curvature, and eye-level sightlines in 3D before reserving your seat, paired with a tactile 3D pass.',
    image: './assets/images/projects/kaushal/3d-ticket-booking.png',
    url: 'https://kaushalboii.github.io/3d-ticket-booking/',
    location: '3D Web · Booking UI',
    discipline: 'web',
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
    id: 'mydiary',
    name: 'MyDiary · 19 Volumes',
    category: 'Interactive 3D Bookshelf',
    group: 'live',
    status: 'Live Experience',
    overview:
      'A tactile 3D bookshelf archive spanning 19 volumes of memories, with spine inspection, smooth shelf scrubbing, and editorial typography.',
    image: './assets/images/projects/kaushal/mydiary.jpg',
    url: 'https://kaushalboii.github.io/MyDiary/',
    location: 'Interactive · 3D Archive',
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
    id: 'mini-battle',
    name: 'Mini Battle Arcade',
    category: '3D Racing & Physics Games',
    group: 'live',
    status: 'Playable Arcade',
    overview:
      'Dual-title arcade collection featuring 3D circuit racing with manual transmission & Wi-Fi multiplayer plus soft-body physics merge puzzle.',
    image: './assets/images/projects/kaushal/mini-battle.jpg',
    url: 'https://kaushalboii.github.io/mini-battle/',
    location: 'WebGL · Multiplayer Game',
    discipline: 'web',
  },
  {
    id: 'ascii-mmorpg',
    name: 'Iron Crown · ASCII MMORPG',
    category: 'Open-World Terminal RPG',
    group: 'live',
    status: 'Playable Game',
    overview:
      'An open-world ASCII art MMORPG set in The Realm in Winter with CRT phosphor modes, battlegrounds, and keyboard navigation.',
    image: './assets/images/projects/kaushal/ascii-mmorpg.jpg',
    url: 'https://kaushalboii.github.io/Open-world-ASCII-MMORPG/',
    location: 'ASCII Engine · RPG',
    discipline: 'web',
  },
  {
    id: 'nightclimb',
    name: 'Nightclimb',
    category: 'Atmospheric ASCII Platformer',
    group: 'live',
    status: 'Playable Game',
    overview:
      'A moody monochrome ASCII vertical ascent game with dynamic torchlight shaders, CRT toggle, and synthesized SFX.',
    image: './assets/images/projects/kaushal/nightclimb.jpg',
    url: 'https://kaushalboii.github.io/Nightclimb/',
    location: 'Game · CRT Shader',
    discipline: 'web',
  },
  {
    id: 'sliceit',
    name: 'SliceIt! Arcade',
    category: 'Arcade Fruit Blade',
    group: 'live',
    status: 'Playable Game',
    overview:
      'High-speed arcade fruit slicer with Classic, Zen, and Time Attack modes, cyber neon blades, and combo multipliers.',
    image: './assets/images/projects/kaushal/sliceit.jpg',
    url: 'https://kaushalboii.github.io/SliceIt/',
    location: 'Canvas · Arcade Game',
    discipline: 'web',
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
    discipline: 'ai',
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
    discipline: 'cloud',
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
    id: 'voluntess',
    name: 'Voluntess',
    category: 'Community & NGO Platform',
    group: 'products',
    status: 'Research / Concept',
    overview:
      'A volunteer-management platform designed to connect volunteers, NGOs, and community-service initiatives.',
    location: 'Community',
    discipline: 'web',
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
    projectIds: ['ceptron', 'fonsi', 'sarvesh-portfolio'],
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
    projectIds: ['qyntex-water', 'wildarion-advertisements', 'maxspeed-lift'],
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
      'Android & Mobile Apps (PlatzZonr)',
      'E-commerce Solutions',
    ],
    ctaLabel: 'Launch your digital product',
    verb: 'Go Digital',
    projectIds: ['maxspeed-lift', 'fuelrush', 'ridedrag'],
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
      'Performance & Launch Optimization',
    ],
    ctaLabel: 'Scale your architecture',
    verb: 'Scale Systems',
    projectIds: ['zonr', 'sivakumar-portfolio', 'ceptron'],
  },
];

export const TEAM_MEMBERS: WildarionTeamMember[] = [
  {
    id: 'founder',
    name: 'M Kaushal Maran',
    role: 'Founder · Manager & Tech Lead',
    image: './assets/images/team/member-03.jpg',
    bio: 'Coordinates engineering sprints, technical execution, and delivery quality across web, mobile, and automation engagements.',
    focus: 'Founder · Tech Lead · Delivery',
  },
  {
    id: 'cofounder-sarvesh',
    name: 'M Sarvesh Maran',
    role: 'Co-Founder · AI Architect',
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
    focus: 'Co-Founder · Systems & Cloud',
  },
  {
    id: 'member-04',
    name: 'Suriya Priyan J.',
    role: 'Tech Team',
    image: './assets/images/team/member-04.jpg',
    bio: 'Builds responsive frontends, interactive interfaces, and full-stack application modules with modern web frameworks.',
    focus: 'Full-Stack · Web Apps',
  },
  {
    id: 'member-05',
    name: 'Sanjay Ram. CK',
    role: 'Media Team',
    image: './assets/images/team/member-05.jpg',
    bio: 'Crafts visual storytelling, digital media assets, and campaign visuals that give every brand launch sharp clarity.',
    focus: 'Visual Media · Campaigns',
  },
  {
    id: 'member-06',
    name: 'Kavusik',
    role: 'Creative Director & Social Media Manager',
    image: './assets/images/team/member-06.jpg',
    bio: 'Shapes brand identity, creative direction, and social campaign strategy for Wildarion and partner brands.',
    focus: 'Creative Direction · Social',
  },
  {
    id: 'member-07',
    name: 'Sivvasubramaniyan',
    role: 'Media Team',
    image: './assets/images/team/member-07.jpg',
    bio: 'Produces digital creative assets, motion graphics, and brand content tailored for high-engagement channels.',
    focus: 'Motion · Creative Production',
  },
  {
    id: 'member-08',
    name: 'Sivamoorthy',
    role: 'Tech Team — Technology & Development',
    image: './assets/images/team/member-08.jpg',
    bio: 'Contributes to core software development, API integration, and performance optimization across client platforms.',
    focus: 'Development · APIs',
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

export const CONTACT_INFO = {
  brand: 'WILDARION TECHNOLOGIES',
  address: 'VELAPADI, VELLORE, TAMIL NADU, INDIA',
  email: 'wildarion.team@gmail.com',
  whatsapp: WHATSAPP_DISPLAY,
  whatsappNumber: WHATSAPP_NUMBER,
  qrImage: './assets/images/location-qr.png',
};
