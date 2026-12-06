import portraitCardImg from '../assets/ramoo-portrait-card.jpg';
import portraitAvatarImg from '../assets/ramoo-portrait-avatar.jpg';

export interface NavLinkItem {
  id: 'intro' | 'approach' | 'works' | 'about';
  label: string;
  href: `#${string}`;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'x' | 'email';
  label: string;
  handle: string;
  url: string;
  isTodo?: boolean;
}

export interface CraftCardItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  chips: string[];
  ctaLabel: string;
}

export interface ProcessStepItem {
  number: string;
  label: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProjectPreviewFrame {
  id: string;
  title: string;
  caption: string;
  /** Replace with real imported image or /images/... path when captured */
  imageSrc?: string;
  alt: string;
  accent: string;
  layoutVariant: 'dashboard' | 'learning' | 'cards' | 'mobile' | 'system' | 'code';
  isPlaceholder: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  role: string;
  categories: string[];
  shortDescription: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  liveTodo?: boolean;
  accent: string;
  previews: [ProjectPreviewFrame, ProjectPreviewFrame, ProjectPreviewFrame];
}

export interface CompactProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  url?: string;
  githubUrl?: string;
  accent: string;
  isTodo?: boolean;
  todoNote?: string;
  previewVariant: ProjectPreviewFrame['layoutVariant'];
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  qualification: string;
  period: string;
  status: 'completed' | 'pursuing';
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  url?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const siteMeta = {
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://space-portfolio-nine.vercel.app',
  title: 'Ramoo Kachhee — AI/ML Student & Full Stack Developer',
  description:
    'Portfolio of Ramoo Kachhee — AI/ML student at SIRT Bhopal and full-stack developer collaborating on HyperLearningTech, Local Sathi, and thoughtful web systems.',
  themeColor: '#020305',
  ogImage: '/og-image.png',
};

export const introSequence = {
  namasteEmoji: '🙏',
  namasteText: 'Namaste! Welcome to My Creative Universe',
  brandName: 'CRAFTORA',
  brandTagline: 'Where Creativity Meets Technology.',
};

export const personalInfo = {
  firstName: 'Ramoo',
  fullName: 'Ramoo Kachhee',
  initials: 'RK',
  role: 'AI/ML Student & Full Stack Developer',
  heroSubtitle: 'AI/ML Student | Full Stack Developer',
  location: 'Bhopal, Madhya Pradesh, India',
  affiliation: 'SIRT — B.Tech AI & ML',
  email: 'ramookachhee@gmail.com',
  availability: {
    available: true,
    label: 'Available for Work',
  },
  greeting: 'Namaste',
  heroGreeting: "Hello, I'm Ramoo Kachhee",
  heroDescription:
    'I love transforming creative ideas into meaningful digital experiences through technology, intelligent systems, and modern web development.',
  heroInterests: [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'MongoDB',
    'AI & Machine Learning',
  ],
  heroPrimaryCta: 'Explore My Projects',
  heroSecondaryCta: "Let's Connect",
  shortBio:
    'A developer focused on building meaningful products, contributing to real-world software, and continuously improving through hands-on development experience.',
  aboutBio: [
    'I build software with a focus on products that solve real problems — from education platforms to community services and institutional systems.',
    'My work spans open source collaboration on HyperLearningTech, full stack applications like College Management System, and platform thinking with Local Sathi.',
    'I believe good development is grounded in contribution: thoughtful interfaces, clear architecture, and code that earns trust through consistency rather than spectacle.',
  ],
  avatarSrc: portraitAvatarImg,
  portraitSrc: portraitCardImg,
  portraitAlt: 'Portrait of Ramoo Kachhee, AI/ML Student and Full Stack Developer',
  resumeUrl: '', // TODO: Add resume PDF URL when available
};

export const navigationLinks: NavLinkItem[] = [
  { id: 'intro', label: 'Intro', href: '#intro' },
  { id: 'approach', label: 'Approach', href: '#approach' },
  { id: 'works', label: 'Works', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
];

export const socialLinks: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'RamuuXfree',
    url: 'https://github.com/RamuuXfree',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Ramoo Kachhee',
    url: 'https://www.linkedin.com/in/ramoo-kachhee-9b1616405/',
  },
  {
    id: 'x',
    label: 'X',
    handle: 'TODO: Add X profile URL',
    url: '', // TODO: Add X / Twitter profile URL
    isTodo: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'ramookachhee@gmail.com',
    url: 'mailto:ramookachhee@gmail.com',
  },
];

