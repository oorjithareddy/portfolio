# Animation system

| System | Owns | Never does |
| --- | --- | --- |
| **GSAP + ScrollTrigger** | intro, menu, page transitions, reveals, scrubbed text, pinned gallery, architecture line | render 3D |
| **Lenis** | wheel smoothing (desktop, fine pointer only), driven by GSAP's ticker | run on touch or with reduced motion |
| **Three.js** | hero particle field and its render loop | read scroll directly. It receives `setStage()` and `setPointer()` |
| **CSS** | hover underlines, small transitions, intro fail-safe | choreography |

Motion (Framer Motion) is not used. Every need was covered by GSAP, and one timeline engine avoids conflicts.

**Rules**
- One shared clock: Lenis is driven by `gsap.ticker`; ScrollTrigger refreshes on font load and on body resize.
- Pins must sit inside a React-owned wrapper (GSAP inserts a pin-spacer), and are created in layout effects so they unwrap before unmount.
- WebGL renders only while visible and the tab is active; it starts at idle time and drops DPR if it measures under 40 fps.
- `prefers-reduced-motion`: no intro, no pins, no Lenis, static hero form (selectable), reveals disabled, page transitions instant.
- Easing vocabulary: `expo.out` for entrances, `expo.inOut` for curtains and morphs, `none` for scrubbed scroll.
