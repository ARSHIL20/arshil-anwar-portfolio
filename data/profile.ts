export interface Profile {
  name: string;
  monogram: string;
  roles: readonly string[];
  summary: string;
  objective: string;
  location: string;
  phone?: string;
  github: string;
  linkedin?: string;
  email?: string;
  portfolioUrl?: string;
  resume?: string;
  portrait?: { src: string; alt: string; width: number; height: number };
}

export const profile: Profile = {
  name: 'Arshil Anwar',
  monogram: 'AA',
  roles: ['Full-Stack Developer', 'Third-Year BCA Student', 'Product Builder'],
  summary: 'Turning real-world problems into live web, mobile, and AI products.',
  objective:
    'Full-stack developer and third-year BCA student turning real-world problems into live, working products. Deployed web, mobile, and AI-based applications and competed in 7+ hackathons, including two Smart India Hackathons.',
  location: 'Prayagraj, Uttar Pradesh, India',
  phone: '+91-8799212928',
  github: 'https://github.com/ARSHIL20',
  linkedin: 'https://www.linkedin.com/in/arshil-anwar-16baa3309/',
  email: 'arshilanwar8799@gmail.com',
  portfolioUrl: 'https://portfolio-arshil.vercel.app',
  resume: '/Arshil-Anwar-Resume.pdf',
  portrait: { src: '/images/portraits/arshil.webp', alt: 'Arshil Anwar', width: 650, height: 867 },
};

export const siteTitle = 'Arshil Anwar — Full-Stack Developer, BCA Student & Product Builder';

export function siteUrl() {
  const value = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  return value ? new URL(value) : undefined;
}
