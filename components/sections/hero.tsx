'use client';

import dynamic from 'next/dynamic';
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profile } from '@/data/profile';
import styles from './hero.module.scss';

const FluidType = dynamic(() => import('@/components/ui/fluid-type'), { ssr: false });
const preloadElias = () => {
  void import('@/components/scenes/elias-portfolio');
};
const EliasPortfolio = dynamic(() => import('@/components/scenes/elias-portfolio'), {
  loading: () => <p role="status">Loading the introduction…</p>,
  ssr: false,
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [fluidEligible, setFluidEligible] = useState<boolean | null>(null);
  const [fluidActive, setFluidActive] = useState(false);
  const [fluidPainted, setFluidPainted] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const sync = () => {
      const ok = media.matches;
      setMotionOk(ok);
      if (!ok) {
        setFluidActive(false);
        return;
      }
      if (fluidEligible === null) {
        const probe = document.createElement('canvas').getContext('webgl2');
        const supported = Boolean(probe?.getExtension('EXT_color_buffer_float'));
        probe?.getExtension('WEBGL_lose_context')?.loseContext();
        setFluidEligible(supported);
        if (supported) {
          if ('requestIdleCallback' in window) {
            window.requestIdleCallback(() => setFluidActive(true), { timeout: 1800 });
          } else {
            globalThis.setTimeout(() => setFluidActive(true), 1200);
          }
        }
      } else if (fluidEligible) {
        setFluidActive(true);
      }
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
    };
  }, [fluidEligible]);

  const activateFluid = () => {
    if (!motionOk || fluidActive || fluidEligible === false) return;
    if (fluidEligible) setFluidActive(true);
  };

  useEffect(() => {
    if (!fluidActive || fluidEligible !== true) {
      setFluidPainted(false);
      return;
    }
    let checks = 0;
    const checkCanvas = window.setInterval(() => {
      checks += 1;
      const el = ref.current?.querySelector('canvas');
      if (el && el.width > 0) {
        setFluidPainted(true);
        window.clearInterval(checkCanvas);
      } else if (checks >= 50) {
        window.clearInterval(checkCanvas);
      }
    }, 80);
    return () => window.clearInterval(checkCanvas);
  }, [fluidActive, fluidEligible]);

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

        <div
          className={styles.nameGlassStage}
          data-fluid={fluidPainted || undefined}
          data-name-reveal
          onPointerEnter={activateFluid}
          onPointerMove={activateFluid}
        >
          <h1
            id="hero-name"
            className={fluidPainted || (motionOk && fluidEligible !== false) ? 'visually-hidden' : styles.name}
          >
            Arshil <em>Anwar</em>
          </h1>
          {motionOk && fluidEligible && fluidActive && (
            <div className={styles.fluidOverlay} aria-hidden="true">
              <FluidType
                lines={['Arshil Anwar']}
                colors={['#083b6e', '#1a75cc', '#dff2ff', '#0c5499']}
                outline="rgba(255, 255, 255, 0.94)"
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
          <a href="#projects" className={styles.cta}>
            Explore my work <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          {profile.resume && <Button asChild variant="outline" className={styles.intro}><a href="/resume">View resume <ArrowDownToLine size={16} aria-hidden="true" /></a></Button>}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className={`pill outline ${styles.intro}`}
                onPointerEnter={preloadElias}
                onFocus={preloadElias}
                onTouchStart={preloadElias}
              >
                Meet Arshil <ArrowUpRight size={15} aria-hidden="true" />
              </button>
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