export const craftSection = {
  eyebrow: 'CAPABILITIES',
  title: 'The Craft',
  subtitle:
    'Technologies and engineering disciplines I practice across open-source education platforms and full-stack products.',
  cards: [
    {
      id: 'frontend-systems',
      eyebrow: '01 / THE INTERFACE',
      title: 'Frontend Engineering',
      description:
        'Responsive interfaces built with semantic structure, crisp typography, and smooth client-side navigation flows.',
      chips: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS'],
      ctaLabel: 'How I build',
    },
    {
      id: 'fullstack-architecture',
      eyebrow: '02 / THE SYSTEM',
      title: 'Full-Stack Applications',
      description:
        'Multi-role backends, REST endpoints, and live data flows designed around real user workflows and reliable state.',
      chips: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Socket.io'],
      ctaLabel: 'How I build',
    },
    {
      id: 'ui-ux-clarity',
      eyebrow: '03 / THE EXPERIENCE',
      title: 'UI/UX & Product Clarity',
      description:
        'Turning dense information — like exam syllabi and local service listings — into calm, scannable interfaces.',
      chips: ['Figma', 'Tailwind CSS', 'Accessibility', 'Light & Dark UI'],
      ctaLabel: 'How I build',
    },
    {
      id: 'open-source',
      eyebrow: '04 / THE COLLABORATION',
      title: 'Open Source & Review',
      description:
        'Shipping iterative pull requests, participating in code reviews, and improving live production repositories.',
      chips: ['Git', 'GitHub', 'Pull Requests', 'Code Review'],
      ctaLabel: 'How I build',
    },
    {
      id: 'ai-ml-foundation',
      eyebrow: '05 / THE FOUNDATION',
      title: 'AI & ML Studies',
      description:
        'Pursuing B.Tech in Artificial Intelligence & Machine Learning while integrating AI-assisted flows into learning tools.',
      chips: ['B.Tech AI/ML', 'AI Learning UX', 'TODO: ML Stack'],
      ctaLabel: 'How I build',
    },
    {
      id: 'tooling-deployment',
      eyebrow: '06 / THE DELIVERY',
      title: 'Tooling & Deployment',
      description:
        'Fast local iteration, strict TypeScript hygiene, and production cloud deployments with zero-warning builds.',
      chips: ['Vercel', 'npm', 'VS Code', 'TypeScript'],
      ctaLabel: 'How I build',
    },
  ] satisfies CraftCardItem[],
};

