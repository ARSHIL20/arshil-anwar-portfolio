import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="shell missing-page" id="main-content" tabIndex={-1}>
        <p className="kicker">404</p>
        <h1 className="heading">Page <em>unavailable.</em></h1>
        <p className="lede">Return to the portfolio to explore projects and credentials.</p>
        <Link href="/" className="pill primary"><ArrowLeft size={17} aria-hidden="true" /> Back to home</Link>
      </main>
    </>
  );
}
