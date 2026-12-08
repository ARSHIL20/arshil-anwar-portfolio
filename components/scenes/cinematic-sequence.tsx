'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneBoundary } from './scene-boundary';
import SkyCloudShader from './sky-cloud-shader';
import type { CloudMixInput } from './sky-cloud-shader';
import styles from './cinematic-sequence.module.scss';

export function CinematicSequence({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const cloudBloom = useRef<HTMLDivElement>(null);
  const lastMix = useRef(0);
  const prevMouse = useRef<{ x: number; y: number } | null>(null);
  const sceneRect = useRef<DOMRect | null>(null);
  const moveRaf = useRef(0);
  const pendingMove = useRef({ x: 0, y: 0 });
  const mixInput = useRef<CloudMixInput>({
    x: 0.5,
    y: 0.42,
    vx: 0,
    vy: 0,
    pulseX: 0.5,
    pulseY: 0.42,
    pulseTime: -1e5,
  });

  const [visible, setVisible] = useState(true);
  const [tabActive, setTabActive] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [motionOk, setMotionOk] = useState(false);

  const mixClouds = useCallback((clientX: number, clientY: number, strong = true) => {
    const scene = visual.current;
    if (!scene || !motionOk || !strong) return;
    const now = performance.now();
    if (now - lastMix.current < 220) return;
    lastMix.current = now;

    const rect = sceneRect.current ?? scene.getBoundingClientRect();
    sceneRect.current = rect;
    const nx = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    const ny = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
    mixInput.current.pulseX = nx;
    mixInput.current.pulseY = ny;
    mixInput.current.pulseTime = now;

    const xPct = nx * 100;
    const yPct = ny * 100;

    if (cloudBloom.current) {
      cloudBloom.current.style.setProperty('--mix-x', `${xPct}%`);
      cloudBloom.current.style.setProperty('--mix-y', `${yPct}%`);
      cloudBloom.current.getAnimations().forEach((a) => a.cancel());
      cloudBloom.current.animate(
        [
          { opacity: 0, transform: 'translate(-50%, -50%) scale(0.32)' },
          { opacity: 0.65, transform: 'translate(-50%, -50%) scale(1.25)', offset: 0.35 },
          { opacity: 0, transform: 'translate(-50%, -50%) scale(1.95)' },
        ],
        { duration: 1850, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }

    if (skyRef.current) {
      const dx = (nx - 0.5) * 18;
      const dy = (ny - 0.5) * 10;
      skyRef.current.getAnimations().forEach((a) => a.cancel());
      skyRef.current.animate(
        [
          { transform: 'translate3d(var(--drift-x, 0px), calc(var(--sky-shift) + var(--drift-y, 0px)), 0) scale(var(--sky-scale))' },
          { transform: `translate3d(calc(var(--drift-x, 0px) + ${dx}px), calc(var(--sky-shift) + var(--drift-y, 0px) + ${dy}px), 0) scale(calc(var(--sky-scale) * 1.035))`, offset: 0.4 },
          { transform: 'translate3d(var(--drift-x, 0px), calc(var(--sky-shift) + var(--drift-y, 0px)), 0) scale(var(--sky-scale))' },
        ],
        { duration: 2200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
  }, [motionOk]);

  useEffect(() => {
    const node = root.current;
    const layer = visual.current;
    if (!node || !layer) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      setMotionOk(true);
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: node, start: 'top top', end: 'bottom top', scrub: .35 },
      });
      timeline.to(layer, { '--sky-shift': '-8%', '--sky-scale': '1.08', duration: 1, ease: 'none' }, 0)
        .to(layer, { '--fog': '1', duration: .55, ease: 'power1.in' }, .45);
      return () => setMotionOk(false);
    });

    const measure = () => {
      sceneRect.current = layer.getBoundingClientRect();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(layer);

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    io.observe(node);
    const onTab = () => setTabActive(!document.hidden);
    document.addEventListener('visibilitychange', onTab);

    const checkDialogs = () => setDialogOpen(Boolean(document.querySelector('[role="dialog"]')));
    checkDialogs();
    const mo = new MutationObserver(checkDialogs);
    mo.observe(document.body, { childList: true, subtree: false });

    return () => {
      media.revert();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onTab);
      if (moveRaf.current) cancelAnimationFrame(moveRaf.current);
    };
  }, []);

  useEffect(() => {
    if (!motionOk) return;
    const context = document.createElement('canvas').getContext('webgl2');
    setWebgl(Boolean(context));
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  }, [motionOk]);

  return (
    <div
      id="atmosphere"
      ref={root}
      className={styles.sequence}
      onPointerMove={(event) => {
        const layer = visual.current;
        if (!layer || !motionOk || dialogOpen || event.pointerType !== 'mouse') return;
        pendingMove.current.x = event.clientX;
        pendingMove.current.y = event.clientY;
        if (moveRaf.current) return;

        moveRaf.current = requestAnimationFrame(() => {
          moveRaf.current = 0;
          const rect = sceneRect.current ?? layer.getBoundingClientRect();
          sceneRect.current = rect;
          const { x: clientX, y: clientY } = pendingMove.current;
          const u = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
          const v = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
          if (prevMouse.current) {
            mixInput.current.vx = Math.max(-1.4, Math.min(1.4, (u - prevMouse.current.x) * 24));
            mixInput.current.vy = Math.max(-1.4, Math.min(1.4, (v - prevMouse.current.y) * 24));
          }
          prevMouse.current = { x: u, y: v };
          mixInput.current.x = u;
          mixInput.current.y = v;

          if (skyRef.current) {
            const nx = clientX / window.innerWidth - .5;
            const ny = clientY / window.innerHeight - .5;
            skyRef.current.style.setProperty('--drift-x', `${nx * 24}px`);
            skyRef.current.style.setProperty('--drift-y', `${ny * 14}px`);
          }
        });
      }}
      onPointerUp={(event) => {
        if (event.pointerType === 'mouse' && event.button === 0 && !(event.target instanceof Element && event.target.closest('button, a'))) {
          mixClouds(event.clientX, event.clientY, true);
        }
      }}
      onTouchStart={(event) => {
        const native = event.touches[0];
        if (native && !(event.target instanceof Element && event.target.closest('button, a'))) {
          mixClouds(native.clientX, native.clientY, true);
        }
      }}
    >
      <div className={styles.visual} ref={visual} aria-hidden="true" data-motion={motionOk ? 'on' : 'off'}>
        <div className={styles.sky} ref={skyRef}>
          <Image src="/images/sky/day.webp" alt="" fill priority sizes="100vw" />
        </div>
        {webgl && motionOk && (
          <SceneBoundary>
            <SkyCloudShader input={mixInput} active={visible && tabActive && !dialogOpen} />
          </SceneBoundary>
        )}
        <div className={styles.cloudVeil} />
        <div className={styles.skySunGlow} />
        <div className={styles.cloudBloom} ref={cloudBloom} />
        <div className={styles.grade} />
        <div className={styles.fog} />
      </div>
      <div className={styles.foreground}>{children}</div>
    </div>
  );
}