export const processSection = {
  eyebrow: 'HOW I WORK',
  title: 'A disciplined path from ambiguity to shipped software',
  subtitle:
    'Every project — whether a collaborative education platform or a full-stack web app — follows four deliberate stages.',
  steps: [
    {
      number: '01',
      label: 'UNDERSTAND',
      title: 'Map the real user need first',
      description:
        'Before touching components or schemas, I break down who the product serves — students navigating semester syllabi, customers booking local services, or faculty managing student records.',
      deliverable: 'Clear user journeys, edge-case notes, and scoped priorities',
    },
    {
      number: '02',
      label: 'ARCHITECT',
      title: 'Structure data, roles, and layout',
      description:
        'I design clean component hierarchies, multi-role permissions, and wireframe flows in Figma and TypeScript so the codebase stays calm and predictable as features expand.',
      deliverable: 'Typed data models, UI hierarchy, and responsive layout plan',
    },
    {
      number: '03',
      label: 'BUILD',
      title: 'Ship focused, reviewable increments',
      description:
        'Using React, Next.js, Tailwind CSS, and Node.js, I implement core features in clean pull requests — pairing responsive layouts with real-time APIs and accessible controls.',
      deliverable: 'Production-ready PRs, clean commits, and tested flows',
    },
    {
      number: '04',
      label: 'HAND OVER',
      title: 'Refine, optimize, and deploy',
      description:
        'I audit contrast, keyboard navigation, bundle weight, and mobile responsiveness, then ship to Vercel with clear documentation so teammates can build on top effortlessly.',
      deliverable: 'Deployed live app, performance polish, and clear README',
    },
  ] satisfies ProcessStepItem[],
  pullQuote:
    'Good development is grounded in contribution — clear architecture and thoughtful interfaces that earn trust through consistency.',
  ctaLabel: 'Explore how I work',
};

