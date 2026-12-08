import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { ProjectGallery } from '@/components/projects/project-gallery';
import { ProjectVisual } from '@/components/projects/project-visual';
import { allProjects, getProject } from '@/data/projects';
import { siteUrl } from '@/data/profile';
import projectStyles from '@/components/projects/projects.module.scss';
import styles from './case-study.module.scss';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = siteUrl();
  const canonical = url ? new URL(`/projects/${project.slug}`, url).toString() : undefined;
  return {
    title: project.name,
    description: project.summary,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: project.name, description: project.summary,
      ...(canonical ? { url: canonical } : {}),
      ...(project.images?.[0] && url ? { images: [project.images[0].src] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | Arshil Anwar`,
      description: project.summary,
    },
  };
}

export default async function CaseStudy({ params }: { params: Params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const i = allProjects.indexOf(project);
  const previous = allProjects[i - 1];
  const next = allProjects[i + 1];
  const url = siteUrl();
  const json = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.name, description: project.summary,
    ...(url ? { url: new URL(`/projects/${project.slug}`, url).toString() } : {}),
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`shell ${styles.main}`} tabIndex={-1}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }} />
        <Link href="/#projects" className="text-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
        <header className={styles.header}>
          <p className="kicker">{project.category}</p>
          <h1 className="heading">{project.name}</h1>
          <p className="lede">{project.summary}</p>
          <div className={styles.links}>
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="pill primary">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="pill outline">View source <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.images?.length ? <ProjectGallery name={project.name} images={project.images} /> : null}
          </div>
        </header>
        <div className={styles.visual}><ProjectVisual project={project} priority /></div>
        <dl className={styles.facts}>
          <div><dt className="kicker">Status</dt><dd>{project.status}</dd></div>
          <div><dt className="kicker">For</dt><dd>{project.audience}</dd></div>
          <div><dt className="kicker">Technology</dt><dd><ul className={projectStyles.tags}>{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
        </dl>
        <div className={styles.article}>
          <section aria-labelledby="problem"><h2 id="problem">Problem</h2><p>{project.problem}</p></section>
          <section aria-labelledby="approach"><h2 id="approach">Solution</h2><p>{project.solution}</p></section>
          <section aria-labelledby="design"><h2 id="design">Product decisions</h2><p>{project.design}</p></section>
          <section aria-labelledby="architecture"><h2 id="architecture">Architecture</h2><p>{project.architecture}</p></section>
          <section aria-labelledby="features"><h2 id="features">Features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          <section aria-labelledby="contribution"><h2 id="contribution">Contribution</h2><p>{project.role}</p></section>
          <section aria-labelledby="status"><h2 id="status">Results and limitations</h2><p>{project.limitations}</p></section>
          <section aria-labelledby="future"><h2 id="future">Next steps</h2><p>{project.future}</p></section>
        </div>
        <nav aria-label="Case studies" className={styles.projectNav}>
          {previous ? <Link href={`/projects/${previous.slug}`} className="text-link"><ArrowLeft size={16} aria-hidden="true" /> {previous.name}</Link> : <Link href="/#projects" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>}
          {next ? <Link href={`/projects/${next.slug}`} className="text-link">{next.name} <ArrowRight size={16} aria-hidden="true" /></Link> : <Link href="/#contact" className="text-link">Contact <ArrowRight size={16} aria-hidden="true" /></Link>}
        </nav>
      </main>
    </>
  );
}
