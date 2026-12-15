# Architecture

- **Rendering:** every route is statically generated (`generateStaticParams` for `/work/[slug]`, `dynamicParams = false`). There is no server code, database, API or analytics.
- **Content:** typed TS modules in `src/content`. Pages are templates over that data.
- **Layout shell** (`app/layout.tsx`): `TransitionProvider` → `Intro`, `SmoothScroll`, `Header` (with `Menu`, portalled to `<body>`), `<main>`, `Footer`.
- **Client islands:** hero, menu, transitions, reveals, demos (lazy via `next/dynamic`, `ssr:false`). Everything else is server-rendered HTML, so it reads without JS.
- **SEO:** per-page metadata + canonical, JSON-LD per case study, `sitemap.xml`, `robots.txt`, generated OG image, SVG favicon. The site URL comes from `NEXT_PUBLIC_SITE_URL` or Vercel's production URL.
- **Security headers** in `next.config.ts` (nosniff, frame deny, referrer policy, permissions policy). There are no secrets in the repo.

```
src/
  app/                routes (home, work, work/[slug], about, experience, research, resume, contact, 404, error)
  components/
    hero/             ParticleScene.ts (vanilla three), shapes.ts (seeded point clouds), Hero.tsx
    transition/       TransitionProvider, TransitionLink, MorphTarget
    work/             WorkIndex, SelectedWork, ProjectCover (generative SVG), ArchitectureFlow
    demos/            per-project interactive models
    ui/Reveal.tsx     Reveal, MaskHeading, ScrubText, Plate
  content/            projects.ts, profile.ts
  lib/                gsap.ts, hooks.ts, webgl.ts, site.ts
```

Why vanilla Three.js rather than React Three Fiber: there is one scene with an explicit render loop that must pause off-screen and degrade by tier. R3F would add weight without benefit here. Drei and Motion were also not needed, so they are not installed.
