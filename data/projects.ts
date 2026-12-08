export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export type ProjectIconKey =
  | 'shield'
  | 'standards'
  | 'pharma'
  | 'campus'
  | 'access'
  | 'finance'
  | 'portfolio'
  | 'game';

export interface Project {
  slug: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  technologies: string[];
  repo?: string;
  live?: string;
  images?: ProjectImage[];
}

export interface MajorProject extends Project {
  key: ProjectIconKey;
  audience: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  design: string;
  role: string;
  limitations: string;
  future: string;
}

export const majorProjects: MajorProject[] = [
  {
    key: 'shield',
    slug: 'llmshield',
    name: 'LLM-Shield',
    category: 'Applied AI · Security',
    status: 'Deployed & validated with 6 automated tests',
    summary:
      'Reduces indirect prompt-injection attacks on AI agents using dual-path execution and a runtime authorization interceptor.',
    technologies: ['Next.js', 'FastAPI', 'Python', 'Gemini API'],
    live: 'https://llm-shield-alpha.vercel.app',
    repo: 'https://github.com/Avinash3132/LLM-Shield',
    images: [
      {
        src: '/images/projects/llmshield-live.webp',
        alt: 'LLM-Shield public demo landing page and dual-path execution overview',
        caption: 'Public LLM-Shield prototype landing page',
      },
      {
        src: '/images/projects/llmshield-cover.webp',
        alt: 'LLM-Shield security interface artwork',
        caption: 'LLM-Shield architecture overview',
      },
    ],
    audience: 'Engineering teams securing tool-using AI assistants against indirect prompt injection.',
    problem:
      'Tool-using AI agents reading untrusted external content can be hijacked to trigger unauthorized actions across external tools.',
    solution:
      'Dual-path execution runs baseline and policy-governed agent paths side by side through a runtime authorization interceptor.',
    design: 'Parallel execution traces highlight policy checks, blocked calls, and audit trails in one screen.',
    architecture: 'Next.js client paired with a FastAPI + Python backend powered by Gemini API and 6 automated attack/policy tests.',
    features: [
      'Dual-path baseline vs. governed execution',
      'Runtime authorization interceptor for tool calls',
      'Validated with 6 automated tests for attack detection & policy enforcement',
    ],
    role: 'Co-built full-stack interface, FastAPI orchestration, Gemini API integration, and automated validation tests.',
    limitations: 'Demonstrates policy enforcement across controlled synthetic attack test suites.',
    future: 'Expand multi-tool security policies and benchmark suites across external connectors.',
  },
  {
    key: 'standards',
    slug: 'bis-saathi',
    name: 'BIS-Saathi',
    category: 'Applied AI · SIH26107',
    status: 'Smart India Hackathon prototype',
    summary:
      'RAG-based assistant for BIS standards answering queries with source citations (IS number and clause), bilingual voice interaction, and QR blockchain certificate integrity proof.',
    technologies: ['React', 'Node.js', 'FastAPI', 'Python', 'MongoDB'],
    live: 'https://bis-saathi-three.vercel.app',
    repo: 'https://github.com/Avinash3132/BIS-Saathi',
    images: [
      {
        src: '/images/projects/bis-live.webp',
        alt: 'BIS-Saathi live landing page for asking standards questions or verifying a certificate',
        caption: 'BIS-Saathi live web landing page',
      },
      {
        src: '/images/projects/bis-overview.webp',
        alt: 'BIS-Saathi entry points for consumers, manufacturers and officers',
        caption: 'Consumer, manufacturer, and officer workflows',
      },
      {
        src: '/images/projects/bis-officer.webp',
        alt: 'BIS-Saathi officer verification dashboard',
        caption: 'Officer verification and analytics view',
      },
    ],
    audience: 'Consumers, small manufacturers, and compliance officers navigating Indian Standards (BIS).',
    problem: 'Finding exact IS numbers, clauses, and authentic certification status across standards documents is slow and fragmented.',
    solution:
      'A RAG assistant retrieves cited IS numbers and clauses, supports bilingual voice queries, and verifies QR certificates via blockchain integrity proof.',
    design: 'Role-tailored workflows for consumers, manufacturers, and officers keep voice assistance and verification front and center.',
    architecture: 'React frontend with Node.js, FastAPI, Python retrieval pipelines, MongoDB storage, and QR blockchain integrity verification for SIH26107.',
    features: [
      'Source-grounded RAG answers with IS number and clause citations',
      'Bilingual voice interaction (English & Hindi)',
      'QR-based certificate verification backed by blockchain integrity proof',
    ],
    role: 'Core team builder on Mind Flyers for Smart India Hackathon problem statement SIH26107.',
    limitations: 'Verification flow runs against hackathon prototype records and sample QR certificates.',
    future: 'Connect directly with live official BIS standards registries.',
  },
  {
    key: 'pharma',
    slug: 'amicure-pharma',
    name: 'Amicure Pharma',
    category: 'Healthcare · E-Commerce',
    status: 'Full-stack pharmacy platform',
    summary:
      'Online pharmacy platform for ordering medicines from nearby verified pharmacies with prescription review, 2-hour or scheduled delivery slots, and Razorpay + cash-on-delivery.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Razorpay'],
    repo: 'https://github.com/Avinash3132/Amicure-pharma',
    audience: 'Patients and households ordering verified medicines locally with flexible delivery timing.',
    problem: 'Local medicine ordering often lacks upfront prescription verification, predictable delivery windows, and trusted local payment flexibility.',
    solution: 'Streamlined medicine ordering with nearby verified pharmacies, a dedicated prescription review step, and 2-hour vs. scheduled slots.',
    design: 'Clear ordering states highlight prescription verification status, delivery slot choice, and transparent payment confirmation.',
    architecture: 'Modular HTML, CSS, JavaScript, and TypeScript storefront integrating Razorpay checkout and cash-on-delivery workflows.',
    features: [
      'Nearby verified pharmacy fulfillment with prescription review',
      '2-hour express and scheduled delivery slot selection',
      'Integrated Razorpay checkout and cash-on-delivery payments',
    ],
    role: 'Built checkout, delivery-slot scheduling, prescription upload/review steps, and payment integration.',
    limitations: 'Developed with sandbox Razorpay integration and local pharmacy test catalogs.',
    future: 'Add live inventory sync and real-time courier tracking webhooks.',
  },
  {
    key: 'campus',
    slug: 'campusconnect',
    name: 'CampusConnect',
    category: 'Android · Privacy-First',
    status: 'Jetpack Compose Android app',
    summary:
      'Privacy-first Android campus app featuring study-partner matching, multi-round events, secure file sharing, multiplayer quizzes, and PII-sanitized lost and found.',
    technologies: ['Jetpack Compose', 'Firebase', 'Kotlin'],
    repo: 'https://github.com/ARSHIL20/CampusConnect',
    audience: 'University students and event organizers collaborating across campus communities.',
    problem: 'Public student groups frequently expose personal phone numbers and emails during routine campus posts and lost-and-found threads.',
    solution: 'Brings study-partner matching, multi-round events, file sharing, multiplayer quizzes, and PII-sanitized lost-and-found into one Jetpack Compose app.',
    design: 'Clean Android Material surfaces keep campus tools discoverable while shielding student personal identifiers.',
    architecture: 'Native Kotlin & Jetpack Compose UI backed by Firebase authentication, Firestore sync, and PII redaction rules.',
    features: [
      'Study-partner matching and multiplayer campus quizzes',
      'Multi-round event workflows and secure file sharing',
      'Lost-and-found posts with automated PII sanitization',
    ],
    role: 'Designed and engineered the Jetpack Compose screens and Firebase privacy/data flows.',
    limitations: 'Built and tested on student campus workflows and emulator/device benchmarks.',
    future: 'Add offline push notifications and calendar export for multi-round events.',
  },
];

