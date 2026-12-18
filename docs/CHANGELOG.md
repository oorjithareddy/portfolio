# Changelog

## 2026-12-15: Redesign (branch `redesign`)
- Replaced the static HTML site with a Next.js 16 exhibition-style portfolio. The old site is in `legacy/` and tagged `legacy-static-site`.
- Added a WebGL particle hero with four forms, a kinetic menu, curtain and morph transitions, a pinned gallery and a filterable work index.
- Added 12 case studies with interactive demos, plus About, Experience, Research, Resume and Contact pages.
- Added the Playwright + axe suite, SEO metadata, sitemap, robots, OG image and security headers.

## 2026-12-18: "The Workbench" redesign (branch `workbench`)
- New visual identity: graph-paper desk, retro OS windows, stickers, toy bricks, pixel icons, the Bit mascot, and a forest/marigold/tomato/teal palette.
- Hero: procedural 3D toy-brick diorama with a live pixel screen, an assembly intro, cursor tracking, click interactions and 8-bit mode.
- Navigation: retro menu bar with folder tabs, a mobile Start-menu window and a pixel-dissolve page transition.
- Home: readme statement + ID card, project windows (3 large, 6 on a "desktop"), brick toolkit, research folder, message window.
- Pages: Work as a file browser, case studies in windows, About as an ID card with a level map and toolkit, Experience as journal sheets with collectible certification cards, Research as a manila folder, Resume as a file window, Contact as a mailbox and postcard over a network canvas, and a Bit 404 page.
- Removed the particle hero and the intro overlay. No content was removed.

## 2026-12-18: follow-ups
- Degree corrected to "B.Tech, Electronics and Computer Engineering (EAC)" (about page, hero, ID card).
- Window buttons now work: red closes (a "reopen" tab stays), yellow minimises, green maximises (Esc restores). They're real buttons with labels.
- New **Weekly log** (`/blog`): Markdown posts in `content/blog/`, an index, entry pages, RSS, a home teaser and a nav tab. The first entry (week 51) is a **draft**, written from repository history, for the owner to review. See `docs/BLOG.md`.
