'use client';

import { useEffect } from 'react';

export function ScrollMotion() {
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;

    const init = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const media = gsap.matchMedia();
      media.add('(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        // @ts-expect-error CSS side-effect import for desktop Lenis
        void import('lenis/dist/lenis.css');
        const lenis = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          anchors: { offset: -88 },
          prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
          syncTouch: false,
        });
        const update = () => ScrollTrigger.update();
        const tick = (seconds: number) => lenis.raf(seconds * 1000);
        const syncDialogLock = () => {
          if (document.querySelector('[role="dialog"]')) lenis.stop();
          else lenis.start();
        };
        syncDialogLock();
        const mo = new MutationObserver(syncDialogLock);
        mo.observe(document.body, { childList: true, subtree: false });
        lenis.on('scroll', update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        return () => {
          mo.disconnect();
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
            { y: 20 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top 92%', end: 'top 45%', scrub: 0.45 },
            },
          );
        });

        document.querySelectorAll<HTMLElement>('main section h2.heading').forEach((heading) => {
          gsap.fromTo(
            heading,
            { y: 18 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: { trigger: heading, start: 'top 94%', end: 'top 52%', scrub: 0.42 },
            },
          );
        });

        document.querySelectorAll<HTMLElement>('#projects [class*=visualLink]').forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: i % 2 === 0 ? 16 : -10 },
            {
              y: i % 2 === 0 ? -12 : 12,
              ease: 'none',
              scrollTrigger: { trigger: card, start: 'top 95%', end: 'bottom 20%', scrub: 0.5 },
            },
          );
        });

        let refreshTimer = 0;
        const onResize = () => {
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
        };
        window.addEventListener('resize', onResize, { passive: true });

        return () => {
          window.clearTimeout(refreshTimer);
          window.removeEventListener('resize', onResize);
        };
      });

      revert = () => media.revert();
    };

    let started = false;
    const startMotion = () => {
      if (started) return;
      started = true;
      window.removeEventListener('wheel', startMotion);
      window.removeEventListener('touchstart', startMotion);
      window.removeEventListener('scroll', startMotion);
      window.removeEventListener('keydown', onKey);
      void init();
    };
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'End', 'Home'].includes(event.code)) startMotion();
    };
    window.addEventListener('wheel', startMotion, { once: true, passive: true });
    window.addEventListener('touchstart', startMotion, { once: true, passive: true });
    window.addEventListener('scroll', startMotion, { once: true, passive: true });
    window.addEventListener('keydown', onKey, { passive: true });
    return () => {
      disposed = true;
      window.removeEventListener('wheel', startMotion);
      window.removeEventListener('touchstart', startMotion);
      window.removeEventListener('scroll', startMotion);
      window.removeEventListener('keydown', onKey);
      revert?.();
    };
  }, []);
  return null;
}
