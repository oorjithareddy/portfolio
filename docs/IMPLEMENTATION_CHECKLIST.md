# Implementation checklist

Legend: [x] implemented and verified · [~] implemented, needs owner review · [ ] not done
"Verified" means checked by type check, lint, build, Playwright and/or screenshot. It does not mean accepted by the owner.

## Phase 0: Audit & planning
- [x] Audit existing `portfolio` repo (static HTML; preserved in `legacy/`, on `main`, and tagged `legacy-static-site`)
- [x] Read 10 public repos (code, READMEs, notebooks, firmware)
- [ ] Study the four design references. **Blocked:** not viewable from this environment
- [ ] Inspect Vensora, Wonderfoundry, Study Planner and glove repos. **Blocked:** private or not shared

## Phase 1: Foundation
- [x] Next.js 16 + TS + Tailwind 4, static generation for every route
- [x] Design tokens, OFL fonts (self-hosted and preloaded), grain and drafting textures
- [x] Animation ownership: GSAP (choreography/scroll), Lenis (smoothing), Three.js (hero) — see ANIMATION_SYSTEM.md
- [x] WebGL tiering, lazy import, idle start, off-screen pause, FPS-based DPR drop, SVG fallback
- [x] Reduced motion: Lenis off, pins off, intro and hero static, demos still usable

## Phase 2–3: Homepage, navigation, gallery
- [x] Once-per-session intro (no flash on repeat visits; CSS fail-safe without JS)
- [x] Particle hero with 4 scroll-driven forms, cursor lens and perspective, clickable stage index
- [x] Scroll-scrubbed statement, pinned horizontal "Selected work", capability cross-section
- [x] Full-screen kinetic menu: shutters, masked type, SVG displacement on hover, focus trap, Esc, inert background
- [x] Curtain page transition + shared-element cover morph (work list, selected work, next project)
- [x] Work index: category filters, sticky perspective preview stack, mobile thumbnails

## Phase 4: Case studies
- [x] 12 case studies from one template (overview, contribution, stack, architecture, demo, features, challenges, results w/ sources, limits, links)
- [x] Demos: dependency graph · two-client canvas sync · query router + JS port of `sql_validator.py` · RMS/EDF scheduler (port of `rts_code.ino`) · diet filter (real dataset counts) · SafeNav (README values) · billing triggers · irrigation loop · product-flow, studio, sensor-fusion, detection (labelled illustrative)
- [ ] Real screenshots. CodeAtlas images are hosted as GitHub attachments that could not be downloaded here. Covers are generated illustrations, labelled as such
- [ ] Personal Study Planner. Omitted: no repository or description available

## Phase 5: Professional pages
- [x] About, Experience, Research (publication + citation), Contact (no-tracking, mailto + copy)
- [~] Resume: 7 roles with relevant-work lists; **PDFs pending from owner** (shows "Request by email" until added)
- [~] Experience: only verifiable entries included; owner to add any other roles and dates

## Phase 6: QA (latest run in TESTING.md)
- [x] Type check, ESLint, production build: clean
- [x] Playwright: 54/54 (desktop + mobile), re-run after the Workbench redesign
- [x] axe WCAG 2 A/AA: no serious or critical issues on 11 routes
- [x] Lighthouse: see TESTING.md (mobile LCP above 2.5 s target under throttling)
- [ ] Real-device testing (iOS Safari, Android Chrome, low-end GPU)
- [ ] Owner content review

## Phase 7: Deployment
- [ ] Push `redesign` branch. **Blocked:** GitHub push permission (see DEPLOYMENT.md)
- [ ] Vercel preview → review → production
- [ ] Cloudflare domain after approval

## Workbench redesign (2026-12-18)
- [x] Five Behance references viewed in a real browser
- [x] Design system (tokens, fonts, pixel icons, windows, bricks, stickers)
- [x] 3D diorama hero with interactions, reduced-motion still frame and a no-WebGL fallback
- [x] Menu bar, Start menu, pixel transition
- [x] Home sections; all 8 pages restyled; 404
- [x] Type check, lint, build, Playwright 54/54, axe clean
- [x] Visual review at 1440×900, iPad Mini and iPhone 13; no horizontal overflow
- [x] Lighthouse: desktop home Perf 99 / A11y 100; mobile home Perf 86–87 (LCP 3.8 s throttled, TBT 110–160 ms)
- [ ] Real-device check (iOS Safari, Android, low-end GPU): owner
- [ ] Owner approval, then merge `workbench` into `main`
