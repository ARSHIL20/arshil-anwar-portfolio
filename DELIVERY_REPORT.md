# Arshil Anwar Portfolio Delivery Report

## What the build includes

- A continuous photographic sky-to-ocean sequence with a real dolphin clip, interactive water, and light and dark themes.
- Five major case studies, a filterable minor archive, and original screenshots from the LLMShield and BIS-Saathi prototypes.
- About, skills, project experience, education, hackathons and achievements.
- Three professional certificates presented through the supplied GlassFolder animation, an accessible list, and PDF previews.
- Responsive navigation, contact and résumé routes, an email API, and SEO metadata.

## Implementation by phase

| Phase | Main changes | Verification |
| --- | --- | --- |
| 01 · Foundation | Continued the user’s Next.js codebase and installed the requested dependencies. Added typed settings and providers. | Development server, strict type check and production build passed. |
| 02 · Visual identity | Added local photography, SCSS tokens, typography and day and night grading. | Decoded images, reviewed actual desktop and mobile layouts, and checked both themes. |
| 03 · Hero and navigation | Built the sky hero, original Elias integration, FluidType wrapper, accessible menu and scroll progress. | Keyboard, theme persistence, reduced motion and WebGL checks passed. |
| 04 · Sky to ocean | Coordinated scroll-linked scenes, real dolphin footage, pointer and touch ripples, and photographic fallbacks. | Actual WebGL 2, video playback, touch, and disabled-WebGL paths passed. |
| 05 · About and skills | Added the public portfolio portrait, profile introduction, skill tabs and related project links. | Responsive layout and keyboard tab changes passed. |
| 06 · Projects | Published five case studies and the minor archive. Added project galleries and source links where verified. | All major routes, gallery controls, filtering and both public demos checked. |
| 07 · Experience and events | Added project experience, education, the SIH26107 prototype and reported achievements. | Accordion controls and linked work are available. Competition placements beyond the supplied material were omitted. |
| 08 · Credentials | Added three previously published professional documents and a separate hackathon archive. | Folder selection, keyboard list, image zoom, PDF links and focus restoration passed. |
| 09 · Contact and résumé | Added a validated contact form, Resend endpoint, mailto fallback, footer and a configurable résumé route. | Validation, error and rate-limit responses passed. Provider success and rejection verified with a mock. |
| 10 · Release checks | Optimized media loading and completed local production, metadata and browser checks. | 22 tests passed and the optimized production build succeeded. |

## Measured performance

Lighthouse 13.7.0, local optimized production build. The homepage used mobile and desktop audit profiles.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 91 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 2.06 s | 0.51 s |
| Cumulative Layout Shift | 0.0024 | 0.0001 |
| Total Blocking Time | 347 ms | 0 ms |
| Initial transfer | 513 kB | 598 kB |

Field INP requires real visits to a deployed site. The automated WCAG A/AA scan reported zero violations on the home and BIS-Saathi pages in both themes. Browser layouts were checked from 320 to 1920 px, including phone landscape. Separate Chromium checks initialized the water and FluidType canvases in WebGL 2 without browser errors.

## Source layout

| Directory | Purpose |
| --- | --- |
| `app/` | Home, case studies, résumé route, contact API, SEO and errors |
| `components/` | Reusable navigation, sections, galleries, credentials and supplied UI |
| `data/` | Typed project, profile and credential content |
| `styles/` and `shaders/` | SCSS tokens, local fonts and water GLSL |
| `public/` | Photo, media and original project and certificate assets |
| `tests/` | Playwright and provider checks |

The lockfile includes Next.js 15.5.29, React 19, strict TypeScript, Sass, Radix, shadcn-compatible primitives, GSAP, ScrollTrigger, Motion, Lenis, Three.js, React Three Fiber, Drei, next-themes, React Hook Form, Zod and Playwright.

## Asset and release notes

- Seven Pinterest images were inspected and four were unavailable. The site uses licensed photographs and footage because reuse rights for the Pinterest originals could not be confirmed. Exact sources are recorded in `ASSETS.md`.
- GlassFolder and Elias match the supplied component archive byte for byte. FluidType required two escaped newline literals to compile.
- The new public deployment, approved current résumé PDF, and hackathon certificates are pending. Resend needs the verified sending address, destination and service key before real delivery can be tested.
- LinkedIn limited automated verification. The displayed URL matches the one published in the owner’s GitHub profile.

Import the source into Vercel using its Next.js framework preset. Set the canonical origin and optional Resend variables in `.env.example`, build, and use the live site for an end-to-end email check. The included README covers local setup and how to update the typed content.
