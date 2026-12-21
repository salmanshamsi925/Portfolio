export interface NavLinkItem {
  id: string;
  label: string;
}

export interface StatItem {
  label: string;
  highlight: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'neural' | 'react' | 'shield' | 'terminal';
  accent: 'cyan' | 'indigo';
  skills: string[];
  badgeNote?: string;
}

export type ProjectCategory =
  | 'Artificial Intelligence'
  | 'Full-Stack SaaS'
  | 'EdTech';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  filterCategory: ProjectCategory;
  categoryLabel: string;
  badge: string;
  badgeType: 'flagship' | 'award' | 'impact';
  awardRibbon?: string;
  imageUrl: string;
  demoVideoUrl?: string;
  ctaLabel: string;
  githubUrl: string;
  techStack: string[];
  summary: string;
  highlights: string[];
  architectureNotes: string;
  impactMetric: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  certified?: boolean;
  iconName: 'calendar' | 'globe' | 'users';
  accent: 'cyan' | 'indigo';
  tags: string[];
  highlights: string[];
  footerTag: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration: string;
}

export interface HonorCardItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  badges: string[];
  note?: string;
  actionLabel: string;
  actionType: 'certificate' | 'project' | 'transcript';
  iconName: 'shield' | 'trophy' | 'crest';
  previewImageUrl?: string;
}

export interface EventPhotoItem {
  id: string;
  caption: string;
  location: string;
  imageUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  detail: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  badge: 'OPEN TO AI, SOFTWARE DEV & CYBERSECURITY ROLES',
  name: 'Salman Ahmed',
  headline: 'AI & Full-Stack Software Developer | BS Artificial Intelligence',
  subheadline:
    'Final-year BS AI student (CGPA 3.49/4.00) at BBS-UTECH, Khairpur Mirs. Building scalable, production-ready AI-powered web applications and SaaS platforms with Python, FastAPI, React, and TypeScript, backed by foundational Blue Team cybersecurity.',
  resumeUrl: '/Salman_Ahmed_CV.pdf',
  portraitUrl: '/images/hero-salman.png',
  location: 'Sindh, Pakistan',
  email: 'salmanshamsi925@gmail.com',
  phoneDisplay: '+92 311-3599323',
  phoneHref: 'tel:+923113599323',
  whatsappHref: 'https://wa.me/923113599323',
  linkedinUrl: 'https://www.linkedin.com/in/salman-ahmed-shamsi',
  githubUrl: 'https://github.com/salmanshamsi925',
};

export const QUICK_STATS: StatItem[] = [
  { highlight: '3.49 / 4.00', label: 'CGPA (Academic Honors)' },
  { highlight: '3rd Place', label: 'QUEST Plugin Day' },
  { highlight: 'Regional Qualifier', label: "Cybersecurity Hackathon '26" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-backend',
    title: 'AI & BACKEND ENGINEERING',
    iconName: 'neural',
    accent: 'cyan',
    skills: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Machine Learning & Deep Learning (Foundational)',
      'Data Analytics',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
    ],
  },
  {
    id: 'frontend-web',
    title: 'FRONTEND & WEB DEVELOPMENT',
    iconName: 'react',
    accent: 'indigo',
    skills: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Three.js',
      'Leaflet.js',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY FOUNDATIONAL',
    iconName: 'shield',
    accent: 'cyan',
    badgeNote: 'Blue Team Focus',
    skills: [
      'Kali Linux (Basic)',
      'Capture The Flag (CTF)',
      'Blue Team Basics',
      'Network Log Analysis',
      'Wireshark',
      'Security Auditing',
    ],
  },
  {
    id: 'dev-tools',
    title: 'DEVELOPMENT TOOLS & WORKFLOWS',
    iconName: 'terminal',
    accent: 'indigo',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Linux CLI',
      'AI-Assisted Development',
      'API Testing (Postman)',
      'Docker (Basics)',
    ],
  },
];

