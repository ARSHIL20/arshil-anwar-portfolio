import { FlatCompat } from '@eslint/eslintrc';
import { fileURLToPath } from 'node:url';

const compat = new FlatCompat({ baseDirectory: fileURLToPath(new URL('.', import.meta.url)) });

const config = [
  { ignores: ['.next*/**', 'playwright-report/**', 'test-results/**', 'next-env.d.ts', 'public/pdf.worker.min.mjs',
    'components/ui/glass-folder-cards.tsx', 'components/ui/elias-author-hero.tsx', 'components/ui/fluid-type.tsx'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
];

export default config;
