'use client';

import Elias from '@/components/ui/elias-author-hero';
import { profile } from '@/data/profile';
import styles from './elias-portfolio.module.scss';

export default function EliasPortfolio() {
  return (
    <div className={styles.wrap}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.hiddenSvg}>
        <filter id="elias-sky-duotone" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.025 0.085 0.463 0.935" />
            <feFuncG type="table" tableValues="0.145 0.345 0.710 0.970" />
            <feFuncB type="table" tableValues="0.250 0.620 0.910 0.996" />
          </feComponentTransfer>
        </filter>
      </svg>
      <Elias
        className={styles.presentation}
        name={{ first: 'Arshil', last: 'Anwar' }}
        intro={{
          roles: [...profile.roles],
          headline: ['Build clearly.', 'Design for people.'],
          description:
            'Third-year BCA student & full-stack developer turning real-world problems into live web, Android, and applied AI products across 7+ hackathons.',
        }}
        portrait={profile.portrait}
        books={[
          {
            label: 'Featured project',
            title: 'BIS-Saathi',
            coverLines: ['BIS', 'Saathi'],
            topics: ['Applied AI', 'SIH26107'],
            art: 'path',
            colors: { cover: '#d7eafd', type: '#08253e', spine: '#4a88bd' },
            chapter: 'Applied AI',
            chapterTitle: 'BIS-Saathi',
            text: 'Bilingual BIS standards RAG assistant with IS citations and blockchain QR integrity.',
            href: '/projects/bis-saathi',
          },
          {
            label: 'AI Security',
            title: 'LLM-Shield',
            coverLines: ['LLM', 'Shield'],
            topics: ['Next.js', 'FastAPI'],
            art: 'days',
            colors: { cover: '#dceeff', type: '#072238', spine: '#1c72b8' },
            chapter: 'Agent Defense',
            chapterTitle: 'LLM-Shield',
            text: 'Defends AI agents from prompt injection with dual-path execution guardrails.',
            href: '/projects/llmshield',
          },
          {
            label: 'Healthcare Web',
            title: 'Amicure Pharma',
            coverLines: ['Amicure', 'Pharma'],
            topics: ['TypeScript', 'Razorpay'],
            art: 'lamp',
            colors: { cover: '#e1f2fe', type: '#08253e', spine: '#2a85cf' },
            chapter: 'Full-Stack Web',
            chapterTitle: 'Amicure',
            text: 'Online pharmacy with prescription review, fast delivery, and Razorpay checkout.',
            href: '/projects/amicure-pharma',
          },
          {
            label: 'Android App',
            title: 'CampusConnect',
            coverLines: ['Campus', 'Connect'],
            topics: ['Compose', 'Firebase'],
            art: 'sunrise',
            colors: { cover: '#d3e9fb', type: '#08253e', spine: '#3b82be' },
            chapter: 'Android App',
            chapterTitle: 'Campus',
            text: 'Privacy-first campus hub for study matching, events, quizzes, and lost & found.',
            href: '/projects/campusconnect',
          },
        ]}
        bookCard={{ href: '/projects/bis-saathi', open: 'Open project', close: 'Close project', folio: 'Flip or click' }}
        letter={{
          eyebrow: 'How I work',
          greeting: 'Hello, I’m Arshil.',
          stamp: 'Built with care',
          postmark: 'Prayagraj',
          seal: 'AA',
          sealing: 'Arshil Anwar',
          messages: [
            'I start by understanding the real-world problem and who it affects.',
            'Then I align frontend interfaces, APIs, and AI safeguards so every piece works cleanly together.',
          ],
          counter: 'Note',
        }}
        splash={{ drawAt: 0, drawDuration: 0, floodAt: 0, floodDuration: 0, openAt: 0, openDuration: 0, fontTimeout: 0 }}
        motion={{
          delays: { portrait: 0, intro: 0, book: .02, pad: .03 },
          spotlight: { readyAfter: .02 },
          bookTilt: 16,
          bookOpen: 168,
          cursor: { dot: 0, ring: 0, disc: 0, readLabel: '' },
        }}
      />
    </div>
  );
}
