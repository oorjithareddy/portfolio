# Design system: "The Workbench" (Dec 2026 redesign)

**Idea:** the site is an engineer's desk. Retro OS windows, manila folders, stickers, tape and a 3D toy-brick diorama sit on graph paper. It's playful in its details and editorial in its typography.

**References studied (via browser, 18 Dec 2026):**
- Behance "CV 2023": cream, forest and marigold, chunky retro serif, star bullets.
- "Portfolio – Graphic Design": bold editorial blocks.
- "Illustration portfolio 2025": sticker cut-outs, mustard, coral and teal.
- "2026 Portfolio": desk collage with folders, clips and keycaps.
- "Portfolio Illustrator & Visual Concept Designer": retro OS windows, pixel type, tape.

No artwork, characters or layouts were copied. All visuals are generated in code.

## Colour
| Token | Hex | Use |
|---|---|---|
| ivory | #f5eedf | page ground (graph paper) |
| ink | #1f1e1a | text, borders, hard shadows |
| graphite | #5b5a52 | secondary text (6.0:1) |
| forest | #21402f | dark sections (toolkit, contact, footer) |
| tomato | #e4572e | primary buttons, fills |
| deep tomato (`burgundy` token) | #b8371f | accent text (5.0:1) |
| marigold | #f2a93b | highlights, active tabs, tags |
| teal | #1f6f6e | secondary accent text (5.1:1) |
| lilac / sky / mint / manila | #b9a6f2 / #9cc7e8 / #7fb8a4 / #dcc08f | window bars, cards, graphics |

Small grey or red text is never placed on marigold or manila (axe-verified).

## Type
- **Fraunces** (heavy 820, opsz 144): display headings. **Fraunces italic**: accents.
- **Inter Tight**: body text.
- **Silkscreen**: pixel labels, window titles and tags only. Never used for paragraphs.
- **JetBrains Mono**: code and technical labels.

All four are OFL-1.1. Licences are in `public/fonts/`.

## Components (`src/components/ui`)
- `PixelIcon`: 24 original 12×12 pixel icons drawn as ASCII grids and rendered as crisp SVG.
- `RetroWindow`: title bar with an icon and three buttons, hard ink border and 4px offset shadow.
- `Brick`: CSS toy brick with studs.
- `Tag`: a pixel sticky-label.
- `Clip`, `Squiggle`, `Sparkle`: small SVG ornaments.
- Utility classes: `.graph`, `.sheet`, `.hard`, `.sticker`, `.tape`, `.btn`, `.chip`.

## Mascot
**Bit**, a brick robot. It appears in 3D in the hero, and as pixel art in the header, ID card, About page, postcard stamp, footer and 404 page. Bit stands in for you rather than drawing your likeness.

## Per-project identity
`src/content/identity.ts` gives every project a pixel icon, a window-bar colour and a "file name" (for example `vensora.app`).
