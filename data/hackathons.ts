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
  {
    name: 'HackWithIndia · Vibe Hack 2.0',
    year: 'Top 1,000 / 3,000',
    team: 'Participant',
    project: 'Vibe Hacks 2.0',
    brief: 'Placed among the top 1,000 teams out of 3,000 participating teams in Vibe Hacks 2.0',
    role: 'Hackathon Participant',
    summary:
      'Recognized for performance and achievement, placing among the top 1,000 teams out of 3,000 participating teams in Vibe Hacks 2.0.',
    outcome: 'Top 1,000 of 3,000 teams — Certificate of Participation',
  },
  {
    name: 'Automate India Hackathon 2026',
    year: 'Aug 2026',
    team: 'Participant',
    project: 'Automate India',
    brief: 'Actively participated at Automate India Hackathon 2026 Powered by HackBriven at Microsoft Office Noida',
    role: 'Hackathon Participant',
    summary:
      'Built and presented automation-focused solutions at Microsoft Office Noida on 29 August 2026.',
    outcome: 'Certificate of Recognition (AUTOM-6L22S6)',
  },
  {
    name: 'Build Arena Hackathon 2026',
    year: 'Oct 2026',
    team: 'Participant',
    project: 'Build Arena',
    brief: 'Actively participated at Build Arena Hackathon Powered by HackBriven at Microsoft Office Noida',
    role: 'Hackathon Participant',
    summary:
      'Built and pitched rapid prototypes at Microsoft Office Noida on 30 October 2026.',
    outcome: 'Certificate of Participation (BUILD-WMM5AQ)',
  },
  {
    name: "Reforged '26",
    year: '2026',
    team: 'Participant',
    project: "Reforged '26",
    brief: "Participated in Reforged '26 organised by Bhagwan Parshuram Institute of Technology (BPIT), Delhi",
    role: 'Hackathon Participant',
    summary:
      "Represented United Institute of Management, Allahabad in Reforged '26 organised by BPIT Delhi.",
    outcome: 'Certificate of Participation',
  },
  {
    name: "AppSurD'26 · CONCETTO'26",
    year: '2026',
    team: 'Participant',
    project: "AppSurD'26",
    brief: "Active participation in AppSurD'26, organized as part of CONCETTO'26 at IIT (ISM) Dhanbad",
    role: 'Hackathon Participant',
    summary:
      "Competed in AppSurD'26 organized by CyberLabs as part of CONCETTO'26 at IIT (ISM) Dhanbad.",
    outcome: 'Certificate of Participation',
  },
];
