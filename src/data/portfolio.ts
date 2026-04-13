export type Theme = 'dark' | 'light';

export type SectionLink = {
  path: string;
  label: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type AboutHighlight = {
  title: string;
  detail: string;
};

export type SkillTrack = {
  key: 'backend' | 'frontend' | 'realtime' | 'ai';
  title: string;
  level: number;
  summary: string;
  tools: string[];
};

export type TimelineEntry = {
  kind: 'Experience' | 'Education' | 'Achievement';
  period: string;
  title: string;
  org: string;
  location: string;
  bullets: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  value: string;
};

export type FeaturedProject = {
  repo: string;
  title: string;
  category: string;
  summary: string;
  impact: string;
  stack: string[];
  wins: string[];
};

export type RouteCard = {
  title: string;
  path: string;
  summary: string;
};

export const profile = {
  name: 'Darshan T',
  role: 'Full-Stack Developer | Building Real-Time & AI-Powered Applications',
  shortRole: 'Full-Stack Developer',
  location: 'Karnataka, India',
  email: 'darshanaradhya20@gmail.com',
  github: 'https://github.com/Darshan2551',
  linkedin: 'https://www.linkedin.com/in/darshan2551',
  availability: 'Full-time roles first, internships as a secondary path',
  intro:
    'Backend-focused full-stack developer building secure APIs, real-time workflows, and AI-assisted products with a strong bias toward practical shipping.',
  status:
    'Currently completing MCA while targeting software engineering, backend, and full-stack roles.',
};

export const sectionLinks: SectionLink[] = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/journey', label: 'Journey' },
  { path: '/contact', label: 'Contact' },
];

export const quickStats: Stat[] = [
  { value: '41+', label: 'Public repositories on GitHub' },
  { value: '2', label: 'Internships in 2026' },
  { value: 'Top 10', label: 'Hydra Hacks 2025 finalist' },
  { value: '2026', label: 'MCA completion target' },
];

export const aboutHighlights: AboutHighlight[] = [
  {
    title: 'Backend-first engineering',
    detail:
      'Comfortable designing REST APIs, authentication flows, data models, and operational logic that hold up beyond demo scale.',
  },
  {
    title: 'Real-time product thinking',
    detail:
      'Built live dashboards, multiplayer interaction loops, and WebSocket-driven updates with attention to access control and state consistency.',
  },
  {
    title: 'AI integration with product discipline',
    detail:
      'Applies retrieval, document parsing, and model APIs to solve bounded user problems instead of adding AI as decoration.',
  },
  {
    title: 'Recruiter-friendly signal',
    detail:
      'Recent internships, active GitHub work, hackathon recognition, and projects that map directly to backend and full-stack hiring needs.',
  },
];

export const skillTracks: SkillTrack[] = [
  {
    key: 'backend',
    title: 'Backend, APIs, and data',
    level: 92,
    summary:
      'Secure API design, auth flows, role-based access, database integration, and deployment-aware server development.',
    tools: [
      'Node.js',
      'Express',
      'Python',
      'Flask',
      'REST APIs',
      'JWT',
      'Prisma',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQLite',
    ],
  },
  {
    key: 'frontend',
    title: 'Frontend product delivery',
    level: 84,
    summary:
      'Responsive interfaces with React and TypeScript, practical UI systems, and recruiter-friendly information hierarchy.',
    tools: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'Framer Motion',
      'Responsive Design',
    ],
  },
  {
    key: 'realtime',
    title: 'Realtime systems',
    level: 88,
    summary:
      'Socket-driven activity feeds, multiplayer rooms, presence updates, notifications, and low-latency synchronization.',
    tools: [
      'WebSockets',
      'Socket.IO',
      'Live feeds',
      'Matchmaking',
      'Presence',
      'Notifications',
    ],
  },
  {
    key: 'ai',
    title: 'AI and automation',
    level: 81,
    summary:
      'Document-aware chat, retrieval pipelines, embeddings, chatbot workflows, and Python automation for practical use cases.',
    tools: [
      'Gemini API',
      'LangChain',
      'RAG',
      'Embeddings',
      'Document parsing',
      'Telegram automation',
      'OpenCV',
    ],
  },
];

export const workflowTools = [
  'Git',
  'GitHub',
  'Docker',
  'VS Code',
  'Agile workflow',
  'Ubuntu',
  'Raspberry Pi',
  'Vite',
  'Next.js',
  'Clerk',
  'Node Cron',
];

