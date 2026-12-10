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
      label: 'UIM',
      certificates: [
        {
          title: 'Generative AI and Prompt Engineering',
          issuer: 'United Institute of Management (FUGS)',
          date: '13–31 July 2026',
          file: '/images/certificates/UIM-Generative-AI-Prompt-Engineering.pdf',
          thumbnail: '/images/certificates/UIM-Generative-AI-Prompt-Engineering.png',
          tile: '/images/certificates/UIM-Generative-AI-Prompt-Engineering.png',
          download: true,
        },
        {
          title: 'Data Analytics using Excel, SQL and Python',
          issuer: 'United Institute of Management (FUGS)',
          date: '13–31 July 2026',
          file: '/images/certificates/UIM-Data-Analytics-Excel-SQL-Python.pdf',
          thumbnail: '/images/certificates/UIM-Data-Analytics-Excel-SQL-Python.png',
          tile: '/images/certificates/UIM-Data-Analytics-Excel-SQL-Python.png',
          download: true,
        },
        {
          title: 'Soft Skills Internship',
          issuer: 'United Institute of Management (FUGS)',
          date: '10 November 2025',
          file: '/images/certificates/UIM-Soft-Skills-Internship.pdf',
          thumbnail: '/images/certificates/UIM-Soft-Skills-Internship.png',
          tile: '/images/certificates/UIM-Soft-Skills-Internship.png',
          download: true,
        },
      ],
    },
    {
      label: 'Coursera · IBM',
      certificates: [
        {
          title: 'Generative AI: Prompt Engineering',
          issuer: 'Coursera · IBM Developer Skills Network',
          date: 'Nov 15, 2026',
          file: '/images/certificates/IBM-Coursera-Generative-AI-Prompt-Engineering.pdf',
          thumbnail: '/images/certificates/IBM-Coursera-Generative-AI-Prompt-Engineering.png',
          tile: '/images/certificates/IBM-Coursera-Generative-AI-Prompt-Engineering.png',
          verification: 'https://www.credly.com/badges/e87ea36c-f5ff-46c2-b8c3-186974ae5a6f',
          download: true,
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
  hackathon: [
    {
      label: 'Hackathon Certificates',
      certificates: [
        {
          title: 'Automate India Hackathon 2026',
          issuer: 'HackBriven · Microsoft Office Noida',
          date: '29 August 2026',
          credential: 'AUTOM-6L22S6',
          thumbnail: '/images/certificates/Automate-India-Hackathon-2026.jpg',
          tile: '/images/certificates/Automate-India-Hackathon-2026.jpg',
        },
        {
          title: 'Build Arena Hackathon 2026',
          issuer: 'HackBriven · Microsoft Office Noida',
          date: '30 October 2026',
          credential: 'BUILD-WMM5AQ',
          thumbnail: '/images/certificates/Build-Arena-Hackathon-2026.jpg',
          tile: '/images/certificates/Build-Arena-Hackathon-2026.jpg',
        },
        {
          title: 'Vibe Hack 2.0',
          issuer: 'HackWithIndia · Top 1,000 / 3,000 Teams',
          file: '/images/certificates/Vibe-Hack-2.0.pdf',
          thumbnail: '/images/certificates/Vibe-Hack-2.0.png',
          tile: '/images/certificates/Vibe-Hack-2.0.png',
          download: true,
        },
        {
          title: "Reforged '26",
          issuer: 'BPIT Delhi · Unstop',
          file: '/images/certificates/Reforged-26.pdf',
          thumbnail: '/images/certificates/Reforged-26.png',
          tile: '/images/certificates/Reforged-26.png',
          download: true,
        },
        {
          title: "AppSurD'26 · CONCETTO'26",
          issuer: 'IIT (ISM) Dhanbad · CyberLabs',
          file: '/images/certificates/AppSurD-26-Concetto-26.pdf',
          thumbnail: '/images/certificates/AppSurD-26-Concetto-26.png',
          tile: '/images/certificates/AppSurD-26-Concetto-26.png',
          download: true,
        },
      ],
    },
  ],
};
