'use client';

import Link from 'next/link';

export default function PortfolioError({ reset }: { reset: () => void }) {
  return (
    <main className="shell missing-page" id="main-content" tabIndex={-1}>
      <h1 className="heading">Something interrupted the page.</h1>
      <div className="resume-actions">
        <button className="pill primary" type="button" onClick={reset}>Try again</button>
        <Link className="pill outline" href="/">Back to portfolio</Link>
      </div>
    </main>
  );
}