export const timelineEntries: TimelineEntry[] = [
  {
    kind: 'Experience',
    period: 'Mar 2026 - Apr 2026',
    title: 'Software Engineer Intern',
    org: 'Landmine Soft',
    location: 'Remote',
    bullets: [
      'Engineered full-stack features using React.js and Python, contributing to a 15% engagement lift.',
      'Built secure REST APIs and integrated MySQL-backed data flows that reduced retrieval latency by 20%.',
    ],
  },
  {
    kind: 'Experience',
    period: 'Jan 2026 - May 2026',
    title: 'Python & Full Stack Intern',
    org: 'Mindset IT Solutions',
    location: 'Bangalore, India',
    bullets: [
      'Developed responsive web applications with Python and JavaScript across frontend and backend responsibilities.',
      'Optimized backend logic and fixed production issues, helping reduce post-deployment errors by 30%.',
    ],
  },
  {
    kind: 'Education',
    period: 'Dec 2024 - Jun 2026',
    title: 'Master of Computer Applications',
    org: 'The National Institute of Engineering',
    location: 'Mysore, India',
    bullets: [
      'Advanced application development track with focus on software systems, databases, and deployment readiness.',
    ],
  },
  {
    kind: 'Education',
    period: 'Aug 2021 - Aug 2024',
    title: 'Bachelor of Computer Applications',
    org: 'Seshadripuram College',
    location: 'Tumkur, India',
    bullets: [
      'Built the core programming and web development foundation that led into full-stack and backend project work.',
    ],
  },
  {
    kind: 'Achievement',
    period: '2025',
    title: 'Top 10 Finalist',
    org: 'Hydra Hacks Hackathon',
    location: 'Hackathon recognition',
    bullets: [
      'Recognized for project execution, teamwork, and technical problem-solving in a competitive hackathon setting.',
    ],
  },
  {
    kind: 'Achievement',
    period: '2023',
    title: '2nd Place',
    org: 'National Level FDP Competition',
    location: 'Competition recognition',
    bullets: [
      'Placed second by demonstrating strong technical execution and solution quality at the national level.',
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: profile.github,
    value: 'Darshan2551',
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    value: 'linkedin.com/in/darshan2551',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    value: profile.email,
  },
];

export const routeCards: RouteCard[] = [
  {
    title: 'About',
    path: '/about',
    summary:
      'Backend-first positioning, engineering strengths, and the skill story behind the work.',
  },
  {
    title: 'Projects',
    path: '/projects',
    summary:
      'Selected GitHub work focused on real-time systems, AI products, and production-minded full-stack execution.',
  },
  {
    title: 'Journey',
    path: '/journey',
    summary:
      'Internships, education, achievements, and the evidence that supports role readiness.',
  },
  {
    title: 'Contact',
    path: '/contact',
    summary:
      'Direct contact paths, availability context, and a recruiter-friendly outreach flow.',
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    repo: 'REAL-TIME-CLIENT-PROJECT-DASHBOARD',
    title: 'Real-Time Client Project Dashboard',
    category: 'Secure internal platform',
    summary:
      'Full-stack dashboard with strict API-level RBAC, JWT refresh token rotation, role-filtered activity feeds, notifications, and overdue task scheduling.',
    impact:
      'Best proof of Darshan’s backend maturity: ownership-aware access control, persistent activity history, and real-time delivery from schema to UI.',
    stack: [
      'React',
      'TypeScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Socket.IO',
      'JWT',
    ],
    wins: ['RBAC', 'Refresh tokens', 'Live feed', 'Docker-ready'],
  },
  {
    repo: 'chat-with-pdf',
    title: 'Chat With Your PDF',
    category: 'AI document assistant',
    summary:
      'Authenticated Next.js application that ingests PDF, DOCX, and PPTX files, stores embeddings, and answers questions strictly from user-owned document context.',
    impact:
      'Strong hiring signal for AI product work because it combines auth, storage, retrieval, prompting discipline, and production-minded file handling.',
    stack: [
      'Next.js',
      'React',
      'Tailwind',
      'Prisma',
      'PostgreSQL',
      'Clerk',
      'Gemini',
    ],
    wins: ['RAG flow', 'Streaming answers', 'File processing', 'Dark mode'],
  },
  {
    repo: 'bouncegame',
    title: 'Bounce Arena',
    category: 'Realtime multiplayer game',
    summary:
      'Socket-based multiplayer experience with lobby flows, matchmaking, server-authoritative physics, AI fallback, leaderboards, and canvas gameplay.',
    impact:
      'Shows that Darshan can handle concurrency-heavy interaction design, state sync, and polished frontend delivery without losing system reliability.',
    stack: [
      'React',
      'Canvas',
      'Tailwind',
      'Framer Motion',
      'Node.js',
      'Express',
      'Socket.IO',
    ],
    wins: ['Realtime sync', 'Matchmaking', 'AI fallback', 'Leaderboard'],
  },
  {
    repo: 'JobHunter',
    title: 'Job Hunter',
    category: 'Automation + dashboard',
    summary:
      'Python-based job alert workflow with Telegram delivery, scheduled scraping, a Flask dashboard, and persistent storage for sent opportunities.',
    impact:
      'Useful supporting project because it reflects automation thinking, practical backend scripting, and a direct product loop around a real user need.',
    stack: [
      'Python',
      'Flask',
      'Requests',
      'SQLite',
      'GitHub Actions',
      'Telegram',
    ],
    wins: ['Automation', 'Alerts', 'Dashboard', 'Scheduler'],
  },
];
