'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion';
import type { MotionStyle } from 'motion/react';
import { education } from '@/data/education';
import { profile } from '@/data/profile';
import styles from './about.module.scss';

const EASE = [0.16, 1, 0.3, 1] as const;

const STUDIO_NOTES = [
  'I start by understanding the problem and who it affects.',
  'Then I map the interface and backend together so each choice serves the same goal.',
] as const;

function KineticWord({
  word,
  inView,
  baseDelay,
  from = 'below',
  reverse = false,
}: {
  word: string;
  inView: boolean;
  baseDelay: number;
  from?: 'below' | 'above';
  reverse?: boolean;
}) {
  const reduced = useSafeReducedMotion();
  const letters = [...word];
  const revealed = inView || reduced;

  return (
    <span className={styles.word} aria-hidden="true">
      {letters.map((char, i) => {
        const order = reverse ? letters.length - 1 - i : i;
        return (
          <span key={`${char}-${i}`} className={styles.letterMask}>
            <span
              className={styles.letter}
              data-from={from}
              data-revealed={revealed || undefined}
              style={{ '--letter-delay': reduced ? '0s' : `${baseDelay + order * 0.05}s` } as CSSProperties}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}

function StudioNoteCard({ active }: { active: boolean }) {
  const reduced = useSafeReducedMotion();
  const [noteIdx, setNoteIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'stamped'>('typing');
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const sync = () => setTabVisible(!document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  const message = STUDIO_NOTES[noteIdx];
  const visibleText = reduced ? message : message.slice(0, typed);

  useEffect(() => {
    if (!active || !tabVisible || reduced) return;
    let delay = 55;
    let next: () => void;

    if (phase === 'typing' && typed < message.length) {
      const prev = message[typed - 1] ?? '';
      delay = 44 + (/[,.]/.test(prev) ? 260 : 0);
      next = () => setTyped((c) => c + 1);
    } else if (phase === 'typing') {
      delay = 900;
      next = () => setPhase('stamped');
    } else {
      delay = 2800;
      next = () => {
        setNoteIdx((i) => (i + 1) % STUDIO_NOTES.length);
        setTyped(0);
        setPhase('typing');
      };
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [active, tabVisible, reduced, phase, typed, message]);

  return (
    <div className={styles.noteCard}>
      <div className={styles.noteTop}>
        <span className={styles.noteEyebrow}>How I work</span>
        <span className={`${styles.noteStamp} ${phase === 'stamped' || reduced ? styles.noteStampPressed : ''}`}>
          Built with care
        </span>
      </div>
      <p className={styles.noteGreeting}>Hello, I’m Arshil.</p>
      <AnimatePresence mode="wait">
        <motion.p
          key={noteIdx}
          className={styles.noteBody}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {visibleText}
          {!reduced && phase === 'typing' && <span className={styles.caret} aria-hidden="true" />}
        </motion.p>
      </AnimatePresence>
      <div className={styles.noteFooter}>
        <span className={styles.noteCounter}>Note 0{noteIdx + 1} / 0{STUDIO_NOTES.length}</span>
        <span className={styles.waxSeal} aria-hidden="true">AA</span>
      </div>
    </div>
  );
}

function InteractiveDossier() {
  const reduced = useSafeReducedMotion();
  const [open, setOpen] = useState(false);
  const frameRect = useRef<DOMRect | null>(null);
  const moveRaf = useRef(0);
  const movePos = useRef({ x: 0, y: 0 });
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const openness = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 160, damping: 20 });
  const sy = useSpring(py, { stiffness: 160, damping: 20 });
  const sOpen = useSpring(openness, { stiffness: 95, damping: 18 });

  useEffect(() => () => {
    if (moveRaf.current) window.cancelAnimationFrame(moveRaf.current);
  }, []);

  const rotateY = useTransform([sx, sOpen], ([x, o]: number[]) => (-20 + x * 12) * (1 - o) + x * 3 * o);
  const rotateX = useTransform([sy, sOpen], ([y, o]: number[]) => (6 - y * 7) * (1 - o) - y * 2 * o);
  const coverRotate = useTransform(sOpen, (o) => -o * 170);
  const shiftX = useTransform(sOpen, (o) => `${o * 46}%`);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (reduced) sOpen.jump(next ? 1 : 0);
    openness.set(next ? 1 : 0);
  };

  return (
    <div className={styles.dossierWrap}>
      <div
        className={styles.dossierFrame}
        onPointerEnter={(e) => {
          frameRect.current = e.currentTarget.getBoundingClientRect();
        }}
        onPointerMove={(e) => {
          if (reduced || e.pointerType === 'touch') return;
          movePos.current.x = e.clientX;
          movePos.current.y = e.clientY;
          const target = e.currentTarget;
          if (!frameRect.current) frameRect.current = target.getBoundingClientRect();
          if (moveRaf.current) return;
          moveRaf.current = window.requestAnimationFrame(() => {
            moveRaf.current = 0;
            const r = frameRect.current ?? target.getBoundingClientRect();
            if (!r.width || !r.height) return;
            px.set(((movePos.current.x - r.left) / r.width) * 2 - 1);
            py.set(((movePos.current.y - r.top) / r.height) * 2 - 1);
          });
        }}
        onPointerLeave={() => {
          frameRect.current = null;
          if (moveRaf.current) {
            window.cancelAnimationFrame(moveRaf.current);
            moveRaf.current = 0;
          }
          px.set(0);
          py.set(0);
        }}
      >
        <span className={styles.dossierStage} aria-hidden="true">
          <motion.span className={styles.dossier3d} style={{ rotateY, rotateX, x: shiftX }}>
            <span className={styles.dossierSpine}><span>BIS-Saathi</span></span>
            <span className={styles.dossierPage}>
              <span className={styles.dossierPageEyebrow}>SIH26107 · Mind Flyers</span>
              <span className={styles.dossierPageText}>
                Bilingual prototype helping consumers and small businesses discover Indian Standards.
              </span>
            </span>
            <motion.span className={styles.dossierCover} style={{ rotateY: coverRotate }}>
              <span className={styles.dossierCoverFront}>
                <span className={styles.dossierSun} aria-hidden="true" />
                <span className={styles.dossierTitle}>BIS<br />Saathi</span>
                <span className={styles.dossierByline}>Arshil Anwar</span>
              </span>
              <span className={styles.dossierCoverInside}>
                <span className={styles.dossierPageEyebrow}>Project dossier</span>
                <span className={styles.dossierInsideTitle}>Applied AI</span>
              </span>
            </motion.span>
          </motion.span>
        </span>
        <button
          type="button"
          className={styles.dossierHit}
          aria-expanded={open}
          aria-label={open ? 'Close featured BIS-Saathi dossier' : 'Open featured BIS-Saathi dossier'}
          onClick={toggle}
        />
      </div>
      <div className={styles.dossierMeta}>
        <div>
          <span className={styles.dossierLabel}>Featured dossier</span>
          <span className={styles.dossierTopics}>Applied AI / Standards</span>
        </div>
      </div>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageRect = useRef<DOMRect | null>(null);
  const stageRaf = useRef(0);
  const stagePos = useRef({ x: 0, y: 0 });
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const activeInView = useInView(sectionRef, { amount: 0.05 });
  const reduced = useSafeReducedMotion();

  useEffect(() => () => {
    if (stageRaf.current) window.cancelAnimationFrame(stageRaf.current);
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, { stiffness: 55, damping: 18 });
  const depthY = useSpring(pointerY, { stiffness: 55, damping: 18 });
  const firstX = useTransform(depthX, (v) => (reduced ? 0 : v * -8));
  const firstY = useTransform(depthY, (v) => (reduced ? 0 : v * -4));
  const lastX = useTransform(depthX, (v) => (reduced ? 0 : v * -12));
  const lastY = useTransform(depthY, (v) => (reduced ? 0 : v * -4));
  const portraitX = useTransform(depthX, (v) => (reduced ? 0 : v * 14));

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotR = useMotionValue(0);
  const sSpotX = useSpring(spotX, { stiffness: 360, damping: 34 });
  const sSpotY = useSpring(spotY, { stiffness: 360, damping: 34 });
  const spotStyle = {
    '--ab-spot-x': useMotionTemplate`${sSpotX}px`,
    '--ab-spot-y': useMotionTemplate`${sSpotY}px`,
    '--ab-spot-r': useMotionTemplate`${spotR}px`,
  } as MotionStyle;

  const handleEnter = () => {
    if (stageRef.current) stageRect.current = stageRef.current.getBoundingClientRect();
  };

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch' || !stageRef.current) return;
    stagePos.current.x = event.clientX;
    stagePos.current.y = event.clientY;
    if (!stageRect.current) stageRect.current = stageRef.current.getBoundingClientRect();
    if (stageRaf.current) return;

    stageRaf.current = window.requestAnimationFrame(() => {
      stageRaf.current = 0;
      if (!stageRef.current) return;
      const rect = stageRect.current ?? stageRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const { x: clientX, y: clientY } = stagePos.current;
      const rx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ry = ((clientY - rect.top) / rect.height) * 2 - 1;
      pointerX.set(rx);
      pointerY.set(ry);
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (spotR.get() < 2) {
        sSpotX.jump(x);
        sSpotY.jump(y);
        animate(spotR, 145, { duration: 0.45, ease: EASE });
      }
      spotX.set(x);
      spotY.set(y);
    });
  };

  const handleLeave = () => {
    stageRect.current = null;
    if (stageRaf.current) {
      window.cancelAnimationFrame(stageRaf.current);
      stageRaf.current = 0;
    }
    pointerX.set(0);
    pointerY.set(0);
    animate(spotR, 0, { duration: 0.38, ease: EASE });
  };

  const handlePortraitClick = () => {
    if (reduced || !stageRef.current || !window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = rect.width * 0.5;
    const y = rect.height * 0.5;
    if (spotR.get() > 10) {
      animate(spotR, 0, { duration: 0.38, ease: EASE });
    } else {
      sSpotX.jump(x);
      sSpotY.jump(y);
      animate(spotR, 145, { duration: 0.45, ease: EASE });
    }
  };

  return (
    <section ref={sectionRef} id="about" aria-labelledby="about-heading" className={`section ${styles.about}`}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.filters}>
        <filter id="ab-sky-duotone" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.035 0.09 0.46 0.94" />
            <feFuncG type="table" tableValues="0.145 0.38 0.71 0.97" />
            <feFuncB type="table" tableValues="0.260 0.62 0.91 1.00" />
          </feComponentTransfer>
        </filter>
        <filter id="ab-sky-outline">
          <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
          <feComposite in="SourceGraphic" in2="inside" operator="out" />
        </filter>
      </svg>

      <div className="shell">
        <motion.div
          ref={stageRef}
          className={styles.eliasStage}
          style={spotStyle}
          onPointerEnter={handleEnter}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <div className={styles.backdropStage} aria-hidden="true">
            <div className={`${styles.nameLayer} ${styles.layerBase}`}>
              <motion.span className={styles.nameFirst} style={{ x: firstX, y: firstY }}>
                <KineticWord word="ARSHIL" inView={inView} baseDelay={0.05} from="below" />
              </motion.span>
              <motion.span className={styles.nameLast} style={{ x: lastX, y: lastY }}>
                <KineticWord word="ANWAR" inView={inView} baseDelay={0.18} from="above" reverse />
              </motion.span>
            </div>
            <div className={`${styles.nameLayer} ${styles.layerInk}`}>
              <motion.span className={`${styles.nameFirst} ${styles.inkOutline}`} style={{ x: firstX, y: firstY }}>
                ARSHIL
              </motion.span>
              <motion.span className={`${styles.nameLast} ${styles.inkOutlineDark}`} style={{ x: lastX, y: lastY }}>
                ANWAR
              </motion.span>
            </div>
          </div>

          <div className={styles.grid} data-entrance>
            <div className={styles.introCol} data-entrance-item>
              <p className="kicker">About me</p>
              <h2 id="about-heading" className="heading">
                Building with curiosity.<br /><em>Designing with purpose.</em>
              </h2>
              <p className={styles.first}>I’m Arshil, a full-stack developer and third-year BCA student in Prayagraj.</p>
              <p className="lede">
                I enjoy turning real-world problems into live, working web, mobile, and AI-based products across 7+ hackathons—including two Smart India Hackathons.
              </p>
              <p className="lede">
                Quick to learn and adapt across frontend interfaces, FastAPI/Node backends, databases, and applied AI guardrails, I care about building products that work cleanly under real-world deadlines.
              </p>
              <div className={styles.links}>
                <a href="#education" className={styles.bluePill}>
                  <span>{education.qualification}</span>
                  <span className={styles.bluePillMark} aria-hidden="true"><ArrowUpRight size={15} /></span>
                </a>
                <a href="#projects" className={styles.blueLink}>
                  <span>Explore projects</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {profile.resume && (
                  <a className={styles.blueLink} href="/resume">
                    <span>View resume</span>
                    <ArrowDownToLine size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {profile.portrait && (
              <div className={styles.portraitCol} data-entrance-item>
                <div className={styles.portraitFrame} onClick={handlePortraitClick}>
                  <motion.div className={`${styles.portraitWrap} ${styles.layerBase}`} style={{ x: portraitX }}>
                    <Image
                      {...profile.portrait}
                      alt={profile.portrait.alt}
                      sizes="(max-width: 720px) 240px, 320px"
                      className={styles.portraitImg}
                    />
                  </motion.div>
                  <motion.div
                    aria-hidden="true"
                    className={`${styles.portraitWrap} ${styles.layerInk}`}
                    style={{ x: portraitX }}
                  >
                    <Image
                      {...profile.portrait}
                      alt=""
                      sizes="(max-width: 720px) 240px, 320px"
                      className={`${styles.portraitImg} ${styles.portraitDuotone}`}
                    />
                  </motion.div>
                  <span className={styles.spotlightHint}>Hover for sky proof</span>
                </div>
              </div>
            )}

            <div className={styles.cardsCol} data-entrance-item>
              <InteractiveDossier />
              <StudioNoteCard active={activeInView} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
