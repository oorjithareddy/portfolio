# Oorjitha Bhimavarapu: Portfolio

An exhibition-style portfolio of software, data, AI and embedded engineering work.
Built with Next.js 16 (App Router, static generation), TypeScript, Tailwind CSS 4, Three.js, GSAP + ScrollTrigger and Lenis.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium   # first time only
npm run test:e2e                  # builds must exist; starts `next start` on :3100
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/projects.ts` | All project case-study content (verified sources in `docs/PROJECT_CONTENT.md`) |
| `src/content/profile.ts` | Bio, experience, certifications, publications, resume roles |
| `src/components/hero/` | WebGL particle hero (`ParticleScene.ts`) + SVG fallback |
| `src/components/transition/` | Curtain and shared-element morph page transitions |
| `src/components/demos/` | Interactive project demonstrations |
| `public/resumes/` | Role-specific resume PDFs (see `docs/DEPLOYMENT.md`) |
| `legacy/` | The previous static HTML site, kept for reference |

Docs: [plan](docs/PROJECT_PLAN.md) · [checklist](docs/IMPLEMENTATION_CHECKLIST.md) · [architecture](docs/ARCHITECTURE.md) · [design system](docs/DESIGN_SYSTEM.md) · [animation](docs/ANIMATION_SYSTEM.md) · [content](docs/PROJECT_CONTENT.md) · [testing](docs/TESTING.md) · [deployment](docs/DEPLOYMENT.md) · [changelog](docs/CHANGELOG.md)

Fonts: Fraunces, Inter Tight and JetBrains Mono, all SIL Open Font License 1.1. All artwork is generated in code; there are no stock images.
