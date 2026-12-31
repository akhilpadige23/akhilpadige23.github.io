export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type ProjectAccent = 'moneyflow' | 'jarvis' | 'events-hub';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'live' | 'in-development' | 'portal';
  accent: ProjectAccent;
  statusLabel: string;
  summary: string;
  detailDescription: string;
  features: string[];
  liveUrl?: string;
  liveLabel?: string;
  linkNote?: string;
  logoUrl?: string;
  image: string;
  imageAlt: string;
  fallbackLabel: string;
  featuredSpan: 'wide' | 'narrow' | 'full';
}

export interface SkillItem {
  name: string;
  context: string;
  note?: string;
  accentHex: string;
  iconKey: 'python' | 'web' | 'react' | 'git' | 'supabase' | 'ai' | 'cloud';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  accentTextClass: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  detail: string;
  highlightLabel?: string;
  highlight?: string;
  nodeClass: string;
  accentTextClass: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  type: 'Certificate of Completion' | 'Certificate of Participation' | 'Course Completion Certificate';
  issuedDate: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
  highlights?: string[];
  accentTone: 'gold' | 'teal';
}

export const PROFILE = {
  name: 'Akhil Padige',
  shortRole: 'Aspiring Forward Deployed Engineer',
  heroIntro:
    "I'm a B.Tech Computer Science (Data Science) student exploring AI, cloud computing, and software development through hands-on projects.",
  email: 'akhil.padige23@gmail.com',
  githubUrl: 'https://github.com/akhilpadige23',
  githubHandle: 'github.com/akhilpadige23',
  linkedinUrl: 'https://www.linkedin.com/in/akhil-padige-2a7490443',
  linkedinLabel: 'linkedin.com/in/akhil-padige-2a7490443',
  websiteUrl: 'https://akhilpadige23.github.io',
  heroImage: '/src/assets/images/hero_engineering_studio_1798710193610.jpg',
  heroImageAlt:
    'Minimalist matte black geometric architectural forms lit by cool steel-blue rim light representing software engineering and data systems',
  interests: [
    { label: 'Artificial Intelligence', dotClass: 'bg-purple-400' },
    { label: 'Cloud Computing', dotClass: 'bg-sky-400' },
    { label: 'Software Development', dotClass: 'bg-emerald-400' },
    { label: 'Automation', dotClass: 'bg-amber-400' },
  ],
  aboutParagraphs: [
    "I'm a first-year B.Tech CSE (Data Science) student at Malla Reddy Deemed to be University who learns best by building real projects.",
    "I enjoy turning everyday ideas into simple, useful software—growing step by step in Python, React, Git, Supabase, AI, and cloud computing as I work toward becoming a Forward Deployed Engineer.",
  ],
  principles: [
    {
      index: '01',
      title: 'Build to understand',
      body: 'Concepts click faster when turned into working software rather than staying in lecture notes.',
      accentClass: 'text-blue-400',
    },
    {
      index: '02',
      title: 'Solve practical problems',
      body: 'From tracking personal budgets to organizing campus events, projects should serve a clear real need.',
      accentClass: 'text-purple-400',
    },
    {
      index: '03',
      title: 'Stay honest about craft',
      body: 'Focus on steady progress, clean fundamentals, and shipping things that work reliably.',
      accentClass: 'text-teal-400',
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'development',
    index: '01',
    title: 'Programming & Web',
    description: 'Core languages I build with.',
    accentTextClass: 'text-cyan-400',
    items: [
      {
        name: 'Python',
        context: 'Scripting, data & automation.',
        accentHex: '#FACC15',
        iconKey: 'python',
      },
      {
        name: 'HTML, CSS & JavaScript',
        context: 'Responsive, interactive websites.',
        accentHex: '#FB923C',
        iconKey: 'web',
      },
      {
        name: 'React',
        context: 'Modern component-based UIs.',
        accentHex: '#22D3EE',
        iconKey: 'react',
      },
    ],
  },
  {
    id: 'workflow',
    index: '02',
    title: 'Workflow & Backend',
    description: 'Version control & app data.',
    accentTextClass: 'text-emerald-400',
    items: [
      {
        name: 'Git & GitHub',
        context: 'Code management & deployment.',
        accentHex: '#F97316',
        iconKey: 'git',
      },
      {
        name: 'Supabase',
        context: 'Auth & database workflows.',
        accentHex: '#34D399',
        iconKey: 'supabase',
      },
    ],
  },
  {
    id: 'emerging',
    index: '03',
    title: 'AI & Cloud',
    description: 'What I am actively exploring.',
    accentTextClass: 'text-purple-400',
    items: [
      {
        name: 'AI Tools & Integration',
        context: 'Workflows & local AI experiments.',
        accentHex: '#A78BFA',
        iconKey: 'ai',
      },
      {
        name: 'Cloud Computing',
        context: 'Hosting & cloud fundamentals.',
        note: 'Currently Learning',
        accentHex: '#60A5FA',
        iconKey: 'cloud',
      },
    ],
  },
];

export interface ToolStackItem {
  id:
    | 'chatgpt'
    | 'claude'
    | 'perplexity'
    | 'antigravity'
    | 'google-stitch'
    | 'google-ai-studio'
    | 'vercel'
    | 'render'
    | 'supabase';
  name: string;
  category: string;
  reason: string;
  accentHex: string;
  surfaceClass: string;
}

export const AI_TOOLS_STACK: ToolStackItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Assistant',
    reason: 'Brainstorming ideas, quick debugging, explaining concepts step by step, and refining everyday workflows.',
    accentHex: '#10A37F',
    surfaceClass: 'border-emerald-400/20 bg-emerald-500/[0.06]',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Coding & Reasoning',
    reason: 'Deep coding assistance, structured problem breakdown, refactoring, and analyzing longer technical documents.',
    accentHex: '#D97757',
    surfaceClass: 'border-orange-400/20 bg-orange-500/[0.06]',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    category: 'AI Research',
    reason: 'Fast, source-backed research for technical documentation, comparing tools, and learning new concepts.',
    accentHex: '#22D3EE',
    surfaceClass: 'border-cyan-400/20 bg-cyan-500/[0.06]',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'Agentic Development',
    reason: 'Agentic coding workflows to plan, scaffold, and iterate faster across multi-file student projects.',
    accentHex: '#A78BFA',
    surfaceClass: 'border-purple-400/20 bg-purple-500/[0.06]',
  },
  {
    id: 'google-stitch',
    name: 'Google Stitch',
    category: 'UI Design',
    reason: 'Exploring clean interface layouts and visual directions quickly before implementing them in code.',
    accentHex: '#60A5FA',
    surfaceClass: 'border-blue-400/20 bg-blue-500/[0.06]',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'AI Prototyping',
    reason: 'Testing prompts, experimenting with Gemini models, and building interactive web prototypes.',
    accentHex: '#818CF8',
    surfaceClass: 'border-indigo-400/20 bg-indigo-500/[0.06]',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Frontend Hosting',
    reason: 'Zero-friction deployments and live preview URLs for modern web apps like Events Hub.',
    accentHex: '#F4F5F7',
    surfaceClass: 'border-white/20 bg-white/[0.05]',
  },
  {
    id: 'render',
    name: 'Render',
    category: 'Cloud Hosting',
    reason: 'Hosting backend services, APIs, and full-stack learning projects in the cloud.',
    accentHex: '#2DD4BF',
    surfaceClass: 'border-teal-400/20 bg-teal-500/[0.06]',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Backend & Auth',
    reason: 'User authentication, database storage, and backend workflows for web applications.',
    accentHex: '#34D399',
    surfaceClass: 'border-emerald-400/20 bg-emerald-500/[0.06]',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'moneyflow',
    index: '01',
    title: 'MoneyFlow',
    category: 'live',
    accent: 'moneyflow',
    statusLabel: 'Live Web App',
    summary:
      'A personal expense management application featuring budget tracking, expense categories, monthly visualizations, authentication, and dark mode.',
    detailDescription:
      'MoneyFlow helps organize everyday spending with structured expense categories, budget monitoring, and clear monthly visual breakdowns. It includes user authentication and a dark mode interface designed for calm daily use.',
    features: [
      'Budget tracking across personal spending targets',
      'Organized expense categories for clearer tracking',
      'Monthly visualizations to review spending patterns',
      'User authentication for individual accounts',
      'Dark mode interface for comfortable readability',
    ],
    liveUrl: 'https://akhilpadige23.github.io/updated-money-flow/',
    liveLabel: 'Open Live Demo',
    logoUrl: '/assets/moneyflow-logo.png',
    image: '/src/assets/images/project_moneyflow_visual_1798710192586.jpg',
    imageAlt: 'Layered smoked dark glass geometric plates evoking MoneyFlow monthly financial clarity',
    fallbackLabel: 'MoneyFlow',
    featuredSpan: 'wide',
  },
  {
    id: 'events-hub',
    index: '02',
    title: 'Events Hub',
    category: 'portal',
    accent: 'events-hub',
    statusLabel: 'Campus Event Management Portal',
    summary:
      'Developing a platform for campus event management, student registrations, authentication and host-controlled event publishing.',
    detailDescription:
      'Developing a platform for campus event management, student registrations, authentication, and host-controlled event publishing—bringing students and organizers together in one streamlined portal.',
    features: [
      'Campus event management and discovery',
      'Student registrations',
      'User authentication',
      'Host-controlled event publishing',
    ],
    liveUrl: 'https://events-hub-theta.vercel.app/',
    liveLabel: 'Open Live Demo',
    logoUrl: '/assets/events-hub-logo.svg',
    image: '/src/assets/images/project_events_hub_visual_1798710194463.jpg',
    imageAlt: 'Modern dark university campus atrium and tiered auditorium at dusk evoking Events Hub',
    fallbackLabel: 'Events Hub',
    featuredSpan: 'narrow',
  },
  {
    id: 'jarvis',
    index: '03',
    title: 'J.A.R.V.I.S.',
    category: 'in-development',
    accent: 'jarvis',
    statusLabel: 'In Development',
    summary:
      'A local AI desktop assistant project focused on voice interaction, application automation, and local AI models.',
    detailDescription:
      'An ongoing personal engineering project exploring how local AI models can power a responsive desktop assistant. Work centers on voice-driven interaction and automating everyday desktop application tasks without relying solely on external cloud services.',
    features: [
      'Voice interaction exploration for hands-free commands',
      'Desktop application automation workflows',
      'Experimentation with running local AI models',
    ],
    linkNote: 'No public repository or live demo published yet while core modules remain in development.',
    image: '/src/assets/images/project_jarvis_visual_1798710194021.jpg',
    imageAlt: 'Precision matte black acoustic sphere surrounded by concentric titanium rings representing J.A.R.V.I.S. voice interaction',
    fallbackLabel: 'J.A.R.V.I.S.',
    featuredSpan: 'full',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    institution: 'Malla Reddy Deemed to be University',
    program: 'B.Tech in Computer Science & Engineering (Data Science)',
    period: 'First-Year Student · Current',
    detail:
      'Building foundations across computer science, data science, software development, and practical project engineering.',
    nodeClass: 'bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.55)]',
    accentTextClass: 'text-blue-400',
  },
  {
    id: 'class-12',
    institution: 'Sahanu Junior College, Kompalli',
    program: 'Intermediate Education (Class 12)',
    period: 'Completed',
    detail: 'Graduated with strong academic standing prior to pursuing undergraduate engineering.',
    highlightLabel: 'Percentage',
    highlight: '91.2%',
    nodeClass: 'bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.55)]',
    accentTextClass: 'text-teal-400',
  },
  {
    id: 'class-10',
    institution: 'Keshava Reddy Concept School',
    program: 'Schooling (Class 10)',
    period: 'Completed',
    detail: 'Completed secondary schooling with strong academic performance.',
    highlightLabel: 'Grade',
    highlight: '9.7',
    nodeClass: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.55)]',
    accentTextClass: 'text-amber-400',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gradguru-career-guidance',
    title: 'Career Guidance Session',
    issuer: 'GradGuru Innovations',
    type: 'Certificate of Participation',
    issuedDate: 'December 14, 2026',
    fileUrl: '/assets/aistudio/Screenshot_2026-12-31_152214_f49a1bba.png',
    fileType: 'image',
    accentTone: 'gold',
  },
  {
    id: 'be10x-unlocking-claude',
    title: 'Unlocking Claude — Advanced AI Tools Session',
    issuer: 'be10x',
    type: 'Certificate of Completion',
    issuedDate: 'December 8, 2026',
    fileUrl: '/assets/aistudio/Screenshot_2026-12-31_152157_7c93491c.png',
    fileType: 'image',
    highlights: [
      'Advanced prompting techniques with Claude',
      'Building custom AI workflows and assistants',
      'Document analysis, research, and everyday task automation',
    ],
    accentTone: 'teal',
  },
  {
    id: 'be10x-ai-tools',
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10x',
    type: 'Certificate of Completion',
    issuedDate: 'December 6, 2026',
    fileUrl: '/assets/aistudio/Screenshot_2026-12-31_152143_0c539ca5.png',
    fileType: 'image',
    highlights: [
      'Creating presentations with AI workflows',
      'Data analysis assistance using AI tools',
      'Coding and debugging workflows with AI',
    ],
    accentTone: 'gold',
  },
  {
    id: 'iqx24-hackathon',
    title: 'IQX24 — National Level 24-Hour Hackathon',
    issuer: 'Malla Reddy Deemed to be University · Prajwal Students Club',
    type: 'Certificate of Participation',
    issuedDate: 'November 21–22, 2026',
    credentialId: 'SA-IQX24-0027-3AWD',
    verifyUrl: 'https://studentalumni.ai/verify',
    verifyLabel: 'Verify on StudentAlumni.ai',
    fileUrl: '/assets/aistudio/IQX24_certificate_47af2d08.jpg',
    fileType: 'image',
    highlights: [
      '24-hour national-level hackathon in collaboration with StudentAlumni.ai and ECHO',
      'Tracks included GenAI, HealthTech, FinTech, Smart Campus, and Open Innovation',
    ],
    accentTone: 'teal',
  },
  {
    id: 'infosys-intro-python',
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    type: 'Course Completion Certificate',
    issuedDate: 'October 29, 2026',
    verifyUrl: 'https://verify.onwingspan.com',
    verifyLabel: 'Verify on Wingspan',
    fileUrl: '/assets/aistudio/Screenshot_2026-12-31_152234_2399d95b.png',
    fileType: 'image',
    accentTone: 'gold',
  },
  {
    id: 'infosys-basics-python',
    title: 'Basics of Python',
    issuer: 'Infosys Springboard',
    type: 'Course Completion Certificate',
    issuedDate: 'October 28, 2026',
    verifyUrl: 'https://verify.onwingspan.com',
    verifyLabel: 'Verify on Wingspan',
    fileUrl: '/assets/aistudio/Screenshot_2026-12-31_152246_70c8de9f.png',
    fileType: 'image',
    accentTone: 'teal',
  },
];
