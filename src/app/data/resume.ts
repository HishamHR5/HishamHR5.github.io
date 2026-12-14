// All the content of the resume site lives in this file.
// To update your resume, change the values here. No component needs to change.
//
// Images: put files in the `public/` folder and write their path here
// (for example 'images/photo.jpg' or 'icons/angular.svg').
// When a path is null, the site shows a neat placeholder instead.

export interface Link {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Role {
  title: string;
  start: string;
  end: string;
  current: boolean;
  points: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  link: Link | null;
  year: string | null;
  image: string | null;
}

export interface StackItem {
  name: string;
  icon: string | null;
}

export interface Degree {
  title: string;
  school: string;
  years: string;
  note: string | null;
}

export interface Recognition {
  title: string;
  detail: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: 'Hisham R S',
  role: 'Software Engineer',
  eyebrow: 'Full-stack software engineer · Bangalore, India',
  location: 'Bangalore, India',
  headline: 'I build enterprise Angular apps, and the AI agents that work with them.',
  intro:
    '4+ years with Angular, TypeScript, Node.js and Rust. Today I build storefronts, customer portals and MCP servers that let AI agents read and act on business data.',
  email: 'hisham6official@gmail.com',
  photo: 'images/photo.jpg' as string | null,
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/hisham-rs' },
    { label: 'GitHub', href: 'https://github.com/HishamHR5' },
    { label: 'X', href: 'https://x.com/HishamRs3' },
  ] as Link[],
};

export const stats: Stat[] = [
  { value: '4+', label: 'years building enterprise web apps' },
  { value: '12', label: 'online shops served by one storefront' },
  { value: 'MCP', label: 'servers that connect AI agents to data' },
  { value: '2', label: 'Google Cloud certifications' },
];

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    start: 'Nov 2025',
    end: 'Present',
    current: true,
    points: [
      'Build full-stack features for Angular customer and admin portals, and a React storefront that serves 12 shops.',
      'Built MCP servers that give AI agents secure access to platform data and features.',
      'Led stabilization after the Angular 21 upgrade; fixed regressions across 4 modules.',
      'Build metadata-driven Angular views that render screens from configuration, not hard-coded templates.',
    ],
  },
  {
    title: 'Application Developer, Angular Frontend',
    start: 'Jun 2022',
    end: 'Jul 2025',
    current: false,
    points: [
      'Cut bundle size by 34% with lazy loading and code splitting; tracked Core Web Vitals.',
      'Built a shared UI component library with 65–80% unit test coverage, used by 2 applications.',
      'Owned Angular and RxJS modules from design to production; mentored 2 junior developers.',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'TinyQuiz',
    description:
      'Built the Angular 19 frontend for an AI-powered real-time quiz platform: quiz generation, live timing and result charts.',
    tags: ['Angular', 'Rust', 'Node.js', 'WebSockets', 'GCP'],
    link: { label: 'tinyquiz.ai', href: 'https://tinyquiz.ai' },
    year: null,
    image: 'images/tinyquiz.png',
  },
  {
    name: 'AI Bug-Fixing Agent',
    description:
      'Tuned a Gemma 4 SWE agent that fixes real Python GitHub issues, for the Kaggle Gemma 4 Developer Agent Competition.',
    tags: ['Gemma 4', 'Python', 'LLM agents'],
    link: { label: 'GitHub', href: 'https://github.com/HishamHR5/gemma4-swe-agent-submission' },
    year: '2026',
    image: null,
  },
];

export const stack: StackItem[] = [
  { name: 'Angular', icon: 'icons/angular.svg' },
  { name: 'TypeScript', icon: 'icons/typescript.svg' },
  { name: 'Node.js', icon: 'icons/nodejs.svg' },
  { name: 'Python', icon: 'icons/python.svg' },
  { name: 'Rust', icon: 'icons/rust.svg' },
  { name: 'MCP', icon: 'icons/mcp.svg' },
  { name: 'Claude Agent SDK', icon: 'icons/claude.svg' },
  { name: 'Docker', icon: 'icons/docker.svg' },
  { name: 'Google Cloud', icon: 'icons/googlecloud.svg' },
  { name: 'Git', icon: 'icons/git.svg' },
];

export const education: Degree[] = [
  {
    title: 'M.Tech, Cyber Security and Digital Forensics',
    school: 'IIIT Kottayam',
    years: '2025 — 2027',
    note: null,
  },
  {
    title: 'B.Tech, Electrical and Electronic Engineering',
    school: 'CUSAT',
    years: '2018 — 2022',
    note: 'CGPA 8.13',
  },
];

export const recognition: Recognition[] = [
  { title: 'Professional Cloud Developer', detail: 'Google Cloud' },
  { title: 'Associate Cloud Engineer', detail: 'Google Cloud' },
  { title: 'GATE 2025, Data Science and AI', detail: 'AIR 6738' },
];

export const skills: SkillGroup[] = [
  {
    name: 'Frontend',
    items: ['Angular 15–21', 'RxJS', 'NgRx', 'React', 'Angular Material', 'PrimeNG', 'Storybook', 'WCAG / ARIA'],
  },
  {
    name: 'AI and agents',
    items: ['MCP servers and apps', 'Claude Agent SDK', 'Agent workflows', 'Agent-ready websites', 'Claude', 'Gemma'],
  },
  {
    name: 'Backend and data',
    items: ['Node.js', 'Python', 'Rust', 'REST APIs', 'WebSockets', 'JWT / OAuth2', 'MySQL', 'MongoDB'],
  },
  {
    name: 'Testing and delivery',
    items: ['Jest', 'Jasmine', 'Karma', 'GitHub Actions', 'Docker', 'Google Cloud', 'Postman', 'GTM'],
  },
];
