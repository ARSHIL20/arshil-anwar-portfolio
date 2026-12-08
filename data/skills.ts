export interface SkillGroup {
  id: string;
  name: string;
  technologies: string[];
  description: string;
  project?: string;
  projectName?: string;
}

export const skills: SkillGroup[] = [
  {
    id: 'languages',
    name: 'Languages',
    technologies: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'],
    description: 'Core programming languages used across web applications, AI backends, database queries, and algorithms.',
    project: 'llmshield',
    projectName: 'LLM-Shield',
  },
  {
    id: 'frontend',
    name: 'Frontend',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
    description: 'Component-driven interfaces, responsive design systems, and fluid interactive dashboards.',
    project: 'llmshield',
    projectName: 'LLM-Shield',
  },
  {
    id: 'backend',
    name: 'Backend & APIs',
    technologies: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'PHP'],
    description: 'Service APIs, RAG retrieval pipelines, authorization interceptors, and full-stack orchestration.',
    project: 'bis-saathi',
    projectName: 'BIS-Saathi',
  },
  {
    id: 'databases',
    name: 'Databases',
    technologies: ['SQL', 'PostgreSQL', 'MongoDB'],
    description: 'Structured relational schemas for finance & commerce alongside document stores for RAG systems.',
    project: 'bis-saathi',
    projectName: 'BIS-Saathi',
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    technologies: ['Git', 'GitHub', 'VS Code', 'Firebase', 'Supabase', 'Vercel'],
    description: 'Version control, real-time cloud backends, authentication, Android tooling, and production deployment.',
    project: 'campusconnect',
    projectName: 'CampusConnect',
  },
  {
    id: 'mobile-spoken',
    name: 'Mobile, AI & Spoken',
    technologies: ['Jetpack Compose', 'Gemini API', 'English (Fluent)', 'Hindi (Native)'],
    description: 'Native Android apps with Jetpack Compose, Gemini API integration, and fluent bilingual collaboration.',
    project: 'campusconnect',
    projectName: 'CampusConnect',
  },
];
