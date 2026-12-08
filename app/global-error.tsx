'use client';

import Link from 'next/link';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#eff7fe', color: '#09263e', display: 'grid', minHeight: '100svh', placeItems: 'center', padding: '2rem' }}>
        <main style={{ maxWidth: '34rem', display: 'grid', gap: '1rem' }}>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>Something interrupted the page.</h1>
          <p style={{ margin: 0, lineHeight: 1.6, color: '#325a7a' }}>
            Please try reloading the view or return to the portfolio homepage.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={reset}
              style={{ minHeight: '44px', padding: '0.65rem 1.25rem', borderRadius: '999px', border: '1px solid #0c5a94', background: '#0c5a94', color: '#f5fbff', fontWeight: 700, cursor: 'pointer' }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{ minHeight: '44px', padding: '0.65rem 1.25rem', borderRadius: '999px', border: '1px solid #0c5a94', color: '#09263e', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
              Back to portfolio
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
