"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { categories, projects, type Category } from "@/content/projects";
import ProjectCover from "./ProjectCover";
import { useTransition } from "@/components/transition/TransitionProvider";
import { prefersReducedMotion } from "@/lib/hooks";
import { idOf } from "@/content/identity";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow } from "@/components/ui/Retro";

/**
 * Exhibition index. Left: the catalogue. Right (desktop): a sticky stage
 * where the active project's cover sits in front of the last two you looked
 * at, in perspective, tilting toward the cursor. Choosing a project morphs
 * the front cover into the case study.
 */
export default function WorkIndex() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [active, setActive] = useState(projects[0].slug);
  const [history, setHistory] = useState<string[]>([projects[1].slug, projects[2].slug]);
  const list = useRef<HTMLOListElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const { navigate } = useTransition();

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c, projects.filter((p) => p.categories.includes(c)).length])), []);

  const activate = (slug: string) => {
    if (slug === active) return;
    setHistory((h) => [active, ...h.filter((s) => s !== active && s !== slug)].slice(0, 2));
    setActive(slug);
  };

  // filter change: rows rise in
  useEffect(() => {
    if (!list.current || prefersReducedMotion()) return;
    gsap.fromTo(list.current.children, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.035, ease: "expo.out" });
  }, [filter]);

  // front card swap
  useEffect(() => {
    if (!front.current || prefersReducedMotion()) return;
    gsap.fromTo(front.current, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "expo.out" });
  }, [active]);

  // stage tilt toward cursor
  useEffect(() => {
    const el = stage.current;
    if (!el || prefersReducedMotion()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "expo.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "expo.out" });
    const move = (e: PointerEvent) => {
      ry((e.clientX / window.innerWidth - 0.5) * 16);
      rx(-(e.clientY / window.innerHeight - 0.5) * 10);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const open = (slug: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const el = wide && slug === active ? front.current : (e.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-thumb]");
    const p = projects.find((x) => x.slug === slug)!;
    navigate(`/work/${slug}`, el && el.offsetParent !== null ? { morph: { id: `cover-${slug}`, el } } : { label: p.title });
  };

  const byslug = (s: string) => projects.find((p) => p.slug === s)!;

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c);
              const vis = c === "All" ? projects : projects.filter((p) => p.categories.includes(c));
              if (vis.length && !vis.find((p) => p.slug === active)) activate(vis[0].slug);
            }}
            className={`pixel hard-sm flex items-center gap-1.5 px-3 py-1.5 transition-[transform,background-color] duration-200 ${filter === c ? "-translate-y-0.5 bg-ink text-ivory" : "bg-[#fffaf0] hover:-translate-y-0.5 hover:bg-marigold"}`}
          >
            <span>{c}</span>
            <span>{c === "All" ? projects.length : counts[c]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <ol ref={list} className="hard flex flex-col self-start bg-[#fffaf0]">
          {visible.map((p) => {
            const id = idOf(p.slug);
            const on = active === p.slug;
            return (
              <li key={p.slug} className="border-b-2 border-ink last:border-b-0">
                <Link
                  href={`/work/${p.slug}`}
                  onClick={open(p.slug)}
                  onMouseEnter={() => activate(p.slug)}
                  onFocus={() => activate(p.slug)}
                  className={`group grid grid-cols-[3rem_1fr] gap-x-4 px-4 py-4 transition-colors md:grid-cols-[3rem_1fr_auto] md:items-center ${on ? "bg-marigold" : "hover:bg-manila"}`}
                >
                  <span className="grid h-12 w-12 place-items-center border-2 border-ink" style={{ background: id.bar }}>
                    <PixelIcon name={id.icon} size={30} />
                  </span>
                  <span className="min-w-0">
                    <span data-thumb className="mb-3 block aspect-[16/9] overflow-hidden border-2 border-ink lg:hidden">
                      <ProjectCover project={p} />
                    </span>
                    <span className="flex items-baseline gap-3">
                      <span className={`pixel text-[11px] ${on ? "" : "text-burgundy"}`}>{p.index}</span>
                      <span className={`display block text-[clamp(1.7rem,3vw,2.6rem)] leading-none transition-transform duration-300 ${on ? "translate-x-1" : ""}`}>{p.title}</span>
                    </span>
                    <span className={`mt-1 block ${on ? "" : "text-graphite"}`}>{p.kicker}</span>
                  </span>
                  <span className={`pixel col-start-2 mt-2 text-[11px] md:col-start-auto md:mt-0 md:text-right ${on ? "" : "text-graphite"}`}>
                    {p.status}
                    {p.period ? <><br />{p.period}</> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] [perspective:1400px]">
            <div ref={stage} className="relative aspect-[4/3.3] [transform-style:preserve-3d]" aria-hidden="true">
              {history.map((s, i) => (
                <div
                  key={s}
                  className="hard absolute inset-x-0 top-0 aspect-[4/3] overflow-hidden transition-transform duration-1000 ease-[var(--ease-expo)]"
                  style={{ transform: `translate3d(${-(i + 1) * 26}px, ${-(i + 1) * 20}px, ${-(i + 1) * 110}px) rotate(${i ? -3 : 2}deg)` }}
                >
                  <ProjectCover project={byslug(s)} />
                </div>
              ))}
              <div ref={front} className="absolute inset-x-0 top-0" style={{ transform: "translateZ(40px)" }}>
                <RetroWindow title={idOf(active).file} icon={idOf(active).icon} bar={idOf(active).bar} controls={false}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <ProjectCover project={byslug(active)} />
                  </div>
                </RetroWindow>
              </div>
            </div>
            <div className="sheet mt-10 p-5">
              <p className="pixel text-burgundy">{byslug(active).categories.join(" / ")}</p>
              <p className="mt-2 leading-relaxed">{byslug(active).summary}</p>
              <p className="pixel mt-3 flex items-center gap-1.5">open case study <PixelIcon name="arrow" size={12} /></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
