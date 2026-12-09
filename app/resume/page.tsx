import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDownToLine, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { PdfViewer } from '@/components/resume/pdf-viewer';
import { profile, siteUrl } from '@/data/profile';

const resumeUrl = siteUrl();
const resumeCanonical = resumeUrl ? new URL('/resume', resumeUrl).toString() : undefined;
export const metadata: Metadata = {
  title: 'Resume',
  description: 'Curriculum vitae and PDF resume for Arshil Anwar — Full-Stack Developer and third-year BCA student.',
  ...(resumeCanonical ? { alternates: { canonical: resumeCanonical } } : {}),
  openGraph: {
    title: 'Resume | Arshil Anwar',
    description: 'Curriculum vitae and PDF resume for Arshil Anwar.',
    ...(resumeCanonical ? { url: resumeCanonical } : {}),
  },
  twitter: {
    card: 'summary',
    title: 'Resume | Arshil Anwar',
    description: 'Curriculum vitae and PDF resume for Arshil Anwar.',
  },
};

export default function ResumePage() {
  if (!profile.resume) notFound();
  return (
    <>
      <SiteHeader />
      <main className="resume-page" id="main-content" tabIndex={-1}>
        <div className="shell resume-shell">
          <Link href="/" className="pill outline resume-back resume-highlight"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</Link>
          <h1 className="heading">Resume</h1>
          <div className="resume-actions">
            <a className="pill outline resume-open resume-highlight" href={profile.resume} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="pill primary" href={profile.resume} download>Download PDF <ArrowDownToLine size={16} aria-hidden="true" /></a>
          </div>
          <PdfViewer src={profile.resume} title="Arshil Anwar resume PDF preview" />
        </div>
      </main>
    </>
  );
}