export const selectedWorkSection = {
  eyebrow: 'SELECTED WORK',
  title: 'Projects built to solve real problems',
  subtitle:
    'Live collaborations and full-stack builds. Click any project preview to inspect frames in detail — screenshot frames are marked where live captures can be dropped in.',
  projects: [
    {
      id: 'hyperlearningtech',
      title: 'HyperLearningTech',
      year: '2025 — Present',
      role: 'Collaborator / Contributor',
      categories: ['EdTech', 'Open Source', 'Next.js'],
      shortDescription:
        'AI-powered learning platform helping students master their syllabus with AI notes, mapped previous year questions, instant solutions, and topic-wise flows.',
      overview:
        'Hyper Learning helps students master their syllabus through AI-powered notes, mapped previous year questions, instant solutions, and interactive topic-wise learning experiences.',
      highlights: [
        'Frontend development across core learning flows and interfaces',
        'UI/UX improvements to hero section, header, and light mode visibility',
        'Feature development for content organization, discovery, and semester resources',
        'Product enhancements including creators page and course structure',
        'Open source collaboration through pull requests, reviews, and iterative workflows',
        'Performance improvements and design refinements across the platform',
      ],
      technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Git', 'GitHub'],
      githubUrl: 'https://github.com/imuniqueshiv/HyperLearningTech',
      liveUrl: 'https://www.hyperlearningtech.in/',
      accent: '#38bdf8',
      previews: [
        {
          id: 'hlt-1',
          title: 'Syllabus Mastery & AI Notes Flow',
          caption: 'TODO: Replace with screenshot of HyperLearningTech syllabus & AI notes view',
          alt: 'HyperLearningTech syllabus mastery and AI notes interface placeholder',
          accent: '#38bdf8',
          layoutVariant: 'learning',
          isPlaceholder: true,
        },
        {
          id: 'hlt-2',
          title: 'Course Discovery & Semester Resources',
          caption: 'TODO: Replace with screenshot of HyperLearningTech creators & semester pages',
          alt: 'HyperLearningTech course structure and semester resource organizer placeholder',
          accent: '#38bdf8',
          layoutVariant: 'cards',
          isPlaceholder: true,
        },
        {
          id: 'hlt-3',
          title: 'Hero, Header & Light Mode Polish',
          caption: 'TODO: Replace with screenshot of HyperLearningTech hero & navigation UI',
          alt: 'HyperLearningTech hero section and header refinement placeholder',
          accent: '#6366f1',
          layoutVariant: 'code',
          isPlaceholder: true,
        },
      ],
    },
    {
      id: 'local-sathi',
      title: 'Local Sathi',
      year: '2025',
      role: 'Creator & Full-Stack Developer',
      categories: ['Full Stack', 'Marketplace', 'Real-Time'],
      shortDescription:
        'Community platform connecting customers with trusted local service providers through multi-role dashboards and real-time booking updates.',
      overview:
        'A community platform connecting customers with trusted local service providers — built to solve real-world booking and discovery problems through platform thinking and user-focused design.',
      highlights: [
        'Real-world problem solving for local service discovery',
        'Multi-role platform architecture for customers, providers, and admins',
        'User-focused design across booking and dashboard flows',
        'Full-stack application architecture with real-time updates via Socket.io',
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      githubUrl: 'https://github.com/RamuuXfree/local-sathi-',
      liveUrl: '', // TODO: Add Local Sathi live deployment URL when hosted
      liveTodo: true,
      accent: '#6366f1',
      previews: [
        {
          id: 'ls-1',
          title: 'Local Service Discovery Feed',
          caption: 'TODO: Replace with screenshot of Local Sathi service discovery page',
          alt: 'Local Sathi local service discovery feed placeholder',
          accent: '#6366f1',
          layoutVariant: 'cards',
          isPlaceholder: true,
        },
        {
          id: 'ls-2',
          title: 'Multi-Role Customer & Provider Dashboards',
          caption: 'TODO: Replace with screenshot of Local Sathi provider/admin dashboard',
          alt: 'Local Sathi multi-role dashboard architecture placeholder',
          accent: '#38bdf8',
          layoutVariant: 'dashboard',
          isPlaceholder: true,
        },
        {
          id: 'ls-3',
          title: 'Real-Time Socket.io Booking Flow',
          caption: 'TODO: Replace with screenshot of Local Sathi live booking status view',
          alt: 'Local Sathi real-time booking flow placeholder',
          accent: '#34d399',
          layoutVariant: 'mobile',
          isPlaceholder: true,
        },
      ],
    },
    {
      id: 'college-management',
      title: 'College Management System',
      year: '2024',
      role: 'Developer',
      categories: ['Web App', 'Institutional', 'System Design'],
      shortDescription:
        'Institutional web application designed around student management workflows, administrative functionality, and clear record-keeping structure.',
      overview:
        'A full stack web application for college operations — designed around student management workflows, administrative functionality, and clear system design.',
      highlights: [
        'System design for institutional workflows',
        'Student management and record-keeping flows',
        'Administrative functionality for college operations',
        'Clean semantic structure with structured styling',
      ],
      technologies: ['HTML', 'CSS'],
      githubUrl: 'https://github.com/RamuuXfree/collage-mangement-system',
      liveUrl: '', // TODO: Add College Management System live URL if deployed
      liveTodo: true,
      accent: '#38bdf8',
      previews: [
        {
          id: 'cms-1',
          title: 'Student Record Management',
          caption: 'TODO: Replace with screenshot of College Management System student directory',
          alt: 'College Management System student records interface placeholder',
          accent: '#38bdf8',
          layoutVariant: 'system',
          isPlaceholder: true,
        },
        {
          id: 'cms-2',
          title: 'Administrative Operations View',
          caption: 'TODO: Replace with screenshot of administrative controls panel',
          alt: 'College Management System administrative view placeholder',
          accent: '#6366f1',
          layoutVariant: 'dashboard',
          isPlaceholder: true,
        },
        {
          id: 'cms-3',
          title: 'Institutional Workflow Structure',
          caption: 'TODO: Replace with screenshot of course and attendance workflow',
          alt: 'College Management System institutional workflow placeholder',
          accent: '#38bdf8',
          layoutVariant: 'code',
          isPlaceholder: true,
        },
      ],
    },
  ] satisfies ProjectItem[],
};

export const moreWorkSection = {
  eyebrow: 'MORE WORK & ROADMAP',
  title: 'Additional builds & upcoming slots',
  subtitle:
    'Alongside my main projects, this portfolio itself is an active engineering lab — plus reserved slots for upcoming AI/ML and full-stack releases.',
  items: [
    {
      id: 'space-portfolio',
      title: 'Space Portfolio (This Site)',
      category: 'Interactive Web / Three.js',
      year: '2026',
      summary:
        'Personal cosmic portfolio built with React, TypeScript, Three.js, GSAP ScrollTrigger, Lenis, and accessible motion.',
      url: 'https://space-portfolio-nine.vercel.app',
      githubUrl: 'https://github.com/RamuuXfree',
      accent: '#38bdf8',
      previewVariant: 'code',
    },
    {
      id: 'todo-aiml-project',
      title: 'TODO: AI / ML Capstone Build',
      category: 'AI & Machine Learning',
      year: 'Upcoming',
      summary:
        'Placeholder slot for an upcoming B.Tech AI/ML project — ready to populate in src/data/content.ts.',
      accent: '#6366f1',
      isTodo: true,
      todoNote: 'TODO: Add title, GitHub URL, and screenshots in src/data/content.ts',
      previewVariant: 'learning',
    },
    {
      id: 'todo-fullstack-project',
      title: 'TODO: Next Full-Stack Product',
      category: 'Full Stack Web',
      year: 'Upcoming',
      summary:
        'Placeholder slot for the next full-stack build or open-source contribution — ready to populate in src/data/content.ts.',
      accent: '#34d399',
      isTodo: true,
      todoNote: 'TODO: Add project metadata and preview frames in src/data/content.ts',
      previewVariant: 'system',
    },
  ] satisfies CompactProjectItem[],
};

export const quoteSection = {
  quote:
    'Good development is grounded in contribution — thoughtful interfaces, clear architecture, and code that earns trust through consistency rather than spectacle.',
  author: 'Ramoo Kachhee',
  role: 'AI/ML Student & Full Stack Developer',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'REST APIs'],
  },
  {
    id: 'design',
    title: 'Design',
    skills: ['Figma'],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'npm'],
  },
  {
    id: 'devops',
    title: 'DevOps',
    skills: ['Vercel'],
  },
];

