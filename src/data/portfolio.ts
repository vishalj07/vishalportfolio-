export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'brain' | 'code' | 'terminal';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI / ML' | 'GenAI / NLP' | 'Full Stack';
  summary: string;
  details: string;
  highlights: string[];
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  isPlaceholderLinks?: boolean;
  visualType:
    | 'botnet'
    | 'rag'
    | 'health'
    | 'translation'
    | 'faq'
    | 'ecommerce';
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  description: string;
  focusAreas: string[];
}

export const PROFILE = {
  name: 'Vishal J',
  shortName: 'Vishal J.',
  role: 'AI/ML Engineer & Full Stack Developer',
  tagline:
    'Building intelligent systems and modern web applications — combining machine learning, generative AI, and clean full-stack engineering.',
  location: 'Chennai, India',
  email: 'dreambig.vishal@gmail.com',
  githubUrl: 'https://github.com/vishalj07',
  linkedinUrl: 'https://www.linkedin.com/in/vishalj-placeholder',
  linkedinIsPlaceholder: true,
  resumePath: `${import.meta.env.BASE_URL}Vishal_J_Resume.pdf`,
  heroPhoto: `${import.meta.env.BASE_URL}images/vishal-hero.jpg`,
  aboutPhoto: `${import.meta.env.BASE_URL}images/vishal-about.jpg`,
  languages: ['English', 'Tamil'],
  aboutParagraphs: [
    'I am a motivated AI/ML Engineer and Full Stack Developer pursuing a B.E. in Artificial Intelligence & Machine Learning at DMI College of Engineering, Chennai (2023–2027).',
    'My core interest lies in designing practical solutions powered by Python, Machine Learning, Deep Learning, NLP, and Generative AI — and pairing those intelligent backends with crisp, responsive web interfaces built in React and TypeScript.',
    'My career goal is to contribute to impactful engineering teams where I can apply foundational AI research, continuously learn emerging technologies, and build reliable, human-centered AI-driven products.',
  ],
  focusPillars: [
    {
      title: 'Applied AI & ML',
      description: 'Classification, regression, data analysis, and model evaluation workflows in Python and PyTorch.',
    },
    {
      title: 'Generative AI & NLP',
      description: 'Retrieval-augmented generation, conversational assistants, and text translation utilities.',
    },
    {
      title: 'Full Stack Interfaces',
      description: 'Responsive, accessible web applications using React, TypeScript, JavaScript, HTML/CSS, and Node.js.',
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const CORE_SKILLS: string[] = [
  'Python',
  'C',
  'C++',
  'SQL',
  'JavaScript',
  'React',
  'ML',
  'Deep Learning',
  'NLP',
  'PyTorch',
  'OpenCV',
  'Generative AI',
  'Git',
];

export const SOFT_SKILLS: string[] = [
  'Problem Solving',
  'Critical Thinking',
  'Project Management',
  'Time Management',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: 'AI, Machine Learning & Vision',
    subtitle:
      'Designing and training intelligent models for classification, language understanding, computer vision, and generative workflows.',
    icon: 'brain',
    skills: [
      'ML',
      'Deep Learning',
      'NLP',
      'PyTorch',
      'OpenCV',
      'Generative AI',
      'Python',
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Web Development',
    subtitle:
      'Crafting clean, responsive user interfaces and integrating web applications with structured backend services and databases.',
    icon: 'code',
    skills: ['JavaScript', 'React', 'HTML/CSS', 'Node.js', 'SQL'],
  },
  {
    id: 'core-tools',
    title: 'Core Languages & Engineering',
    subtitle:
      'Strong programming fundamentals and disciplined version control practices supporting collaborative software development.',
    icon: 'terminal',
    skills: ['Python', 'C', 'C++', 'SQL', 'Git', 'GitHub'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'codealpha',
    company: 'CodeAlpha',
    role: 'AI/ML Intern',
    type: 'Internship',
    period: 'Internship',
    location: 'Remote',
    description:
      'Focused on practical machine learning applications, building foundational models and end-to-end mini projects.',
    highlights: [
      'Worked on machine learning projects and mini applications using Python.',
      'Implemented classification and regression models with structured data preprocessing.',
      'Evaluated model behavior and iterated on feature representation and accuracy.',
    ],
    tags: ['Python', 'Machine Learning', 'Classification', 'Regression'],
  },
  {
    id: 'equad',
    company: 'EQuad Engineering Pvt. Ltd.',
    role: 'Frontend Developer & UI/UX Intern',
    type: 'Internship',
    period: 'Internship',
    location: 'India',
    description:
      'Contributed to frontend interfaces and user-centered design while collaborating across real-world engineering and AI/ML project workflows.',
    highlights: [
      'Built responsive frontend views with a focus on clarity, usability, and modern UI/UX patterns.',
      'Collaborated on real-world web and AI/ML-integrated project deliverables.',
      'Refined component structure and visual consistency across desktop and mobile screens.',
    ],
    tags: ['React', 'JavaScript', 'UI/UX', 'HTML/CSS'],
  },
  {
    id: 'staxtech',
    company: 'Staxtech',
    role: 'Intern',
    type: 'Internship',
    period: 'Internship',
    location: 'Remote',
    description:
      'Supported AI-driven project development and exploratory research across deep learning and automation topics.',
    highlights: [
      'Assisted in AI-based project development and structured research work.',
      'Explored deep learning workflows and intelligent automation concepts.',
      'Documented technical findings to support iterative experimentation.',
    ],
    tags: ['AI', 'Deep Learning', 'Automation', 'Research'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'botnet-detection',
    title: 'Botnet Detection',
    category: 'AI / ML',
    summary:
      'AI-based network security system designed to identify and classify anomalous botnet traffic patterns using machine learning.',
    details:
      'Explores supervised learning pipelines to distinguish malicious botnet activity from benign network flows. Emphasizes preprocessing, feature inspection, and structured model evaluation.',
    highlights: [
      'Processes structured network traffic features for binary and pattern classification.',
      'Compares machine learning classifiers to identify suspicious communication signatures.',
      'Provides an understandable workflow suitable for cybersecurity analytics learning.',
    ],
    tags: ['Python', 'Machine Learning', 'Data Analysis', 'Security'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'botnet',
  },
  {
    id: 'rag-chatbot',
    title: 'RAG Chatbot',
    category: 'GenAI / NLP',
    summary:
      'Retrieval-Augmented Generation chatbot that grounds conversational answers in indexed knowledge documents for context-aware responses.',
    details:
      'Combines document chunking, semantic retrieval, and generative language modeling so user queries return relevant, grounded responses instead of unanchored guesses.',
    highlights: [
      'Retrieves matching context passages before generating natural language replies.',
      'Designed around modular document ingestion and conversational query handling.',
      'Showcases practical Generative AI and NLP architecture patterns.',
    ],
    tags: ['Python', 'Generative AI', 'NLP', 'PyTorch'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'rag',
  },
  {
    id: 'ai-health-tracker',
    title: 'AI Health Tracker',
    category: 'AI / ML',
    summary:
      'Intelligent health monitoring application enabling users to track everyday wellness indicators with data-driven insights.',
    details:
      'Brings together a clean, responsive frontend interface with machine learning concepts to organize personal health metrics and present actionable tracking summaries.',
    highlights: [
      'Clean dashboard-style layout focused on readability and mobile accessibility.',
      'Supports structured logging of daily wellness inputs and trend visibility.',
      'Applies ML-informed categorization to turn raw inputs into helpful feedback.',
    ],
    tags: ['React', 'JavaScript', 'Python', 'ML'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'health',
  },
  {
    id: 'language-translation-tool',
    title: 'Language Translation Tool',
    category: 'GenAI / NLP',
    summary:
      'NLP-powered translation utility built for fast cross-language text conversion through an intuitive, distraction-free interface.',
    details:
      'Streamlines multilingual communication by wrapping natural language processing translation workflows inside a responsive web experience with instant input/output controls.',
    highlights: [
      'Simple source-to-target text workflow designed for speed and clarity.',
      'Leverages NLP and deep learning concepts for semantic text translation.',
      'Built with clean component design and responsive mobile ergonomics.',
    ],
    tags: ['Python', 'NLP', 'Deep Learning', 'React'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'translation',
  },
  {
    id: 'faq-chatbot',
    title: 'FAQ Chatbot',
    category: 'GenAI / NLP',
    summary:
      'Automated question-answering assistant that resolves frequently asked inquiries quickly through optimized intent matching.',
    details:
      'Focuses on chatbot optimization and clear conversational fallback behavior so users get fast, consistent answers to common questions.',
    highlights: [
      'Structured intent and similarity matching for accurate FAQ retrieval.',
      'Lightweight conversational flow designed for easy web integration.',
      'Highlights practical NLP preprocessing and response optimization.',
    ],
    tags: ['Python', 'NLP', 'Generative AI', 'JavaScript'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'faq',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    summary:
      'Full-stack web storefront built with modern JavaScript technologies featuring product browsing, cart flows, and backend integration.',
    details:
      'Demonstrates end-to-end web development skills combining a React frontend with Node.js, Express, and MongoDB API architecture.',
    highlights: [
      'Modular React UI for product discovery and seamless responsive navigation.',
      'RESTful backend architecture structured with Node.js and Express.',
      'Data persistence handled via MongoDB document modeling.',
    ],
    tags: ['React', 'Node.js', 'JavaScript', 'SQL'],
    githubUrl: 'https://github.com/vishalj07?tab=repositories',
    isPlaceholderLinks: true,
    visualType: 'ecommerce',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'DMI College of Engineering',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Artificial Intelligence & Machine Learning',
    period: '2023 – 2027',
    location: 'Chennai, India',
    description:
      'Undergraduate program focused on foundational computer science, machine learning algorithms, deep learning architectures, natural language processing, and software engineering.',
    focusAreas: [
      'Machine Learning & Deep Learning',
      'Natural Language Processing',
      'Data Structures & Algorithms',
      'Database Management (SQL)',
      'Computer Vision',
      'Full Stack Web Development',
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: PROFILE.githubUrl,
    handle: '@vishalj07',
  },
  {
    label: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    handle: 'linkedin.com/in/vishalj-placeholder',
    isPlaceholder: true,
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    handle: PROFILE.email,
  },
];
