export interface HackathonEntry {
  name: string;
  year: string;
  team: string;
  project: string;
  slug?: string;
  brief: string;
  role: string;
  summary: string;
  outcome: string;
}

export const hackathons: HackathonEntry[] = [
  {
    name: '2× Smart India Hackathon',
    year: 'SIH26107',
    team: 'Team Mind Flyers',
    project: 'BIS-Saathi',
    slug: 'bis-saathi',
    brief: '2× Smart India Hackathon participant — problem definition, user research, solution design & pitching',
    role: 'Full-stack & Applied AI contributor',
    summary:
      'Built BIS-Saathi for problem statement SIH26107: a bilingual RAG assistant for Indian Standards with IS number/clause citations and QR blockchain integrity verification.',
    outcome: '7+ hackathon participations overall, building and pitching under deadlines',
  },
  {
    name: 'IIT Dhanbad Hackathon',
    year: 'Web & Android',
    team: 'Team Sprint',
    project: 'Dual-track engineering',
    brief: 'Competed in both Web and Android engineering tracks under deadline pressure',
    role: 'Web & Android Developer',
    summary:
      'Built and pitched rapid product prototypes spanning responsive frontend architecture and Jetpack Compose Android experiences.',
    outcome: 'Completed end-to-end Web and Android hackathon tracks',
  },
  {
    name: 'Vibe India Hackathon',
    year: 'Product Sprint',
    team: 'Product Builder',
    project: 'Real-world problem solving',
    brief: 'Worked on real-world problem statements under tight time constraints',
    role: 'Product & Full-Stack Builder',
    summary:
      'Designed user flows, implemented working application modules, and pitched live demos under hackathon deadlines.',
    outcome: 'Live working demo pitched to jury',
  },
];
