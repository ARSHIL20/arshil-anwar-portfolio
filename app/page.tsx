import type { Metadata } from 'next';
import { ScrollMotion } from '@/components/animations/scroll-motion';
import { CloudCompanion } from '@/components/animations/cloud-companion';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { CinematicSequence } from '@/components/scenes/cinematic-sequence';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Projects } from '@/components/sections/projects';
import { Journey } from '@/components/sections/journey';
import { Certificates } from '@/components/sections/certificates';
import { Contact } from '@/components/sections/contact';
import { profile, siteUrl } from '@/data/profile';

const origin = siteUrl();
export const metadata: Metadata = origin ? { alternates: { canonical: origin } } : {};
const person = {
  '@context': 'https://schema.org', '@type': 'Person',
  name: profile.name,
  jobTitle: profile.roles[0],
  description: profile.objective,
  alumniOf: 'United Institute of Management, Prayagraj',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Prayagraj',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
  ...(origin ? { url: origin.toString() } : {}),
};

export default function PortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
      <SiteHeader home />
      <ScrollMotion />
      <CloudCompanion />
      <main id="main-content" tabIndex={-1}>
        <CinematicSequence><Hero /></CinematicSequence>
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
