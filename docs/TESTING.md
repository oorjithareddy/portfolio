# Testing

Run: `npm run typecheck && npm run lint && npm run build && npm run test:e2e`

`tests/site.spec.ts` (desktop 1440×900 + Pixel 7): every main route returns 200 with no page errors and no horizontal overflow; axe WCAG 2 A/AA (no serious/critical); 404 route; menu open/Esc; work filter; SQL-guard demo; all internal links resolve.

## Latest results (2026-12-15, local production build, headless Chromium + SwiftShader)
- Type check: pass · ESLint: 0 problems · Build: pass (24 static routes)
- Playwright: **54 passed / 0 failed**
- Lighthouse 12, simulated **mobile** (slow 4G, 4× CPU):

| Route | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 74 | 100 | 100 | 100 | 3.3 s | 0.003 | 540 ms |
| `/work` | 83 | 100 | 100 | 100 | 3.7 s | 0.001 | 180 ms |
| `/work/codeatlas` | 85 | 100* | 100* | 100 | 3.4 s | 0.001 | 210 ms |

  \*after the label-size and contrast fix
- Lighthouse **desktop** preset, `/`: Perf 97 · LCP 0.7 s · CLS 0.013 · TBT 0 ms

**Not yet met:** mobile LCP under 2.5 s under Lighthouse throttling. INP was not measured, because it needs field data or interaction traces. The 60 fps target has not been measured on real hardware: headless runs use software GL, so their fps is meaningless. All three need checks on real devices after deployment.

Visual checks: screenshots reviewed for the home (all four hero forms), pinned gallery, menu, curtain, morph, work index, case study, about, resume, research, contact, and mobile home/work/case study/menu/contact.