export const educationEntries: EducationEntry[] = [
  {
    id: 'sirt-btech',
    institution: 'Sagar Institute of Research & Technology (SIRT)',
    location: 'Bhopal, Madhya Pradesh',
    qualification: 'B.Tech in Artificial Intelligence & Machine Learning',
    period: '2024 — 2028',
    status: 'pursuing',
  },
  {
    id: 'rps-12th',
    institution: 'Royal Public School',
    location: 'Unchehara, Satna, Madhya Pradesh',
    qualification: 'Higher Secondary (12th — PCM)',
    period: '2024',
    status: 'completed',
  },
  {
    id: 'rps-10th',
    institution: 'Royal Public School',
    location: 'Unchehara, Satna, Madhya Pradesh',
    qualification: 'Secondary Education (10th)',
    period: '2022',
    status: 'completed',
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'exp-hyperlearning',
    organization: 'HyperLearningTech',
    role: 'Collaborator / Contributor',
    period: '2025 — Present',
    overview:
      'Hyper Learning helps students master their syllabus through AI-powered notes, mapped previous year questions, instant solutions, and interactive topic-wise learning experiences.',
    highlights: [
      'Frontend engineering with Next.js and TypeScript',
      'Product development across core learning experiences',
      'UI/UX improvements across navigation and content flows',
      'Feature implementation for syllabus and question resources',
      'Open source collaboration and code contributions',
      'Technical problem solving in a production education platform',
    ],
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Git', 'GitHub'],
    url: 'https://www.hyperlearningtech.in/',
  },
];

export const footerContent = {
  ctaPrompt: 'Still reading?',
  ctaButton: "Let's talk",
  techCredit: 'Built with React, TypeScript, Three.js, GSAP & Lenis — Deployed on Vercel',
  legalLinks: [
    { id: 'privacy', label: 'Privacy' },
    { id: 'terms', label: 'Terms' },
    { id: 'cookie', label: 'Cookie' },
  ] as const,
};

export const contactConfig = {
  endpoint: '/api/contact',
  emailJs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },
};
