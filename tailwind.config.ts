import type {Config} from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],corePlugins:{preflight:false},theme:{extend:{colors:{background:'var(--paper)',foreground:'var(--ink)',border:'var(--line)',primary:'var(--accent)'}}},plugins:[]} satisfies Config;
