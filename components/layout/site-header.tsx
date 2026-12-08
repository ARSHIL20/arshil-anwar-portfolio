'use client';

import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profile } from '@/data/profile';
import styles from './site-header.module.scss';

const links = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Education', 'education'], ['Hackathons', 'hackathons'],
  ['Certificates', 'certificates'], ['Contact', 'contact'],
] as const;
const topLinks = links.filter(([, id]) => ['about', 'skills', 'projects', 'experience'].includes(id));

export function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [overScene, setOverScene] = useState(home);

  useEffect(() => {
    if (!home) return;
    const sections = links.flatMap(([, id]) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const atmosphere = document.getElementById('atmosphere');
    const root = document.documentElement;
    let frame = 0;
    const check = () => {
      frame = 0;
      const focusLine = window.innerHeight * .36;
      const sectionTops = sections.map((element) => ({ id: element.id, top: element.getBoundingClientRect().top }));
      const atmosphereBottom = atmosphere?.getBoundingClientRect().bottom ?? 0;
      const scrollRange = Math.max(0, root.scrollHeight - root.clientHeight);
      const y = window.scrollY;
      const current = sectionTops.filter((item) => item.top < focusLine).at(-1);
      setActiveId(current?.id ?? 'home');
      setOverScene(atmosphereBottom > 110);
      root.style.setProperty('--page-progress', String(scrollRange > 0 ? y / scrollRange : 0));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      root.style.removeProperty('--page-progress');
    };
  }, [home]);

  const anchor = (id: string) => home ? `#${id}` : `/#${id}`;
  const pillTarget = hoveredId ?? (topLinks.some(([, id]) => id === activeId) ? activeId : null);

  return (
    <header className={styles.header} data-scene={overScene || undefined}>
      <div className={styles.inner}>
        <a className={styles.brand} href={anchor('home')} aria-label="AA. Arshil Anwar, home">{profile.monogram}<span>.</span></a>
        <nav aria-label="Primary" className={styles.desktop} onPointerLeave={() => setHoveredId(null)}>
          {topLinks.map(([label, id]) => {
            const showPill = pillTarget === id;
            const isCurrent = home && activeId === id;
            return (
              <a
                href={anchor(id)}
                key={id}
                onPointerEnter={() => setHoveredId(id)}
                onFocus={() => setHoveredId(id)}
                onBlur={() => setHoveredId(null)}
                aria-current={isCurrent ? 'location' : undefined}
              >
                {showPill && (
                  <motion.span
                    layoutId="header-animated-tab"
                    className={styles.tabPill}
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className={styles.tabText}>{label}</span>
              </a>
            );
          })}
        </nav>
        <div className={styles.controls}>
          {profile.resume && <a className={styles.quick} href="/resume"><ArrowDownToLine size={15} aria-hidden="true" /> Resume</a>}
          <a className={styles.quick} href={anchor('contact')}>Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="icon" aria-label="Open site menu" className={styles.control}><Menu size={18} aria-hidden="true" /></Button>
            </DialogTrigger>
            <DialogContent className={styles.sheet} data-lenis-prevent>
              <DialogTitle className="heading">Explore</DialogTitle>
              <DialogDescription className="visually-hidden">Portfolio navigation</DialogDescription>
              <nav aria-label="All sections" className={styles.sheetLinks}>
                {links.map(([label, id]) => (
                  <a href={anchor(id)} key={id} onClick={() => setOpen(false)} aria-current={home && activeId === id ? 'location' : undefined}>
                    {label}<ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ))}
                {profile.resume && <a href="/resume" onClick={() => setOpen(false)}>Resume<ArrowDownToLine size={16} aria-hidden="true" /></a>}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      {home && <div className={styles.progress} aria-hidden="true" />}
    </header>
  );
}
