"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export const INTRO_EVENT = "intro:done";

/** Has the intro finished (or been skipped) in this page load? */
export const introDone = () =>
  typeof document !== "undefined" &&
  (document.documentElement.dataset.intro === "skip" || document.documentElement.dataset.intro === "done");

/**
 * First-visit entrance. Plays once per browser session (an inline script in
 * <head> marks repeat visits before paint, so there is no flash).
 * A CSS fail-safe hides it even if JavaScript never runs.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      if (html.dataset.intro !== "skip") html.dataset.intro = "done";
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      window.dispatchEvent(new Event(INTRO_EVENT));
    };
    if (html.dataset.intro === "skip" || !root.current) {
      if (root.current) root.current.style.display = "none";
      finish();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = root.current;
    el.classList.remove("intro-failsafe");
    if (reduce) {
      gsap.to(el, { autoAlpha: 0, duration: 0.3, onComplete: finish });
      return;
    }
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".i-char", { yPercent: 120, duration: 0.8, stagger: 0.035 })
        .from(".i-meta", { autoAlpha: 0, y: 8, duration: 0.6, stagger: 0.08 }, "-=0.7")
        .fromTo(".i-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.inOut" }, "-=0.55")
        .to(".i-char", { yPercent: -120, duration: 0.5, stagger: 0.015, ease: "expo.in" }, "+=0.05")
        .to(".i-meta", { autoAlpha: 0, duration: 0.3 }, "<")
        .to(".i-top", { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "-=0.25")
        .to(".i-bottom", { yPercent: 100, duration: 0.8, ease: "expo.inOut" }, "<")
        .add(finish, "-=0.55")
        .set(el, { display: "none" });
    }, el);
    return () => ctx.revert();
  }, []);

  const name = "Oorjitha";
  return (
    <div ref={root} className="intro on-dark intro-failsafe pointer-events-none fixed inset-0 z-[100] text-ivory" aria-hidden="true">
      <div className="i-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="i-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
        <div className="line-mask">
          {name.split("").map((c, i) => (
            <span key={i} className="i-char display-italic inline-block text-[clamp(4rem,14vw,12rem)] leading-none">
              {c}
            </span>
          ))}
        </div>
        <div className="i-rule h-px w-[min(28rem,70vw)] origin-left bg-burgundy-hi" />
        <div className="flex w-[min(28rem,70vw)] justify-between">
          <span className="i-meta label text-sand">Engineering works</span>
          <span className="i-meta label text-ivory/60">Software · Data · Embedded</span>
        </div>
      </div>
    </div>
  );
}
