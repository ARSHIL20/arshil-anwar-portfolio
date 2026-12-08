'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        anchors: { offset: -88 },
        prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
        syncTouch: false,
      });
      const update = () => ScrollTrigger.update();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on('scroll', update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.off('scroll', update);
        lenis.destroy();
      };
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Never start below-fold sections at opacity: 0 or hidden clip-path so tab switches never hide text
      document.querySelectorAll<HTMLElement>('[data-entrance]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-entrance-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 18 },
          {
            y: 0,
            duration: .65,
            stagger: .06,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 92%', once: true },
            clearProps: 'transform',
          },
        );
      });

      document.querySelectorAll<HTMLElement>('main section').forEach((section) => {
        if (section.id === 'home') return;
        const inner = section.querySelector<HTMLElement>('.shell');
        if (!inner) return;
        gsap.fromTo(
          inner,
          { y: 28, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 92%', end: 'top 42%', scrub: 0.45 },
          },
        );
      });

      document.querySelectorAll<HTMLElement>('main section h2.heading').forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 22, letterSpacing: '-0.022em' },
          {
            y: 0,
            letterSpacing: '-0.044em',
            ease: 'none',
            scrollTrigger: { trigger: heading, start: 'top 94%', end: 'top 52%', scrub: 0.42 },
          },
        );
      });

      document.querySelectorAll<HTMLElement>('#projects [class*=visualLink]').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: i % 2 === 0 ? 18 : -12, scale: 0.97 },
          {
            y: i % 2 === 0 ? -14 : 14,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 95%', end: 'bottom 20%', scrub: 0.5 },
          },
        );
      });

      let refreshTimer = 0;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
      });
      ro.observe(document.body);

      return () => {
        window.clearTimeout(refreshTimer);
        ro.disconnect();
      };
    });

    return () => media.revert();
  }, []);
  return null;
}
