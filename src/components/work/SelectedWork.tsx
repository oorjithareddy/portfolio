"use client";

import { useRef } from "react";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { gsap } from "@/lib/gsap";
import { projects } from "@/content/projects";
import ProjectCover from "./ProjectCover";
import TransitionLink from "@/components/transition/TransitionLink";
import { Plate } from "@/components/ui/Reveal";

/**
 * Pinned horizontal "exhibition hall": scrolling down walks past the
 * featured work. On narrow screens or with reduced motion it becomes a
 * normal vertical sequence (CSS handles layout; GSAP only adds the pin).
 */
const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export default function SelectedWork() {
  const featured = projects.filter((p) => p.featured);
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Layout effect so GSAP unwraps its pin-spacer before React removes the DOM.
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      // panels lean in as they cross the centre
      gsap.utils.toArray<HTMLElement>(".sw-card").forEach((card) => {
        gsap.fromTo(
          card.querySelector(".sw-art"),
          { rotateY: -14, scale: 0.92 },
          {
            rotateY: 10,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    // Stable wrapper: GSAP inserts a pin-spacer around <section>; React only ever touches this div.
    <div>
    <section ref={wrap} aria-labelledby="sw-title" className="relative overflow-hidden bg-ivory py-[10vh] min-[900px]:h-screen min-[900px]:py-0">
      <div ref={track} className="flex h-full flex-col gap-16 px-[var(--gutter)] min-[900px]:w-max min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-[6vw]">
        <div className="max-w-md shrink-0 min-[900px]:w-[30vw]">
          <Plate n="II">Selected work</Plate>
          <h2 id="sw-title" className="display mt-6 text-[clamp(3rem,7vw,7rem)]">
            {words[featured.length] ?? featured.length} <span className="display-italic text-burgundy">exhibits</span>
          </h2>
          <p className="mt-6 max-w-sm text-graphite">
            Products in development, research and engineering prototypes. Each one opens into a full case study.
          </p>
          <TransitionLink href="/work" label="Work" className="label link-u mt-8 inline-block text-burgundy">
            All {projects.length} projects →
          </TransitionLink>
        </div>

        {featured.map((p) => (
          <article key={p.slug} className="sw-card shrink-0 [perspective:1200px] min-[900px]:w-[min(42vw,38rem)]">
            <TransitionLink href={`/work/${p.slug}`} morphId={`cover-${p.slug}`} className="group block">
              <div className="sw-art relative aspect-[4/3] overflow-hidden" data-morph={`cover-${p.slug}`}>
                <ProjectCover project={p} className="transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
              </div>
              <div className="mt-5 grid grid-cols-[3rem_1fr] gap-x-4">
                <span className="label pt-2 text-burgundy">{p.index}</span>
                <div>
                  <h3 className="display text-[clamp(2rem,3.2vw,3.2rem)] transition-colors group-hover:text-burgundy">{p.title}</h3>
                  <p className="mt-2 text-graphite">{p.kicker}</p>
                  <p className="label mt-3 text-graphite">
                    {p.status} · {p.categories.join(" / ")}
                  </p>
                </div>
              </div>
            </TransitionLink>
          </article>
        ))}
        <div className="hidden w-[8vw] shrink-0 min-[900px]:block" aria-hidden="true" />
      </div>
    </section>
    </div>
  );
}
