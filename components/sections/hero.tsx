'use client';

import dynamic from 'next/dynamic';
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profile } from '@/data/profile';
import FluidType from '@/components/ui/fluid-type';
import styles from './hero.module.scss';

const EliasPortfolio = dynamic(() => import('@/components/scenes/elias-portfolio'), {
  loading: () => <p role="status">Loading the introduction…</p>,
  ssr: false,
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const [fluidEnabled, setFluidEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const check = () => {
      if (!media.matches) {
        setFluidEnabled(false);
        return;
      }
      const probe = document.createElement('canvas').getContext('webgl2');
      setFluidEnabled(Boolean(probe?.getExtension('EXT_color_buffer_float')));
      probe?.getExtension('WEBGL_lose_context')?.loseContext();
    };
    check();
    media.addEventListener('change', check);
    const preload = window.setTimeout(() => { void import('@/components/scenes/elias-portfolio'); }, 120);
    return () => {
      window.clearTimeout(preload);
      media.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      const scope = ref.current;
      if (!scope) return;
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.fromTo(scope.querySelector('[data-name-reveal]'), { yPercent: 18, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: .75, clearProps: 'transform,opacity',
      });
      timeline.fromTo(scope.querySelectorAll('[data-hero-detail]'), { y: 14, opacity: 0 }, {
        y: 0, opacity: 1, duration: .65, stagger: .07, clearProps: 'transform,opacity',
      }, .18);
    });
    return () => match.revert();
  }, []);

  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className={styles.hero}
      ref={ref}
    >
      <div className={styles.middle}>
        <div className={styles.identity} data-hero-detail>
          {profile.roles.map((role) => <span key={role}>{role}</span>)}
        </div>

        <div className={styles.nameGlassStage} data-fluid={fluidEnabled || undefined} data-name-reveal>
          <h1
            id="hero-name"
            className={fluidEnabled ? 'visually-hidden' : styles.name}
          >
            Arshil <em>Anwar</em>
          </h1>
          {fluidEnabled && (
            <div className={styles.fluidOverlay} aria-hidden="true">
              <FluidType
                lines={['Arshil Anwar']}
                colors={['#0d5696', '#67befa', '#ffffff', '#1c7cd1']}
                outline="rgba(255, 255, 255, 0.78)"
                spill={0.13}
                linger={0.85}
                swirl={0.75}
                aberration={34}
                className={styles.fluidName}
              />
            </div>
          )}
        </div>

        <p className={styles.strap} data-hero-detail>{profile.summary}</p>
        <div className={styles.actions} data-hero-detail>
          <motion.a href="#projects" className={styles.cta} whileHover={!reduced ? { y: -2, scale: 1.02 } : undefined} whileTap={!reduced ? { scale: .965 } : undefined} transition={{ type: 'spring', stiffness: 420, damping: 24 }}>
            Explore my work <ArrowUpRight size={17} aria-hidden="true" />
          </motion.a>
          {profile.resume && <Button asChild variant="outline" className={styles.intro}><a href="/resume">View resume <ArrowDownToLine size={16} /></a></Button>}
          <Dialog>
            <DialogTrigger asChild>
              <motion.button
                type="button"
                className={`pill outline ${styles.intro}`}
                whileHover={!reduced ? { y: -2, scale: 1.02 } : undefined}
                whileTap={!reduced ? { scale: .965 } : undefined}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                Meet Arshil <ArrowUpRight size={15} aria-hidden="true" />
              </motion.button>
            </DialogTrigger>
            <DialogContent className={styles.introDialog} data-lenis-prevent>
              <DialogTitle className="heading">Meet Arshil</DialogTitle>
              <DialogDescription className="lede">Read about my work and how I approach projects.</DialogDescription>
              <EliasPortfolio />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className={styles.bottom}>
        <span className={styles.location}>{profile.location}</span>
        <a href="#about" className={styles.scroll}><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
        <div className={styles.links}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} aria-hidden="true" /></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          <a href="#contact" aria-label="Contact me"><ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
