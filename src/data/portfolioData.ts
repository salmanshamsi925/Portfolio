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
  subtitle: string;
  iconName: 'code' | 'cpu' | 'shield' | 'wrench';
  colSpan: string;
  accent: 'cyan' | 'indigo';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeType: 'flagship' | 'award' | 'impact';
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
  type: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration: string;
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
  badge: 'Open to AI, Software Development & Cybersecurity Internships / Trainee Roles',
  name: 'Salman Ahmed',
  headline: 'AI & Full-Stack Software Developer | BS Artificial Intelligence',
  subheadline:
    'Final-year BS AI student (CGPA 3.49/4.00) building scalable AI-powered web and SaaS applications with Python, FastAPI, React, and TypeScript, alongside foundational Blue Team cybersecurity.',
  resumeUrl: '/Salman_Ahmed_CV.pdf',
  location: 'Sindh, Pakistan',
  email: 'salmanshamsi925@gmail.com',
  phoneDisplay: '+92 311-3599323',
  phoneHref: 'tel:+923113599323',
  whatsappHref: 'https://wa.me/923113599323',
  linkedinUrl: 'https://www.linkedin.com/in/salman-ahmed-shamsi',
};

export const QUICK_STATS: StatItem[] = [
  { highlight: '3.49 / 4.00', label: 'CGPA' },
  { highlight: '3rd Place', label: 'QUEST Plugin Day' },
  { highlight: 'Regional Qualifier', label: 'Digital Pakistan Cyber Hackathon' },
  { highlight: 'ISPR & TCF', label: 'Intern' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-web',
    title: 'Programming & Web',
    subtitle: 'Core languages and modern web standards for production interfaces and services',
    iconName: 'code',
    colSpan: 'lg:col-span-7',
    accent: 'cyan',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frameworks-ai',
    title: 'Frameworks & AI',
    subtitle: 'Full-stack application frameworks, API design, and applied intelligence',
    iconName: 'cpu',
    colSpan: 'lg:col-span-5',
    accent: 'indigo',
    skills: [
      'React',
      'FastAPI',
      'REST APIs',
      'Machine Learning & Deep Learning (Foundational)',
      'Data Analytics',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity (Foundational)',
    subtitle: 'Defensive security fundamentals, threat awareness, and event inspection',
    iconName: 'shield',
    colSpan: 'lg:col-span-5',
    accent: 'indigo',
    skills: ['Kali Linux (Basic)', 'Capture The Flag (CTF)', 'Blue Team Basics', 'Log Analysis'],
  },
  {
    id: 'tools-workflows',
    title: 'Tools & Workflows',
    subtitle: 'Version control, collaborative shipping, and modern engineering velocity',
    iconName: 'wrench',
    colSpan: 'lg:col-span-7',
    accent: 'cyan',
    skills: ['Git', 'GitHub', 'AI-Assisted Development Workflows'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecovision-ai',
    title: 'EcoVision-AI',
    subtitle: 'Full-Stack Climate Intelligence Platform',
    badge: 'Featured Flagship',
    badgeType: 'flagship',
    techStack: ['React', 'TypeScript', 'Three.js', 'Leaflet', 'Python FastAPI'],
    summary:
      'Visualizes live Open-Meteo weather data across 14 districts in Sindh and Pakistan; features historical climate trend regression (1980–2025), anomaly detection, neural sequence forecasting (2026–2040), IPCC CMIP6 scenarios, a 2050 Policy Lab Simulator, and an integrated ClimateGPT chatbot.',
    highlights: [
      'Live Open-Meteo weather telemetry and interactive spatial mapping across 14 districts in Sindh and Pakistan via Leaflet and Three.js.',
      'Historical climate trend regression (1980–2025) paired with statistical anomaly detection.',
      'Neural sequence forecasting (2026–2040) aligned with IPCC CMIP6 climate projection scenarios.',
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
    badge: 'Award-Winning · 3rd Position, QUEST Plugin Day (Apr 2026)',
    badgeType: 'award',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    summary:
      'Scalable multi-tenant SaaS platform supporting 10+ restaurants with table-based QR ordering and subscription management. Recognized for commercial viability and system design.',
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
    title: 'Interactive Math Solver & Classroom Projector Tool',
    subtitle: 'High-Visibility Instructional & Problem-Solving Suite',
    badge: 'EdTech Accessibility Tool',
    badgeType: 'impact',
    techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
    summary:
      'Interactive mathematics problem-solving application with graphing, camera, and digital pen utilities designed to improve visibility for students seated far from the classroom board.',
    highlights: [
      'Purpose-built classroom projector interface enhancing legibility for students seated far from the board.',
      'Interactive mathematics problem-solving engine powered by Python with live step-by-step clarity.',
      'Integrated graphing tools, camera input support, and digital pen annotation utilities for live lectures.',
    ],
    architectureNotes:
      'Python computation layer paired with a responsive HTML5/CSS3/JavaScript canvas and media utility workspace optimized for large-screen projection.',
    impactMetric: 'Graphing · Camera · Digital Pen',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tcf-intern',
    role: 'Remote Ambassador Intern',
    organization: 'The Citizens Foundation (TCF)',
    period: '6 Weeks, 2026 (Certified)',
    type: 'Certified Internship',
    description:
      'Led digital outreach and community engagement campaigns supporting TCF educational initiatives.',
    highlights: [
      'Planned and executed structured digital awareness campaigns supporting educational access.',
      'Coordinated community engagement efforts remotely while meeting weekly outreach milestones.',
    ],
  },
  {
    id: 'ispr-intern',
    role: 'Winter Intern',
    organization: 'Inter-Services Public Relations (ISPR)',
    period: '6 Weeks, 2025 (Certified)',
    type: 'Certified Internship',
    description:
      'Completed structured internship focused on institutional communication, teamwork, and professional operations.',
    highlights: [
      'Collaborated within structured teams on institutional communication workflows and operational tasks.',
      'Demonstrated professional discipline, deadline ownership, and cross-team coordination.',
    ],
  },
  {
    id: 'cstar-finance',
    role: 'Finance Secretary',
    organization: 'C-STAR Society, BBS-UTECH',
    period: 'University Leadership',
    type: 'Leadership Role',
    description:
      'Managed society budgets, event funding, and transparent financial record-keeping for student technical activities.',
    highlights: [
      'Oversaw budget planning and resource allocation for technical workshops and student events.',
      'Maintained transparent financial ledgers and accountability reporting across society initiatives.',
    ],
  },
];

export const EDUCATION = {
  degree: 'BS Artificial Intelligence',
  status: 'Expected Graduation: 2027 · 7th Semester',
  institution:
    'Benazir Bhutto Shaheed University of Technology and Skill Development (BBS-UTECH), Khairpur Mirs',
  cgpa: '3.49 / 4.00',
};

export const CERTIFICATIONS: CertificationItem[] = [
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
  {
    id: 'dit-iba',
    title: 'Diploma in Computer / Information Technology',
    issuer: 'IBA',
    duration: '1 Year',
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
