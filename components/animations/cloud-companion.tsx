'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import styles from './cloud-companion.module.scss';

type Mood = 'track' | 'sparkle' | 'love' | 'surprised';

const PET_MOODS: Mood[] = ['sparkle', 'love'];

export function CloudCompanion() {
  const reduced = useSafeReducedMotion();
  const [motionOk, setMotionOk] = useState(false);
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setMotionOk(media.matches);
    update();
    media.addEventListener('change', update);

    let idleId = 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setIdleReady(true), { timeout: 1800 });
    } else {
      timerId = globalThis.setTimeout(() => setIdleReady(true), 1400);
    }

    return () => {
      media.removeEventListener('change', update);
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId) globalThis.clearTimeout(timerId);
    };
  }, []);

  if (!motionOk || reduced || !idleReady) return null;
  return <CloudCompanionStage />;
}

function CloudCompanionStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const petRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>('track');
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const moodIndex = useRef(0);
  const moodTimer = useRef<number>(0);
  const petCenter = useRef<{ x: number; y: number } | null>(null);
  const moveRaf = useRef(0);
  const pendingPointer = useRef({ x: 0, y: 0 });
  const dialogOpenRef = useRef(false);
  const userDraggedRef = useRef(false);
  const suppressClickRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const scrollSpring = useSpring(scrollYProgress, { stiffness: 52, damping: 26 });

  const petX = useMotionValue(0);
  const petY = useMotionValue(0);
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 170, damping: 24 });
  const eyeY = useSpring(rawEyeY, { stiffness: 170, damping: 24 });

  useEffect(() => {
    const measure = () => {
      const pet = petRef.current;
      if (!pet) return;
      const rect = pet.getBoundingClientRect();
      if (userDraggedRef.current) {
        const curX = petX.get();
        const curY = petY.get();
        const baseLeft = rect.left - curX;
        const baseTop = rect.top - curY;
        const clampedX = Math.min(Math.max(8 - baseLeft, window.innerWidth - rect.width - 8 - baseLeft), Math.max(8 - baseLeft, curX));
        const clampedY = Math.min(Math.max(8 - baseTop, window.innerHeight - rect.height - 8 - baseTop), Math.max(8 - baseTop, curY));
        if (clampedX !== curX) petX.set(clampedX);
        if (clampedY !== curY) petY.set(clampedY);
      }
      const nextRect = pet.getBoundingClientRect();
      petCenter.current = {
        x: nextRect.left + nextRect.width * 0.59,
        y: nextRect.top + nextRect.height * 0.44,
      };
    };

    const syncPause = () => {
      const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
      dialogOpenRef.current = hasDialog;
      setPaused(hasDialog || document.hidden);
    };
    syncPause();
    const mo = new MutationObserver(syncPause);
    mo.observe(document.body, { childList: true, subtree: false });
    document.addEventListener('visibilitychange', syncPause);

    const ro = new ResizeObserver(measure);
    if (petRef.current) ro.observe(petRef.current);
    measure();

    const unsubScroll = scrollSpring.on('change', (v) => {
      if (!userDraggedRef.current) {
        petY.set(v * window.innerHeight * 0.56);
      }
      petCenter.current = null;
    });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || dialogOpenRef.current) return;
      pendingPointer.current.x = event.clientX;
      pendingPointer.current.y = event.clientY;
      if (moveRaf.current) return;

      moveRaf.current = window.requestAnimationFrame(() => {
        moveRaf.current = 0;
        const pet = petRef.current;
        if (!pet) return;
        if (!petCenter.current) measure();
        const center = petCenter.current;
        if (!center) return;
        const dx = pendingPointer.current.x - center.x;
        const dy = pendingPointer.current.y - center.y;
        const angle = Math.atan2(dy, dx);
        const dist = Math.hypot(dx, dy);
        const strength = Math.min(1, dist / 150);
        rawEyeX.set(Math.cos(angle) * strength * 4.4);
        rawEyeY.set(Math.sin(angle) * strength * 3.8);
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      mo.disconnect();
      ro.disconnect();
      unsubScroll();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', syncPause);
      window.clearTimeout(moodTimer.current);
      if (moveRaf.current) window.cancelAnimationFrame(moveRaf.current);
    };
  }, [rawEyeX, rawEyeY, petX, petY, scrollSpring]);

  const triggerMood = () => {
    if (dragging || suppressClickRef.current) return;
    const next = PET_MOODS[moodIndex.current % PET_MOODS.length];
    moodIndex.current += 1;
    setMood(next);
    window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood('track'), 2200);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const el = petRef.current;
    if (!el) return;
    event.preventDefault();

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;
    const startPetX = petX.get();
    const startPetY = petY.get();
    const rect = el.getBoundingClientRect();
    const baseLeft = rect.left - startPetX;
    const baseTop = rect.top - startPetY;
    const minX = 8 - baseLeft;
    const maxX = Math.max(minX, window.innerWidth - rect.width - 8 - baseLeft);
    const minY = 8 - baseTop;
    const maxY = Math.max(minY, window.innerHeight - rect.height - 8 - baseTop);
    let moved = false;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startMouseX;
      const dy = moveEvent.clientY - startMouseY;
      if (!moved && Math.hypot(dx, dy) < 4) return;
      if (!moved) {
        moved = true;
        userDraggedRef.current = true;
        setDragging(true);
        setMood('surprised');
        window.clearTimeout(moodTimer.current);
      }
      const nextX = Math.min(maxX, Math.max(minX, startPetX + dx));
      const nextY = Math.min(maxY, Math.max(minY, startPetY + dy));
      petX.set(nextX);
      petY.set(nextY);
      petCenter.current = {
        x: baseLeft + nextX + rect.width * 0.59,
        y: baseTop + nextY + rect.height * 0.44,
      };
    };

    const finishDrag = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      if (moved) {
        suppressClickRef.current = true;
        window.setTimeout(() => { suppressClickRef.current = false; }, 120);
        setDragging(false);
        setMood('track');
        petCenter.current = null;
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  };

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      <motion.div
        ref={petRef}
        onPointerDown={handlePointerDown}
        onClick={triggerMood}
        animate={{ scale: dragging ? 1.04 : 1 }}
        transition={{ duration: 0.14 }}
        style={{ x: petX, y: petY }}
        className={styles.pet}
        data-dragging={dragging || undefined}
        data-paused={paused || undefined}
        data-mood={mood}
      >
        <AnimatePresence>
          {mood === 'sparkle' && (
            <motion.svg
              key="sparkle-fx"
              viewBox="0 0 180 120"
              className={styles.fxSvg}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25 }}
            >
              <path d="M24 22 L28 32 L38 36 L28 40 L24 50 L20 40 L10 36 L20 32 Z" fill="#ffd447" stroke="#b98316" strokeWidth="1.2" className={styles.popA} />
              <path d="M18 54 L20.5 60 L26.5 62.5 L20.5 65 L18 71 L15.5 65 L9.5 62.5 L15.5 60 Z" fill="#ffd447" stroke="#b98316" strokeWidth="1" className={styles.popB} />
              <path d="M154 14 L158.5 26 L170.5 30.5 L158.5 35 L154 47 L149.5 35 L137.5 30.5 L149.5 26 Z" fill="#ffd447" stroke="#b98316" strokeWidth="1.2" className={styles.popA} />
              <path d="M164 52 L166.5 58 L172.5 60.5 L166.5 63 L164 69 L161.5 63 L155.5 60.5 L161.5 58 Z" fill="#ffd447" stroke="#b98316" strokeWidth="1" className={styles.popB} />
            </motion.svg>
          )}
          {mood === 'love' && (
            <motion.svg
              key="love-fx"
              viewBox="0 0 180 120"
              className={styles.fxSvg}
              initial={{ opacity: 0, y: 8, scale: 0.75 }}
              animate={{ opacity: 1, y: -4, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <path d="M30 34 C30 27, 20 24, 16 30 C12 24, 2 27, 2 34 C2 43, 16 52, 16 52 C16 52, 30 43, 30 34 Z" fill="#f07892" className={styles.heartFloatA} />
              <path d="M174 26 C174 19, 164 16, 160 22 C156 16, 146 19, 146 26 C146 35, 160 44, 160 44 C160 44, 174 35, 174 26 Z" fill="#f07892" className={styles.heartFloatB} />
            </motion.svg>
          )}
        </AnimatePresence>

        <svg viewBox="-42 0 222 182" preserveAspectRatio="xMidYMid meet" className={styles.svg}>
          <defs>
            <radialGradient id="cp-cloud-base" cx="44%" cy="32%" r="66%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="62%" stopColor="#f4f8fd" />
              <stop offset="88%" stopColor="#e2ecf7" />
              <stop offset="100%" stopColor="#cbd9eb" />
            </radialGradient>
            <linearGradient id="cp-pointer-wood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4965a" />
              <stop offset="55%" stopColor="#9d6334" />
              <stop offset="100%" stopColor="#6a3e1b" />
            </linearGradient>
            <linearGradient id="cp-scarf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#72aee3" />
              <stop offset="55%" stopColor="#4f90cc" />
              <stop offset="100%" stopColor="#3b77b3" />
            </linearGradient>
            <linearGradient id="cp-bag" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7e5a42" />
              <stop offset="100%" stopColor="#523726" />
            </linearGradient>
            <radialGradient id="cp-eye-iris" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#355d8f" />
              <stop offset="55%" stopColor="#162944" />
              <stop offset="100%" stopColor="#091322" />
            </radialGradient>
            <radialGradient id="cp-blush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f68fa1" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#f6a6b2" stopOpacity="0" />
            </radialGradient>
            <filter id="cp-soft-shadow" x="-25%" y="-15%" width="150%" height="145%">
              <feDropShadow dx="0" dy="6" stdDeviation="3.5" floodColor="#13426b" floodOpacity="0.16" />
            </filter>
          </defs>

          <ellipse cx="90" cy="162" rx="40" ry="6.5" fill="#184e7d" opacity="0.14" />

          <g filter="url(#cp-soft-shadow)">
            <ellipse cx="72" cy="146" rx="12.5" ry="10.5" fill="url(#cp-cloud-base)" stroke="#b3c4dc" strokeWidth="1.2" />
            <ellipse cx="108" cy="146" rx="12.5" ry="10.5" fill="url(#cp-cloud-base)" stroke="#b3c4dc" strokeWidth="1.2" />

            <path
              d="M44 113 C33 127, 44 147, 65 145 C77 151, 103 151, 115 145 C136 147, 147 127, 136 113 Z"
              fill="url(#cp-cloud-base)"
              stroke="#b8c9e0"
              strokeWidth="1.3"
            />

            <path
              d="M90 19
                 C105 19, 116 28, 119 41
                 C134 41, 145 51, 145 65
                 C156 71, 158 93, 143 106
                 C134 119, 115 122, 90 122
                 C65 122, 46 119, 37 106
                 C22 93, 24 71, 35 65
                 C35 51, 46 41, 61 41
                 C64 28, 75 19, 90 19 Z"
              fill="url(#cp-cloud-base)"
              stroke="#b6c8e0"
              strokeWidth="1.4"
            />

            <path
              d="M66 36 C74 28, 104 28, 114 38"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.85"
            />

            <path
              d="M84 36 C77 32, 78 22, 88 22 C96 22, 100 31, 93 36 C89 39, 85 37, 86 33"
              fill="none"
              stroke="#aec0d9"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M84 35 C78 31, 79 23, 88 23 C95 23, 98 30, 92 35"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Teacher pointer stick held toward page content on the left */}
            <g className={styles.pointerArm}>
              <path
                d="M44 112 L-24 62 L-27 65 L40 116 Z"
                fill="url(#cp-pointer-wood)"
                stroke="#593214"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <line x1="38" y1="110" x2="-20" y2="67" stroke="#e9b682" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
              <circle cx="-25.5" cy="63.5" r="4.2" fill="#ffd95a" stroke="#b57d18" strokeWidth="1" />
              <circle cx="-26.5" cy="62.5" r="1.4" fill="#ffffff" />
              <ellipse
                cx="39"
                cy="110"
                rx="10.5"
                ry="8.5"
                transform="rotate(-22 39 110)"
                fill="url(#cp-cloud-base)"
                stroke="#b8c9e0"
                strokeWidth="1.1"
              />
            </g>
            <ellipse
              cx="138"
              cy="112"
              rx="10.5"
              ry="8.5"
              transform="rotate(18 138 110)"
              fill="url(#cp-cloud-base)"
              stroke="#b8c9e0"
              strokeWidth="1.1"
            />

            <ellipse
              cx="54"
              cy="92"
              rx={mood === 'love' || mood === 'sparkle' ? '13.5' : '10'}
              ry={mood === 'love' || mood === 'sparkle' ? '8' : '6.2'}
              fill="url(#cp-blush)"
            />
            <ellipse
              cx="126"
              cy="92"
              rx={mood === 'love' || mood === 'sparkle' ? '13.5' : '10'}
              ry={mood === 'love' || mood === 'sparkle' ? '8' : '6.2'}
              fill="url(#cp-blush)"
            />

            {mood === 'love' ? (
              <g stroke="#321f28" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M55 74 L70 81 L55 88" />
                <path d="M125 74 L110 81 L125 88" />
              </g>
            ) : (
              <g>
                <ellipse
                  cx="66"
                  cy="80"
                  rx="11.2"
                  ry={mood === 'sparkle' || mood === 'surprised' ? '13.4' : '12.2'}
                  fill="#f7fbff"
                  stroke="#9db2cf"
                  strokeWidth="1"
                />
                <ellipse
                  cx="114"
                  cy="80"
                  rx="11.2"
                  ry={mood === 'sparkle' || mood === 'surprised' ? '13.4' : '12.2'}
                  fill="#f7fbff"
                  stroke="#9db2cf"
                  strokeWidth="1"
                />

                <motion.g style={{ x: eyeX, y: eyeY }}>
                  <ellipse
                    cx="66"
                    cy="80"
                    rx={mood === 'sparkle' ? '9.2' : mood === 'surprised' ? '7.4' : '8.5'}
                    ry={mood === 'sparkle' ? '11.2' : mood === 'surprised' ? '8.8' : '10'}
                    fill="url(#cp-eye-iris)"
                  />
                  <ellipse
                    cx="114"
                    cy="80"
                    rx={mood === 'sparkle' ? '9.2' : mood === 'surprised' ? '7.4' : '8.5'}
                    ry={mood === 'sparkle' ? '11.2' : mood === 'surprised' ? '8.8' : '10'}
                    fill="url(#cp-eye-iris)"
                  />

                  {mood === 'sparkle' ? (
                    <>
                      <path d="M66 71.5 L68.6 78 L75 80.5 L68.6 83 L66 89.5 L63.4 83 L57 80.5 L63.4 78 Z" fill="#ffdf59" stroke="#d49e1c" strokeWidth="0.6" />
                      <path d="M114 71.5 L116.6 78 L123 80.5 L116.6 83 L114 89.5 L111.4 83 L105 80.5 L111.4 78 Z" fill="#ffdf59" stroke="#d49e1c" strokeWidth="0.6" />
                    </>
                  ) : (
                    <>
                      <circle cx="63" cy="75.5" r="2.8" fill="#ffffff" />
                      <circle cx="111" cy="75.5" r="2.8" fill="#ffffff" />
                      <circle cx="69" cy="83.5" r="1.3" fill="#cde8ff" opacity="0.95" />
                      <circle cx="117" cy="83.5" r="1.3" fill="#cde8ff" opacity="0.95" />
                    </>
                  )}
                </motion.g>
              </g>
            )}

            {/* Dragging shows cute ooo expression; calm smile at rest */}
            {mood === 'surprised' || mood === 'sparkle' ? (
              <ellipse cx="90" cy="92.5" rx="4.5" ry="6.2" fill="#e5878d" stroke="#5c2d36" strokeWidth="1.3" />
            ) : mood === 'love' ? (
              <ellipse cx="90" cy="91.5" rx="2.8" ry="3.4" fill="#eb8d93" stroke="#5c2d36" strokeWidth="1.2" />
            ) : (
              <path d="M84 90 Q87 94 90 91 Q93 94 96 90" fill="none" stroke="#45232b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            )}

            <g className={styles.scarf}>
              <path
                d="M52 108 C38 118, 30 132, 34 142 C45 140, 56 134, 66 122 Z"
                fill="url(#cp-scarf)"
                stroke="#2f669b"
                strokeWidth="1.2"
              />
              <path
                d="M128 108 C144 114, 158 124, 156 135 C144 137, 134 131, 122 120 Z"
                fill="url(#cp-scarf)"
                stroke="#2f669b"
                strokeWidth="1.2"
              />
              <ellipse cx="45" cy="128" rx="4" ry="2.5" fill="#e9f5ff" opacity="0.8" />
              <ellipse cx="143" cy="126" rx="4.5" ry="2.6" fill="#e9f5ff" opacity="0.8" />

              <path
                d="M46 105 C68 116, 112 116, 134 105 C138 114, 135 123, 126 124 C104 128, 76 128, 54 124 C45 123, 42 114, 46 105 Z"
                fill="url(#cp-scarf)"
                stroke="#2c6296"
                strokeWidth="1.3"
              />
              <ellipse cx="75" cy="116" rx="5.5" ry="2.8" fill="#e9f5ff" opacity="0.72" />
              <ellipse cx="107" cy="117" rx="5" ry="2.6" fill="#e9f5ff" opacity="0.72" />
            </g>

            <g>
              <path
                d="M94 118 C108 123, 121 129, 130 134"
                fill="none"
                stroke="#6b4b35"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <rect x="115" y="128" width="24" height="20" rx="5" transform="rotate(-10 127 138)" fill="url(#cp-bag)" stroke="#3f281a" strokeWidth="1.2" />
              <path d="M115 130 Q127 140 138 128" fill="none" stroke="#9b7457" strokeWidth="1.3" />
              <circle cx="127" cy="136" r="1.8" fill="#f7cf52" />

              <path
                d="M107 125 L109 130 L114 130 L110 133 L111.5 138 L107 135 L102.5 138 L104 133 L100 130 L105 130 Z"
                fill="#ffd859"
                stroke="#c79521"
                strokeWidth="0.9"
              />
            </g>
          </g>
        </svg>

        <span className={styles.hint}>Drag me</span>
      </motion.div>
    </div>
  );
}
