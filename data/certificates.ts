export interface Certificate {
  title: string;
  issuer: string;
  date?: string;
  file?: string;
  thumbnail?: string;
  tile: string;
  credential?: string;
  verification?: string;
  download?: boolean;
  pendingNote?: string;
}

export interface CertificateGroup {
  label: string;
  certificates: Certificate[];
}

/**
 * To add any new Professional or Hackathon PDF later:
 * 1. Drop the `.pdf` and optional `.webp` preview in `public/images/certificates/`
 * 2. Set `file: '/images/certificates/your-cert.pdf'`, `thumbnail`, `tile`, and `download: true` below.
 *    Entries in `hackathon` automatically populate the Hackathon 3D flip carousel + PDF viewer.
 */
export const certificates: { professional: CertificateGroup[]; hackathon: CertificateGroup[] } = {
  professional: [
    {
      label: 'Android Development',
      certificates: [
        {
          title: 'Android App Development',
          issuer: 'IIIT Allahabad · EngineerCore',
          date: 'May–June 2025',
          file: '/images/certificates/IIIT-Certificate.pdf',
          thumbnail: '/images/certificates/IIIT-Certificate.webp',
          tile: '/images/certificates/IIIT-Certificate-tile.webp',
          download: true,
        },
      ],
    },
    {
      label: 'NPTEL · IIT',
      certificates: [
        {
          title: 'Software Conceptual Design',
          issuer: 'NPTEL (IIT Bombay)',
          date: 'August–September 2025',
          file: '/images/certificates/Software-Conceptual-Design.pdf',
          thumbnail: '/images/certificates/Software-Conceptual-Design.webp',
          tile: '/images/certificates/Software-Conceptual-Design-tile.webp',
          download: true,
        },
        {
          title: 'Software Testing',
          issuer: 'NPTEL (IIT Kharagpur)',
          date: 'February–March 2026',
          file: '/images/certificates/Software-Testing.pdf',
          thumbnail: '/images/certificates/Software-Testing.webp',
          tile: '/images/certificates/Software-Testing-tile.webp',
          download: true,
        },
      ],
    },
    {
      label: 'UIM & Coursera',
      certificates: [
        {
          title: 'Generative AI',
          issuer: 'United Institute of Management & Coursera',
          tile: '/images/sky/day.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
        {
          title: 'Data Analysis',
          issuer: 'United Institute of Management',
          tile: '/images/sky/descent.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
        {
          title: 'Soft Skills Internship',
          issuer: 'United Institute of Management',
          tile: '/images/sky/day.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
      ],
    },
    {
      label: 'Udemy Specializations',
      certificates: [
        {
          title: 'Full Stack Development',
          issuer: 'Udemy',
          tile: '/images/ocean/day.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
        {
          title: 'Master in AGI Systems',
          issuer: 'Udemy',
          tile: '/images/ocean/surface.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
        {
          title: 'AI Journey: Beginner to Pro',
          issuer: 'Udemy',
          tile: '/images/sky/descent.webp',
          pendingNote: 'Listed on CV — PDF attachment ready as soon as uploaded.',
        },
      ],
    },
  ],
  hackathon: [],
};
