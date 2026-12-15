"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let instance: Lenis | null = null;
export const getLenis = () => instance;

/**
 * Lenis owns scroll smoothing; GSAP's ticker drives it so ScrollTrigger and
 * Lenis share one clock. Disabled entirely for reduced motion and touch,
 * where native scrolling is better.
 */
export default function SmoothScroll() {
  // Trigger positions depend on text height; re-measure once web fonts land
  // and whenever the document height changes.
  useEffect(() => {
    let last = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - last) > 2) {
        last = h;
        ScrollTrigger.refresh();
      }
    });
    ro.observe(document.body);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), wheelMultiplier: 0.9 });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, []);
  return null;
}
