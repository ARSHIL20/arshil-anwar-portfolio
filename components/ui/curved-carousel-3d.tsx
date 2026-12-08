'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import styles from './curved-carousel-3d.module.scss';

export interface CurvedSlide {
  id: string;
  kicker: string;
  title: string;
  caption: string;
  image?: string;
  badge?: string;
  href?: string;
  kind?: 'certificate' | 'hackathon';
}

export function CurvedCarousel3D({
  slides,
  ariaLabel,
  onSelectSlide,
}: {
  slides: CurvedSlide[];
  ariaLabel: string;
  onSelectSlide?: (slide: CurvedSlide, index: number) => void;
}) {
  const reduced = useSafeReducedMotion();
  const [active, setActive] = useState(0);
  const [stepX, setStepX] = useState(215);
  const dragStart = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const update = () => setStepX(window.innerWidth < 640 ? 128 : 215);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const step = useCallback(
    (delta: number) => {
      if (!count) return;
      setActive((prev) => (prev + delta + count) % count);
    },
    [count],
  );

  if (!count) return null;

  const current = slides[active];

  return (
    <div
      className={styles.wrap}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
      }}
      onPointerDown={(event) => {
        if (event.target instanceof Element && event.target.closest('button, a')) return;
        dragStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (dragStart.current === null) return;
        const delta = event.clientX - dragStart.current;
        dragStart.current = null;
        if (Math.abs(delta) > 38) step(delta < 0 ? 1 : -1);
      }}
    >
      <div className={styles.stage}>
        {slides.map((slide, index) => {
          let offset = index - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const visible = abs <= 2;
          const isCenter = offset === 0;
          const Icon = slide.kind === 'hackathon' ? Trophy : FileText;

          return (
            <motion.button
              key={slide.id}
              type="button"
              className={styles.card}
              data-center={isCenter || undefined}
              aria-hidden={!visible || undefined}
              tabIndex={visible ? 0 : -1}
              initial={false}
              animate={{
                x: offset * stepX,
                z: reduced ? 0 : -abs * 135,
                rotateY: reduced ? 0 : offset * -24,
                scale: isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14),
                opacity: visible ? (isCenter ? 1 : Math.max(0.42, 1 - abs * 0.28)) : 0,
              }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 24 }}
              style={{ zIndex: 10 - abs, pointerEvents: visible ? 'auto' : 'none' }}
              onClick={() => {
                if (isCenter) {
                  onSelectSlide?.(slide, index);
                } else {
                  setActive(index);
                }
              }}
            >
              <div className={styles.media}>
                {slide.image ? (
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 72vw, 310px"
                  />
                ) : (
                  <div className={styles.art}>
                    <Icon size={40} strokeWidth={1.3} aria-hidden="true" />
                  </div>
                )}
                {slide.badge && <span className={styles.badge}>{slide.badge}</span>}
              </div>
              <div className={styles.cardCopy}>
                <p className="kicker">{slide.kicker}</p>
                <h4>{slide.title}</h4>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className={styles.hud}>
        <div className={styles.meta}>
          <p className={styles.counter}>
            {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>
          <p className={styles.caption}>{current.caption}</p>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Previous slide"
            onClick={() => step(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Next slide"
            onClick={() => step(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          {onSelectSlide && (
            <button
              type="button"
              className="pill outline"
              onClick={() => onSelectSlide(current, active)}
            >
              {current.kind === 'hackathon' ? 'View detail' : 'Inspect'} <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
