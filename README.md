# Arshil Anwar Portfolio

A Next.js portfolio for Arshil Anwar, a full-stack developer, AI enthusiast and product builder. A photographic sky-to-ocean sequence leads to project case studies, technical skills, project experience, education, hackathons, certificates and contact.

## Run locally

Use Node.js 20.9 or later. Node.js 24 was used for verification.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and use `npm run lint` and `npm run typecheck` when editing.

```sh
npm run build
npm run start
```

## Architecture

| Path | Contents |
| --- | --- |
| `app/` | App Router pages, case-study routes, contact endpoint, metadata and error pages |
| `components/layout/`, `components/sections/` | Navigation, editorial sections and contact form |
| `components/scenes/` | Cinematic sequence, water renderer and visual component wrappers |
| `components/projects/`, `components/certificates/` | Project archive, media galleries and credential archive |
| `components/ui/` | shadcn-style primitives over Radix and three supplied visual components |
| `data/` | Editable typed portfolio content and asset references |
| `styles/`, `shaders/`, `public/` | SCSS, local fonts, shaders and optimized media |
| `lib/`, `tests/` | Contact validation and email integration with browser and provider tests |

The browser motion stack uses GSAP and ScrollTrigger for scene choreography, Lenis for desktop smooth scroll, Motion for local interactions, and R3F with Three.js and GLSL for water. The water scene loads dynamically and pauses outside its active range. Mobile uses native page scrolling. Reduced-motion visitors receive the same content and can play the dolphin footage explicitly.

The main design system uses SCSS Modules and semantic CSS variables. Radix Dialog and Tabs provide keyboard navigation for menus, galleries, certificate previews, skills and projects. The Tailwind configuration is available for shadcn component compatibility.

## Update portfolio content

- Edit `data/profile.ts` for identity, portrait, and public contact links.
- Edit `data/projects.ts` for projects, case studies, and gallery images. A major project’s slug creates a static case-study route.
- Edit `data/skills.ts`, `data/education.ts`, `data/experience.ts`, `data/hackathons.ts`, and `data/achievements.ts` for the professional sections.
- To add a verified credential, put the PDF and optimized preview in `public/images/certificates/` and add it to the appropriate typed group in `data/certificates.ts`. The list makes every file available when a folder contains more than four. Add a credential verification link when the issuer offers one.
- To publish an approved résumé, add a PDF in `public/resume/` and set the matching path in `data/profile.ts`. The navigation, hero, About, Contact, and footer then link to the résumé page.

## Configure email

Copy `.env.example` to `.env.local`. Set `SITE_URL` to the canonical production origin and configure the [Resend sender](https://resend.com/docs/api-reference/emails/send-email) with the environment variables below.

| Variable | Meaning |
| --- | --- |
| `SITE_URL` | Canonical HTTPS origin used for SEO metadata, sitemap and form origin validation |
| `RESEND_API_KEY` | Server-only Resend key |
| `CONTACT_FROM_EMAIL` | Sender allowed by the verified Resend sending domain |
| `CONTACT_TO_EMAIL` | Destination mailbox |

The contact endpoint validates input, bounds the request body, checks browser origin, rejects honeypot submissions, throttles a bounded set of per-process keys, and verifies provider acceptance before reporting success. On multi-instance deployments, the app-level limit is local to each instance. Vercel can apply a shared firewall limit to `POST /api/contact`. The direct email link remains available independently of the provider.

## Test and deploy

```sh
npx playwright install chromium
npm run build
npm test
```

If a browser is already installed, point `PORTFOLIO_CHROMIUM` to its executable. The suite starts a production server, keeps the email provider disabled, and mocks its acceptance and rejection separately. Browser checks cover major routes, responsive layout, reduced motion, keyboard navigation, media, certificate tools, project filters, form behavior and automated accessibility.

For Vercel, import the source, select the Next.js framework preset, set the production environment variables and deploy. The app also runs on a compatible Node.js server with `npm run build` and `npm run start`. A public URL has not been provisioned for this revision.

## Sources and delivery notes

- [ASSETS.md](ASSETS.md) records original project media, real photos and footage, fonts, source links, and Pinterest access or rights gaps.
- [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md) records the phase history and verification status.
- GlassFolder and Elias retain their supplied source. FluidType retains its original shader and interaction code, with two escaped newline literals needed for valid TypeScript.
- Three existing professional certificates are included. Hackathon certificate documents and an approved current résumé PDF are still needed. Project entries show media and links when verified.
