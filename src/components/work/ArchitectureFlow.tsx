"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";
import type { Project } from "@/content/projects";

/** A drawn pipeline: the rule traces left→right as you scroll and each station lights up as it is reached. */
export default function ArchitectureFlow({ arch }: { arch: Project["architecture"] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      tl.fromTo(".af-rule", { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, ease: "none", duration: 1 }, 0);
      el.querySelectorAll(".af-step").forEach((s, i, all) => {
        tl.fromTo(s, { y: 10 }, { y: 0, duration: 0.15 }, (i / all.length) * 0.9);
        tl.fromTo(s.querySelector(".af-dot"), { scale: 0.4, backgroundColor: "#f2efe6" }, { scale: 1, backgroundColor: "#6b2639", duration: 0.12 }, (i / all.length) * 0.9);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const n = arch.steps.length;
  return (
    <figure ref={root}>
      <div className="relative">
        <div className="af-rule absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-ink md:left-0 md:top-[7px] md:h-px md:w-full md:origin-left" aria-hidden="true" />
        <ol className="relative grid gap-8 md:gap-5 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ ["--n" as string]: n }}>
          {arch.steps.map((s, i) => (
            <li key={s.label} className="af-step grid grid-cols-[1rem_1fr] gap-4 md:block">
              <span className="af-dot relative z-10 block h-[15px] w-[15px] rounded-full border border-ink bg-ivory" aria-hidden="true" />
              <div className="md:mt-5">
                <p className="label text-burgundy">{String(i + 1).padStart(2, "0")}</p>
                <p className="display mt-1 text-2xl">{s.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-graphite">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="label mt-8 text-graphite">Diagram · {arch.caption}</figcaption>
    </figure>
  );
}