export const minorProjects: MajorProject[] = [
  {
    key: 'access',
    slug: 'accesspath',
    name: 'AccessPath',
    category: 'Android · Accessibility',
    status: 'Jetpack Compose & Firebase',
    summary:
      'Android accessibility app where users share public-place accessibility reviews, multi-tag filters, navigation assistance, and AI-generated community summaries.',
    technologies: ['Jetpack Compose', 'Firebase'],
    repo: 'https://github.com/ARSHIL20/AccessPath',
    audience: 'Commuters and visitors evaluating wheelchair/mobility accessibility of public spaces.',
    problem: 'Public venue listings rarely include verified community details on ramps, step-free entrances, and accessible facilities.',
    solution: 'Multi-tag accessibility filtering paired with community reviews, navigation guidance, and AI-generated summaries.',
    design: 'High-contrast Android Jetpack Compose cards prioritize quick accessibility tags and concise AI community takeaways.',
    architecture: 'Jetpack Compose Android app connected to a Firebase backend for place reviews and AI summary generation.',
    features: [
      'Multi-tag accessibility filter system for public places',
      'Community accessibility reviews and navigation assistance',
      'AI-generated summaries of community accessibility feedback',
    ],
    role: 'Built the Android Compose UI flows, Firebase storage, and community summary integration.',
    limitations: 'Uses community-contributed ratings stored in a Firebase prototype environment.',
    future: 'Add offline venue caching and live transit accessibility overlays.',
  },
  {
    key: 'finance',
    slug: 'evergreen',
    name: 'EverGreen',
    category: 'Personal finance · Web',
    status: 'React & PostgreSQL',
    summary:
      'Personal finance web app for expense tracking, savings goals, budgeting, and alerts powered by React, TypeScript, and PostgreSQL.',
    technologies: ['React', 'TypeScript', 'PostgreSQL'],
    repo: 'https://github.com/ARSHIL20/Evergreen-website-',
    audience: 'Individuals tracking monthly budgets, expenses, and personal savings targets.',
    problem: 'Everyday expenses and long-term savings targets often get scattered across disconnected spreadsheets and notes.',
    solution: 'Unifies expense logging, savings goals, budgeting categories, and timely alerts inside one typed React workflow.',
    design: 'Clean component cards highlight monthly budget health and progress toward savings targets.',
    architecture: 'Component-based React + TypeScript interface managing structured financial records with PostgreSQL.',
    features: [
      'Expense tracking and structured budget categories',
      'Savings goals and threshold alert notifications',
      'PostgreSQL-backed financial record management',
    ],
    role: 'Designed and implemented React/TypeScript components and PostgreSQL schema integration.',
    limitations: 'Focused on manual entry and structured budgeting without external bank API syncing.',
    future: 'Add CSV statement import and recurring expense forecasting.',
  },
  {
    key: 'portfolio',
    slug: 'portfolio-website',
    name: 'Portfolio Website',
    category: 'Web · Product',
    status: 'Deployed on Vercel',
    summary:
      'Responsive developer portfolio built with TypeScript, Vite, Tailwind CSS, and Supabase-backed content management, deployed on Vercel.',
    technologies: ['TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    live: 'https://portfolio-arshil.vercel.app',
    repo: 'https://github.com/ARSHIL20/portfolio-arshil',
    audience: 'Recruiters, engineering teams, and collaborators reviewing projects and technical capabilities.',
    problem: 'Keeping developer project portfolios responsive while maintaining clean structured content updates.',
    solution: 'Built a responsive portfolio site with clear navigation, project showcases, and Supabase content management.',
    design: 'Clean responsive Tailwind CSS layout structured for effortless scanning across desktop and mobile devices.',
    architecture: 'TypeScript + Vite + Tailwind CSS frontend integrated with Supabase content storage and hosted on Vercel.',
    features: [
      'Responsive multi-device layout and navigation',
      'Supabase-backed project & content management',
      'Production deployment on Vercel',
    ],
    role: 'Designed, engineered, connected Supabase content flows, and deployed to Vercel.',
    limitations: 'First-generation portfolio architecture prior to this 3D sky-blue edition.',
    future: 'Continue expanding interactive case studies and live project demos.',
  },
  {
    key: 'game',
    slug: 'chaos-click',
    name: 'St. Margaret’s Memorial Hospital Website (Chaos Click)',
    category: 'Web Game · Audio',
    status: 'Web Audio engine',
    summary:
      'Responsive, accessible browser game with a click-driven state engine, 10 progressive levels, and real-time procedural audio via the Web Audio API.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/ARSHIL20/St.-Margaret-s-Memorial-Hospital-Website',
    audience: 'Casual browser players enjoying tactile arcade pacing and synthesized sound effects.',
    problem: 'Creating an engaging arcade game with zero external audio assets and smooth progression across devices.',
    solution: 'Built a click-driven finite state engine across 10 progressive levels with real-time Web Audio API synthesis.',
    design: 'Responsive layout paired with escalating visual feedback and procedural sound cues.',
    architecture: 'Pure HTML, CSS, and JavaScript state engine driving real-time Web Audio API oscillators.',
    features: [
      'Click-driven state engine spanning 10 progressive levels',
      'Real-time procedural sound generation via Web Audio API',
      'Responsive and accessible browser controls',
    ],
    role: 'Created the game state engine, progressive level pacing, and Web Audio synthesizer.',
    limitations: 'Client-side arcade state with local browser session progression.',
    future: 'Add persistent high-score leaderboards and custom difficulty modifiers.',
  },
];

export const allProjects: MajorProject[] = [...majorProjects, ...minorProjects];

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}