export const PROJECT_FILTERS: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Artificial Intelligence',
  'Full-Stack SaaS',
  'EdTech',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecovision-ai',
    title: 'EcoVision-AI — Climate Platform',
    subtitle: 'Full-Stack Climate Intelligence Platform',
    filterCategory: 'Artificial Intelligence',
    categoryLabel: 'FULL-STACK AI // CLIMATE INTELLIGENCE',
    badge: 'Featured Flagship',
    badgeType: 'flagship',
    imageUrl: '/images/project-ecovision.jpeg',
    ctaLabel: 'Live Demo',
    githubUrl: 'https://github.com/salmanshamsi925',
    techStack: ['React', 'TypeScript', 'Three.js', 'Leaflet', 'Python FastAPI'],
    summary:
      'Built a full-stack climate analytics web app visualizing live Open-Meteo weather data across 14 Sindh districts. Features 1980–2025 historical regression, 2026–2050 neural forecasting, CMIP6 scenarios, and an integrated ClimateGPT AI assistant.',
    highlights: [
      'Live Open-Meteo weather telemetry and interactive spatial mapping across 14 districts in Sindh and Pakistan via Leaflet and Three.js.',
      'Historical climate trend regression (1980–2025) paired with statistical anomaly detection.',
      'Neural sequence forecasting (2026–2040 / 2050 horizon) aligned with IPCC CMIP6 climate projection scenarios.',
      'Interactive 2050 Policy Lab Simulator and integrated ClimateGPT chatbot for decision-support exploration.',
    ],
    architectureNotes:
      'Decoupled React + TypeScript frontend consuming a Python FastAPI analytical backend for real-time telemetry ingestion, regression modeling, and forecast inference.',
    impactMetric: '14 Districts · 1980–2050 Climate Horizon',
  },
  {
    id: 'qr-restaurant-saas',
    title: 'Multi-Tenant QR Restaurant SaaS',
    subtitle: 'Table-Based Ordering & Tenant Management Platform',
    filterCategory: 'Full-Stack SaaS',
    categoryLabel: 'MULTI-TENANT SAAS // WEB ARCHITECTURE',
    badge: '3rd Place — QUEST Plugin Day',
    badgeType: 'award',
    awardRibbon: '3RD PLACE — QUEST PLUGIN DAY',
    imageUrl: '/images/project-qrsaas.jpeg',
    ctaLabel: 'Case Study',
    githubUrl: 'https://github.com/salmanshamsi925',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    summary:
      'Developed a scalable multi-tenant platform supporting 10+ restaurants with table-based QR ordering, live order queues, and subscription management. Awarded 3rd Position at QUEST Nawabshah Plugin Day for commercial viability.',
    highlights: [
      'Multi-tenant architecture supporting 10+ restaurants with isolated store catalogs, menus, and live order queues.',
      'Table-based QR ordering flow reducing friction between dine-in guests and kitchen operations.',
      'Built-in subscription management workflows designed for SaaS onboarding and commercial scalability.',
      'Awarded 3rd Position at QUEST Plugin Day Competition (Apr 2026) for commercial viability and system design.',
    ],
    architectureNotes:
      'Component-driven React client integrated with REST APIs for tenant resolution, QR table routing, and subscription lifecycle management.',
    impactMetric: '10+ Restaurants · 3rd Place Winner',
  },
  {
    id: 'math-solver-projector',
    title: 'AI Math Solver & Classroom Projector',
    subtitle: 'High-Visibility Instructional & Problem-Solving Suite',
    filterCategory: 'EdTech',
    categoryLabel: 'EDTECH // COMPUTER VISION & AI',
    badge: 'EdTech Accessibility Tool',
    badgeType: 'impact',
    imageUrl: '/images/project-mathsolver.jpeg',
    ctaLabel: 'Watch Demo',
    githubUrl: 'https://github.com/salmanshamsi925',
    techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
    summary:
      'Created an interactive math solver and camera-based scanning application with graphing, digital pen utilities, and high-contrast projector rendering to assist students seated at the back of classrooms.',
    highlights: [
      'Purpose-built high-contrast classroom projector interface enhancing legibility for students seated far from the board.',
      'Interactive mathematics problem-solving engine powered by Python with live step-by-step clarity.',
      'Integrated graphing tools, camera-based scanning input, and digital pen annotation utilities for live lectures.',
    ],
    architectureNotes:
      'Python computation layer paired with a responsive HTML5/CSS3/JavaScript canvas and media utility workspace optimized for large-screen projection.',
    impactMetric: 'Graphing · Camera · Digital Pen',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ispr-intern',
    role: 'Winter Intern',
    organization: 'Inter-Services Public Relations (ISPR)',
    period: 'Winter 2025 • 6 Weeks',
    certified: true,
    iconName: 'calendar',
    accent: 'cyan',
    tags: ['Institutional Communications', 'Teamwork', 'Operations'],
    highlights: [
      'Completed structured internship program focused on institutional communication, teamwork, and professional operations.',
      'Participated in collaborative operations, group dynamics, and presentation workflows in a disciplined, high-scale environment.',
    ],
    footerTag: 'Verified Certification • Team Excellence',
  },
  {
    id: 'tcf-intern',
    role: 'Remote Ambassador Intern',
    organization: 'The Citizens Foundation (TCF)',
    period: 'Summer 2026 • 6 Weeks',
    certified: true,
    iconName: 'globe',
    accent: 'indigo',
    tags: ['Digital Outreach', 'Community Engagement', 'Leadership'],
    highlights: [
      'Led digital outreach and community engagement campaigns supporting TCF educational initiatives across Sindh.',
      'Mobilized regional student networks and awareness drives, earning official Ambassador Certificate for outstanding impact.',
    ],
    footerTag: 'Verified Ambassador • Social Impact',
  },
  {
    id: 'cstar-finance',
    role: 'Finance Secretary — C-STAR Society',
    organization: 'BBS-UTECH, Khairpur Mirs',
    period: '2025 – Present • Leadership Role',
    certified: false,
    iconName: 'users',
    accent: 'cyan',
    tags: ['Budget Management', 'Event Financing', 'Student Leadership'],
    highlights: [
      'Managed society budgets, event funding, and transparent financial records for student technical activities and university tech events.',
      'Co-organized university hackathons, coding competitions, and departmental tech seminars.',
    ],
    footerTag: 'Student Council Leadership',
  },
];

