'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, ChevronLeft, ChevronRight, FileBadge, ZoomIn } from 'lucide-react';
import type { Certificate, CertificateGroup } from '@/data/certificates';
import { hackathons } from '@/data/hackathons';
import { CurvedCarousel3D, type CurvedSlide } from '@/components/ui/curved-carousel-3d';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import styles from './certificate-archive.module.scss';

const GlassFolder = dynamic(() => import('@/components/ui/glass-folder-cards'), { ssr: false });

function Folder({ group, image, onSelect }: { group: CertificateGroup; image: string; onSelect: (certificate: Certificate) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(225);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.min(245, Math.max(166, entry.contentRect.width - 32))));
    observer.observe(element);
    if (element.getBoundingClientRect().top < window.innerHeight + 950) {
      setReady(true);
      return () => observer.disconnect();
    }
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setReady(true);
      visibility.disconnect();
    }, { rootMargin: '950px' });
    visibility.observe(element);
    return () => { observer.disconnect(); visibility.disconnect(); };
  }, []);

  return (
    <div className={styles.group}>
      <div ref={container} className={styles.folder}>
        {ready && <GlassFolder
          label={group.label} tone="light" width={width} labelPlacement="bottom-left"
          meta={`${group.certificates.length} ${group.certificates.length === 1 ? 'document' : 'documents'}`}
          image={image}
          action="none" appear={false}
          files={group.certificates.map((entry) => ({ name: entry.title, meta: entry.issuer, image: entry.tile }))}
          onFileSelect={(_, index) => { const selected = group.certificates[index]; if (selected) onSelect(selected); }}
        />}
      </div>
      <details open className={styles.list}>
        <summary>{group.certificates.length > 4 ? 'View all certificates' : group.label}</summary>
        <ul>{group.certificates.map((entry) => (
          <li key={`${group.label}-${entry.title}`}>
            <button className="text-link" type="button" onClick={() => onSelect(entry)}>
              <FileBadge size={16} aria-hidden="true" />{entry.title}
            </button>
          </li>
        ))}</ul>
      </details>
    </div>
  );
}

export function CertificateArchive({ professional, hackathon }: { professional: CertificateGroup[]; hackathon: CertificateGroup[] }) {
  const [current, setCurrent] = useState<Certificate | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [folderIndex, setFolderIndex] = useState(0);
  const groupsRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const choose = (entry: Certificate) => {
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setZoomed(false);
    setCurrent(entry);
  };

  const flipFolder = (direction: -1 | 1) => {
    if (!professional.length) return;
    const nextIndex = (folderIndex + direction + professional.length) % professional.length;
    setFolderIndex(nextIndex);
    const container = groupsRef.current;
    const target = container?.children[nextIndex] as HTMLElement | undefined;
    if (container && target) {
      container.scrollTo({
        left: target.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const hackathonCertificates = useMemo<Certificate[]>(() => {
    if (hackathon.length) return hackathon.flatMap((group) => group.certificates);
    return hackathons.map((event) => ({
      title: `${event.name} Certificate`,
      issuer: `${event.team} · ${event.year}`,
      tile: event.slug ? '/images/ocean/surface.webp' : '/images/sky/day.webp',
      pendingNote: `${event.brief} — Hackathon certificate PDF ready to display once uploaded.`,
    }));
  }, [hackathon]);

  const hackathonSlides = useMemo<CurvedSlide[]>(
    () =>
      hackathonCertificates.map((entry, idx) => ({
        id: `${entry.title}-${idx}`,
        kicker: entry.issuer,
        title: entry.title,
        caption: entry.pendingNote ?? `${entry.issuer} · Hackathon certificate`,
        image: entry.thumbnail ?? entry.tile,
        badge: entry.file ? 'PDF Verified' : 'Pending PDF',
        kind: 'hackathon',
      })),
    [hackathonCertificates],
  );

  return (
    <>
      <div className={styles.grids}>
        <div>
          <div className={styles.sectionHeader}>
            <h3>Professional certificates</h3>
            {professional.length > 1 && (
              <div className={styles.flipControls} aria-label="Flip certificate folders">
                <button type="button" className={styles.flipBtn} onClick={() => flipFolder(-1)} aria-label="Previous folder">
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className={styles.flipCounter}>{folderIndex + 1} / {professional.length}</span>
                <button type="button" className={styles.flipBtn} onClick={() => flipFolder(1)} aria-label="Next folder">
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
          {professional.length
            ? <div ref={groupsRef} className={styles.groups}>{professional.map((group, index) => (
              <Folder
                key={group.label}
                group={group}
                image={index % 2 === 0 ? '/images/sky/day.webp' : '/images/sky/descent.webp'}
                onSelect={choose}
              />
            ))}</div>
            : <p className="lede">Credential documents are unavailable for preview.</p>}
        </div>
        <div>
          <h3>Hackathon certificates</h3>
          <CurvedCarousel3D
            slides={hackathonSlides}
            ariaLabel="Hackathon certificates 3D flip carousel"
            onSelectSlide={(_, index) => {
              const cert = hackathonCertificates[index];
              if (cert) choose(cert);
            }}
          />
        </div>
      </div>
      <Dialog open={current !== null} onOpenChange={(open) => { if (!open) setCurrent(null); }}>
        {current && <DialogContent className={styles.dialog} data-lenis-prevent onCloseAutoFocus={(event) => {
          event.preventDefault();
          lastFocus.current?.focus();
        }}>
          <DialogTitle>{current.title}</DialogTitle>
          <DialogDescription className="lede">
            {current.issuer}{current.date && ` · ${current.date}`}{current.credential && ` · Credential ${current.credential}`}
          </DialogDescription>
          {current.file || current.thumbnail ? (
            <>
              <div className={styles.links}>
                {current.file && <a className="pill outline" href={current.file} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight size={16} aria-hidden="true" /></a>}
                {current.file && current.download && <a className="pill outline" href={current.file} download>Download <ArrowDownToLine size={16} aria-hidden="true" /></a>}
                {current.verification && <a className="pill outline" href={current.verification} target="_blank" rel="noopener noreferrer">Verify <ArrowUpRight size={16} aria-hidden="true" /></a>}
                {current.thumbnail && (
                  <button className="pill outline" type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)}>
                    <ZoomIn size={16} aria-hidden="true" /> {zoomed ? 'Fit preview' : 'Zoom preview'}
                  </button>
                )}
              </div>
              <div className={styles.preview} data-zoom={zoomed || undefined}>
                {current.thumbnail ? (
                  <Image src={current.thumbnail} alt={`${current.title} certificate issued to Arshil Anwar`} width={1400} height={990} sizes="(max-width: 700px) 95vw, 900px" />
                ) : (
                  <iframe src={current.file} title={`${current.title} PDF`} className={styles.pdfFrame} />
                )}
              </div>
            </>
          ) : (
            <p className="lede" role="status">
              {current.pendingNote ?? 'PDF upload pending — ready to preview and download as soon as the certificate PDF is attached.'}
            </p>
          )}
        </DialogContent>}
      </Dialog>
    </>
  );
}
