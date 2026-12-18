"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { projects } from "@/content/projects";
import { idOf } from "@/content/identity";
import ProjectCover from "@/components/work/ProjectCover";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow, Tag } from "@/components/ui/Retro";

/**
 * Featured projects as windows taped to the desk. Each one pops open as it
 * scrolls in, its sticker and tape follow at a slower parallax rate, and the
 * cover morphs into the case-study page when chosen.
 */
export default function ProjectWindows() {
  const root = useRef<HTMLElement>(null);
  const featured = projects.filter((p) => p.featured);
  const big = featured.slice(0, 3);
  const more = featured.slice(3);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".pw").forEach((el, i) => {
        gsap.from(el.querySelector(".pw-win"), {
          scale: 0.85,
          rotate: i % 2 ? 4 : -4,
          y: 80,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
        gsap.to(el.querySelectorAll(".pw-par"), {
          y: -60,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.from(".pw-mini", {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: { trigger: ".pw-mini", start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="pw-title" className="graph relative px-[var(--gutter)] py-[14vh]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Tag color="#b9a6f2">
            <PixelIcon name="folder" size={14} /> open_projects/
          </Tag>
          <h2 id="pw-title" className="display mt-5 text-[clamp(2.8rem,7vw,6.5rem)]">
            Things I&rsquo;ve <span className="display-italic text-burgundy">built</span>
          </h2>
        </div>
        <p className="max-w-sm text-graphite">
          Products in development, research and engineering prototypes. Open any window for the full story: the problem, the
          architecture, my part and a working demo.
        </p>
      </div>

      <ol className="mt-16 space-y-[12vh]">
        {big.map((p, i) => {
          const id = idOf(p.slug);
          const right = i % 2 === 1;
          const live = p.links.find((l) => /live|demo|prototype/i.test(l.label));
          return (
            <li key={p.slug} className={`pw relative grid items-center gap-8 lg:grid-cols-12`}>
              <div className={`pw-win relative lg:col-span-7 ${right ? "lg:col-start-6" : ""}`} style={{ rotate: `${right ? 1.2 : -1.2}deg` }}>
                <span className="tape pw-par -top-3 left-10 z-10 rotate-[-6deg]" aria-hidden="true" />
                <RetroWindow title={id.file} icon={id.icon} bar={id.bar} as="article">
                  <TransitionLink href={`/work/${p.slug}`} morphId={`cover-${p.slug}`} className="group block" aria-label={`${p.title}: open case study`}>
                    <div className="aspect-[16/9] overflow-hidden border-b-2 border-ink" data-morph={`cover-${p.slug}`}>
                      <ProjectCover project={p} className="transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
                    </div>
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                      <span className="pixel text-graphite">
                        {p.status}
                        {p.period ? ` · ${p.period}` : ""}
                      </span>
                      <span className="pixel flex items-center gap-1 transition-transform group-hover:translate-x-1">
                        open <PixelIcon name="arrow" size={12} />
                      </span>
                    </div>
                  </TransitionLink>
                </RetroWindow>
              </div>

              <div className={`relative lg:col-span-5 ${right ? "lg:col-start-1 lg:row-start-1 lg:pr-6" : "lg:pl-6"}`}>
                <div className="pw-par absolute -top-10 right-4 hidden lg:block" aria-hidden="true">
                  <PixelIcon name={id.icon} size={56} className="sticker rotate-6" />
                </div>
                <p className="pixel text-burgundy">No. {p.index}</p>
                <h3 className="display mt-2 text-[clamp(2.4rem,4.6vw,4.4rem)]">{p.title}</h3>
                <p className="display-italic mt-1 text-[clamp(1.2rem,1.6vw,1.5rem)] text-teal">{p.kicker}</p>
                <p className="mt-4 max-w-lg leading-relaxed">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Disciplines">
                  {p.categories.map((c) => (
                    <li key={c} className="chip text-xs">{c}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <TransitionLink href={`/work/${p.slug}`} morphId={`cover-${p.slug}`} className="btn text-xs" label={p.title}>
                    Case study
                  </TransitionLink>
                  {live && (
                    <a href={live.href} target="_blank" rel="noreferrer" className="btn btn-dark text-xs">
                      {live.label} ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* the rest of the featured work: a desktop of smaller windows */}
      <div className="mt-[16vh]">
        <p className="pixel mb-8 flex items-center gap-2"><PixelIcon name="folder" size={16} /> more_projects/</p>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p, i) => {
            const id = idOf(p.slug);
            return (
              <li key={p.slug} className="pw-mini" style={{ rotate: `${[-1.5, 1, -0.5, 1.5, -1, 0.5][i % 6]}deg`, marginTop: i % 3 === 1 ? "2.5rem" : 0 }}>
                <RetroWindow title={id.file} icon={id.icon} bar={id.bar} as="article" className="transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0">
                  <TransitionLink href={`/work/${p.slug}`} morphId={`cover-${p.slug}`} className="group block" aria-label={`${p.title}: open case study`}>
                    <div className="aspect-[16/10] overflow-hidden border-b-2 border-ink" data-morph={`cover-${p.slug}`}>
                      <ProjectCover project={p} />
                    </div>
                    <div className="p-4">
                      <p className="pixel text-burgundy">No. {p.index}</p>
                      <h3 className="display mt-1 text-[1.9rem] leading-none">{p.title}</h3>
                      <p className="mt-1.5 text-sm text-graphite">{p.kicker}</p>
                      <p className="pixel mt-3 flex items-center gap-1 text-[11px]">{p.status} <PixelIcon name="arrow" size={11} className="ml-auto transition-transform group-hover:translate-x-1" /></p>
                    </div>
                  </TransitionLink>
                </RetroWindow>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-[12vh] flex justify-center">
        <TransitionLink href="/work" label="Work" className="btn btn-primary">
          <PixelIcon name="folder" size={16} /> Browse all {projects.length} projects
        </TransitionLink>
      </div>
    </section>
  );
}
