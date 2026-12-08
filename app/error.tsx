'use client';

export default function PortfolioError({ reset }: { reset: () => void }) {
  return (
    <main className="shell missing-page" id="main-content" tabIndex={-1}>
      <h1 className="heading">Something interrupted the page.</h1>
      <button className="pill primary" type="button" onClick={reset}>Try again</button>
    </main>
  );
}
