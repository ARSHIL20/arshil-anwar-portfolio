'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Compass, Gamepad2, GraduationCap, HeartPulse, Layers, ShieldCheck, Wallet, Workflow } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import type { MajorProject } from '@/data/projects';
import styles from './projects.module.scss';

const icons = {
  shield: ShieldCheck,
  standards: Workflow,
  pharma: HeartPulse,
  campus: GraduationCap,
  access: Compass,
  finance: Wallet,
  portfolio: Layers,
  game: Gamepad2,
};

export function ProjectVisual({ project, priority = false }: { project: MajorProject; priority?: boolean }) {
  const cover = project.images?.[0];
  const Icon = icons[project.key];
  const reduced = useSafeReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const moveRaf = useRef(0);
  const movePos = useRef({ x: 0, y: 0 });
  const [tilted, setTilted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const showCover = Boolean(cover) && !imgFailed;

  useEffect(() => () => {
    if (moveRaf.current) window.cancelAnimationFrame(moveRaf.current);
  }, []);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 22 });
  const sy = useSpring(my, { stiffness: 170, damping: 22 });
  const rotateY = useTransform(sx, (v) => (reduced ? 0 : v * 7.5));
  const rotateX = useTransform(sy, (v) => (reduced ? 0 : -v * 6));

  const onEnter = () => {
    if (reduced || !rootRef.current) return;
    rectRef.current = rootRef.current.getBoundingClientRect();
  };

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch' || !rootRef.current) return;
    if (!tilted) setTilted(true);
    movePos.current.x = event.clientX;
    movePos.current.y = event.clientY;
    if (!rectRef.current) rectRef.current = rootRef.current.getBoundingClientRect();
    if (moveRaf.current) return;

    moveRaf.current = window.requestAnimationFrame(() => {
      moveRaf.current = 0;
      const el = rootRef.current;
      if (!el) return;
      const rect = rectRef.current ?? el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const { x: clientX, y: clientY } = movePos.current;
      const rx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ry = ((clientY - rect.top) / rect.height) * 2 - 1;
      mx.set(rx);
      my.set(ry);
      el.style.setProperty('--px', `${((clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty('--py', `${((clientY - rect.top) / rect.height) * 100}%`);
    });
  };

  const onLeave = () => {
    rectRef.current = null;
    if (moveRaf.current) {
      window.cancelAnimationFrame(moveRaf.current);
      moveRaf.current = 0;
    }
    mx.set(0);
    my.set(0);
    setTilted(false);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || !rootRef.current || !pulseRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    pulseRef.current.style.left = `${x}%`;
    pulseRef.current.style.top = `${y}%`;
    pulseRef.current.getAnimations().forEach((a) => a.cancel());
    pulseRef.current.animate(
      [
        { opacity: 0.9, transform: 'translate(-50%, -50%) scale(0.15)' },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(2.8)' },
      ],
      { duration: 750, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  };

  return (
    <motion.div
      ref={rootRef}
      className={styles.visual}
      data-project-key={project.key}
      data-hovered={tilted || undefined}
      aria-hidden={showCover ? undefined : true}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onPointerDown}
      style={tilted && !reduced ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
    >
      {showCover && cover ? (
        <Image src={cover.src} alt={cover.alt} fill priority={priority} sizes="(max-width: 760px) 92vw, 55vw" onError={() => setImgFailed(true)} />
      ) : (
        <div className={styles.projectGraphic}>
          <Icon strokeWidth={0.9} size={104} />
          <span>{project.name}</span>
        </div>
      )}
      <span className={styles.photoSpotlight} aria-hidden="true" />
      <span ref={pulseRef} className={styles.photoBurst} aria-hidden="true" />
    </motion.div>
  );
}
