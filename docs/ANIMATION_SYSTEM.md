# Animation system

| System | Owns |
|---|---|
| **GSAP + ScrollTrigger** | Hero text entrance; diorama assembly (bricks drop in with `bounce.out`); Bit's wave, chip spin and plant wiggle; scroll-linked diorama turn and sink; project windows popping open; parallax stickers; toolkit bricks tumbling into rows; Start-menu window and icon pops; pixel-dissolve page transition; FLIP cover morph; mailbox and postcard sequence |
| **Lenis** | Wheel smoothing on desktop with a fine pointer, driven by `gsap.ticker` (one clock) |
| **Three.js** (vanilla) | One scene: `hero/DeskScene.ts` |
| **2D canvas** | `contact/NetField.tsx`, a lightweight network field |
| **CSS** | Hovers, the caret blink, Bit's bob on the 404 page |

## Libraries considered and not used
- **Vanta.js**: its last release ships against an old three.js build and would open a second WebGL context. Its "NET" idea was rewritten from scratch as a 2D canvas instead, with no copied code.
- **React Three Fiber / Drei / react-postprocessing**: one hand-managed scene didn't need them. The "pixel" effect is done by rendering at 0.28× resolution and upscaling with `image-rendering: pixelated`, so no post-processing pass is needed.

## Rules
- There is one WebGL context site-wide. It renders only while visible and the tab is active, loads after page load and idle time, and limits pixel ratio to 1.75 on high-tier devices and 1.25 on low-tier ones. Shadows are high-tier only.
- All studs are a single `InstancedMesh`. Geometries and materials are disposed on unmount.
- ScrollTriggers that pin or tween are created with `gsap.matchMedia` / `gsap.context` and reverted on unmount.
- **Reduced motion:** no assembly, no scroll turn, no pops. The diorama renders still, but clicks still work. The page transition is instant.
- **Easter eggs:** press **P** (or the "8-bit mode" button) for pixel rendering. Click Bit, the screen (three programs), the chip or the plant.
