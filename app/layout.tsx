import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Providers } from '@/components/providers/providers';
import { siteTitle, siteUrl } from '@/data/profile';
import 'lenis/dist/lenis.css';
import './globals.scss';

const bodyFont = localFont({ src: '../styles/fonts/manrope.woff2', variable: '--font-body', weight: '200 800', display: 'swap' });
const displayFont = localFont({
  src: [
    { path: '../styles/fonts/instrument.woff2', style: 'normal', weight: '400' },
    { path: '../styles/fonts/instrument-italic.woff2', style: 'italic', weight: '400' },
  ],
  variable: '--font-display', display: 'swap',
});
const hostFont = localFont({ src: '../styles/fonts/host-grotesk.woff2', variable: '--font-hero', weight: '300 800', display: 'swap', adjustFontFallback: false });
const codeFont = localFont({ src: '../styles/fonts/ibm-plex.woff2', variable: '--font-code', weight: '400', display: 'swap', preload: false });
const description =
  'Full-stack developer & BCA student Arshil Anwar — AI systems (LLM-Shield, BIS-Saathi), full-stack platforms (Amicure Pharma, EverGreen), and Android apps (CampusConnect, AccessPath).';
const url = siteUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0c5a94',
};

export const metadata: Metadata = {
  metadataBase: url ?? new URL('http://localhost:3000'),
  title: { default: siteTitle, template: '%s | Arshil Anwar' },
  description,
  keywords: ['Arshil Anwar', 'Full-Stack Developer', 'Next.js', 'FastAPI', 'Jetpack Compose', 'Applied AI', 'BIS-Saathi', 'LLM-Shield'],
  authors: [{ name: 'Arshil Anwar' }],
  creator: 'Arshil Anwar',
  icons: { icon: '/icon.png', apple: '/icon.png' },
  openGraph: { title: siteTitle, description, type: 'website', ...(url ? { url } : {}) },
  twitter: { card: 'summary_large_image', title: siteTitle, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} ${hostFont.variable} ${codeFont.variable}`} suppressHydrationWarning>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
