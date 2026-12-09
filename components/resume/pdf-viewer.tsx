'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import styles from './pdf-viewer.module.scss';

type PdfViewerProps = {
  src: string;
  title?: string;
};

export function PdfViewer({ src, title = 'Resume PDF preview' }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const renderPdf = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    setLoading(true);
    setError(null);

    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

      const loadingTask = pdfjs.getDocument({ url: src });
      const pdf = await loadingTask.promise;
      setNumPages(pdf.numPages);

      const availableWidth = Math.max(260, container.clientWidth - 24);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      container.innerHTML = '';

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(1.6, availableWidth / baseViewport.width);
        const viewport = page.getViewport({ scale: fitScale * scale });

        const canvas = document.createElement('canvas');
        canvas.className = styles.pageCanvas;
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        canvas.setAttribute('aria-label', `${title} — page ${pageNumber} of ${pdf.numPages}`);

        const context = canvas.getContext('2d');
        if (context) {
          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          await page.render({ canvasContext: context, viewport, canvas }).promise;
        }
        container.appendChild(canvas);
      }
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load PDF preview.');
      setLoading(false);
    }
  }, [src, scale, title]);

  useEffect(() => {
    void renderPdf();
  }, [renderPdf, reloadKey]);

  return (
    <div className={styles.viewer} aria-label={title}>
      <div className={styles.toolbar}>
        <span className={styles.meta} role="status">
          {loading ? 'Loading resume PDF…' : error ? 'Preview unavailable' : `${numPages} ${numPages === 1 ? 'page' : 'pages'}`}
        </span>
        <div className={styles.controls}>
          <button
            type="button"
            className="pill outline"
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.15).toFixed(2))))}
            aria-label="Zoom out"
          >
            <ZoomOut size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pill outline"
            onClick={() => setScale(1)}
            title="Reset zoom to 100%"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            className="pill outline"
            onClick={() => setScale((s) => Math.min(2, Number((s + 0.15).toFixed(2))))}
            aria-label="Zoom in"
          >
            <ZoomIn size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {error ? (
        <div className={styles.status} role="alert">
          <p>{error}</p>
          <button type="button" className="pill primary" onClick={() => setReloadKey((k) => k + 1)}>
            <RotateCw size={16} aria-hidden="true" /> Retry preview
          </button>
        </div>
      ) : (
        <div ref={containerRef} className={styles.pages} />
      )}
    </div>
  );
}
