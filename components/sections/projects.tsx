import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FluidHeading } from '@/components/scenes/fluid-heading';
import { ProjectVisual } from '@/components/projects/project-visual';
import { ProjectSwitcher } from '@/components/projects/project-switcher';
import { majorProjects, minorProjects } from '@/data/projects';
import styles from '@/components/projects/projects.module.scss';

export function Projects() {
  return (
    <section id="projects" aria-labelledby="work-heading" className={`section ${styles.section}`}>
      <div className="shell" data-entrance>
        <div className={styles.sectionHead} data-entrance-item>
          <div>
            <p className="kicker">Major &amp; Minor</p>
            <FluidHeading />
          </div>
          <p className="lede">Full-stack platforms, applied AI systems, and Android apps organized into Major and Minor builds.</p>
        </div>
        <ProjectSwitcher minors={minorProjects}>
          {majorProjects.map((project, index) => (
            <article key={project.slug} className={`${styles.feature} ${index === 0 ? styles.featured : ''}`}>
              <Link href={`/projects/${project.slug}`} className={styles.visualLink} aria-label={`Read the ${project.name} case study`}>
                <ProjectVisual project={project} />
                <span className={styles.visualArrow} aria-hidden="true"><ArrowUpRight size={20} /></span>
              </Link>
              <div className={styles.featureCopy}>
                <div className={styles.featureMeta}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p className="kicker">{project.category}</p>
                </div>
                <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
                <p className="lede">{project.summary}</p>
                <ul className={styles.tags} aria-label="Technologies">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className={styles.actions}>
                  <Link href={`/projects/${project.slug}`} className="text-link">
                    Read case study <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                      Live demo <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">
                      GitHub <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </ProjectSwitcher>
      </div>
    </section>
  );
}