export const EDUCATION = {
  degree: 'BS Artificial Intelligence',
  status: 'Expected Graduation: 2027 · 7th Semester',
  institution:
    'Benazir Bhutto Shaheed University of Technology and Skill Development (BBS-UTECH), Khairpur Mirs',
  cgpa: '3.49 / 4.00',
};

export const HONORS_CARDS: HonorCardItem[] = [
  {
    id: 'cyber-hackathon-honor',
    category: 'CYBERSECURITY // COMPETITION',
    title: 'National Cybersecurity Hackathon Regional Qualifier',
    subtitle: 'Team BlockCipher-X • Blue Team Defense | Pearl Continental, Karachi • Dec 2026',
    badges: ['Top Regional Qualifier', 'CTF & Log Analysis', 'Network Hardening'],
    note: 'Completed a 3-day cybersecurity workshop & 2-day advanced training prior to qualifying for the Regional Round.',
    actionLabel: 'View Certificate',
    actionType: 'certificate',
    iconName: 'shield',
  },
  {
    id: 'quest-plugin-honor',
    category: 'SOFTWARE // AWARD',
    title: '3rd Place Winner — QUEST Plugin Day',
    subtitle: 'Multi-Tenant QR Restaurant SaaS | QUEST Nawabshah • April 2026',
    badges: ['3rd Place / 40+ Teams', 'System Architecture', 'Live Pitch & Demo'],
    actionLabel: 'View Project Details',
    actionType: 'project',
    iconName: 'trophy',
  },
  {
    id: 'academic-cgpa-honor',
    category: 'ACADEMIC EXCELLENCE',
    title: '3.49 CGPA — BS Artificial Intelligence',
    subtitle: 'BBS-UTECH, Khairpur Mirs • Expected 2027',
    badges: ['Academic Honors', 'Deep Learning & CV', 'Full-Stack AI'],
    actionLabel: 'View Transcripts',
    actionType: 'transcript',
    iconName: 'crest',
  },
];

export const EVENT_HIGHLIGHTS: EventPhotoItem[] = [
  {
    id: 'event-1',
    caption: 'NASTP Silicon 1',
    location: 'Tech Career Expo 2026',
    imageUrl: '/images/event-1.jpg',
  },
  {
    id: 'event-2',
    caption: 'Team Photo with Mentor',
    location: 'NASTP Karachi',
    imageUrl: '/images/event-2.jpg',
  },
  {
    id: 'event-3',
    caption: 'AshreiTech Academy',
    location: 'AI & Engineering Workshop',
    imageUrl: '/images/event-3.jpg',
  },
  {
    id: 'event-4',
    caption: 'PC Hotel Karachi',
    location: 'Digital Pakistan Cybersecurity Hackathon',
    imageUrl: '/images/event-4.jpg',
  },
  {
    id: 'event-5',
    caption: 'Career Expo',
    location: 'Industry Networking & Live Demos',
    imageUrl: '/images/event-5.jpg',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'dit-iba',
    title: 'Diploma in Computer / Information Technology',
    issuer: 'Sukkur IBA University, Khairpur Campus',
    duration: '1 Year',
  },
  {
    id: 'web-eng-iba',
    title: 'Web Engineering Certificate',
    issuer: 'Sukkur IBA University, Khairpur Campus',
    duration: '3 Months',
  },
  {
    id: 'python-bbsutech',
    title: 'Python Programming Certificate',
    issuer: 'BBS-UTECH, Khairpur Mirs',
    duration: '2 Months',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cyber-hackathon-2026',
    title: 'Regional Round Qualifier (Blue Team), Digital Pakistan Cybersecurity Hackathon 2026',
    organization: 'Team BlockCipher-X · Pearl-Continental Hotel, Karachi',
    date: 'Dec 2026',
    detail:
      'Qualified for the Regional Round competing in Blue Team defensive cybersecurity challenges.',
  },
  {
    id: 'quest-plugin-day-2026',
    title: '3rd Position, QUEST Plugin Day Competition',
    organization: 'QUEST Nawabshah',
    date: 'Apr 2026',
    detail:
      'Awarded 3rd place for the Multi-Tenant QR Restaurant SaaS platform, recognized for commercial viability and system design.',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', level: 'Professional' },
  { name: 'Urdu', level: 'Native' },
  { name: 'Sindhi', level: 'Native' },
  { name: 'German', level: 'Basic' },
];
