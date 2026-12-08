'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import type { ProjectImage } from '@/data/projects';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import styles from './projects.module.scss';

export function ProjectGallery({ images, name }: { images: ProjectImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  if (!current) return null;
  const step = (direction: number) => setIndex((position) => (position + direction + images.length) % images.length);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" type="button"><Maximize2 size={16} aria-hidden="true" /> {images.length > 1 ? 'View project gallery' : 'View project image'}</Button>
      </DialogTrigger>
      <DialogContent className={styles.galleryDialog} data-lenis-prevent>
        <DialogTitle>{name} gallery</DialogTitle>
        <DialogDescription className="lede">Project images and prototype material.</DialogDescription>
        <figure>
          <div className={styles.galleryImage}><Image src={current.src} alt={current.alt} fill sizes="(max-width: 760px) 94vw, 880px" /></div>
          <figcaption className="meta" aria-live="polite">{current.caption}{images.length > 1 && ` · ${index + 1} of ${images.length}`}</figcaption>
        </figure>
        {images.length > 1 && <div className={styles.galleryControls}>
          <Button variant="icon" type="button" onClick={() => step(-1)} aria-label="Previous image"><ArrowLeft size={16} aria-hidden="true" /></Button>
          <Button variant="icon" type="button" onClick={() => step(1)} aria-label="Next image"><ArrowRight size={16} aria-hidden="true" /></Button>
        </div>}
      </DialogContent>
    </Dialog>
  );
}
