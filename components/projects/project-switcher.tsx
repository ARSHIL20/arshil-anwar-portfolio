'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { MajorProject } from '@/data/projects';
import styles from './projects.module.scss';

export function ProjectSwitcher({ minors, children }: { minors: MajorProject[]; children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  const [category, setCategory] = useState('all');
  const [technology, setTechnology] = useState('all');
  const categories = useMemo(() => [...new Set(minors.map((project) => project.category))], [minors]);
  const technologies = useMemo(() => [...new Set(minors.flatMap((project) => project.technologies))].sort(), [minors]);
  const filtered = minors.filter((project) => (category === 'all' || project.category === category)
    && (technology === 'all' || project.technologies.includes(technology)));

  return (
    <Tabs
      defaultValue="major"
      className={styles.switcher}
      onValueChange={() => {
        void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        });
      }}
    >
      <TabsList className={styles.tabList} aria-label="Project type">
        <TabsTrigger value="major">Major</TabsTrigger>
        <TabsTrigger value="minor">Minor</TabsTrigger>
      </TabsList>
      <TabsContent value="major" className={styles.major}>{children}</TabsContent>
      <TabsContent value="minor" className={styles.minor}>
        <div className={styles.filters}>
          <label>Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((entry) => <option key={entry}>{entry}</option>)}
            </select>
          </label>
          <label>Technology
            <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
              <option value="all">All technologies</option>
              {technologies.map((entry) => <option key={entry}>{entry}</option>)}
            </select>
          </label>
        </div>
        {filtered.length ? (
          <ul className={styles.archive}>
            {filtered.map((project, index) => (
              <motion.li
                layout={!reduced}
                key={project.slug}
                className={styles.minorCard}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : index * 0.03, type: 'spring', stiffness: 260, damping: 24 }}
                whileHover={reduced ? undefined : { y: -4 }}
              >
                <div className={styles.minorHead}>
                  <span className={styles.minorIcon} aria-hidden="true">
                    <Layers size={18} />
                  </span>
                  <div className={styles.minorTitleWrap}>
                    <p className="kicker">{project.category} · {project.status}</p>
                    <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
                  </div>
                </div>
                <p className={`lede ${styles.minorSummary}`}>{project.summary}</p>
                <div className={styles.minorDetails}>
                  <ul className={styles.tags} aria-label="Technologies">
                    {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  <div className={styles.actions}>
                    <Link href={`/projects/${project.slug}`} className="text-link">
                      Read case study <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                        Live demo <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">
                        <FolderGit2 size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="lede" role="status">No projects match these filters.</p>
        )}
      </TabsContent>
    </Tabs>
  );
}
