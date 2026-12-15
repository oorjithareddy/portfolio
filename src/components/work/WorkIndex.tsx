"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { categories, projects, type Category } from "@/content/projects";
import ProjectCover from "./ProjectCover";
import { useTransition } from "@/components/transition/TransitionProvider";
import { prefersReducedMotion } from "@/lib/hooks";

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
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6 gap-y-3 border-y border-ink/15 py-4">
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
            className={`label flex items-baseline gap-1.5 py-1 transition-colors ${filter === c ? "text-burgundy" : "text-graphite hover:text-ink"}`}
          >
            <span className={filter === c ? "underline decoration-1 underline-offset-[6px]" : ""}>{c}</span>
            <sup className="opacity-70">{c === "All" ? projects.length : counts[c]}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <ol ref={list} className="flex flex-col">
          {visible.map((p) => (
            <li key={p.slug} className="border-b border-ink/15">
              <Link
                href={`/work/${p.slug}`}
                onClick={open(p.slug)}
                onMouseEnter={() => activate(p.slug)}
                onFocus={() => activate(p.slug)}
                className="group grid grid-cols-[2.6rem_1fr] gap-x-4 py-5 md:grid-cols-[3.5rem_1fr_auto] md:items-baseline"
              >
                <span className={`label pt-1 transition-colors ${active === p.slug ? "text-burgundy" : "text-graphite"}`}>{p.index}</span>
                <span>
                  <span data-thumb className="mb-4 block aspect-[16/9] overflow-hidden lg:hidden">
                    <ProjectCover project={p} />
                  </span>
                  <span
                    className={`display block text-[clamp(2rem,4.4vw,4rem)] transition-[transform,color] duration-700 ease-[var(--ease-expo)] ${
                      active === p.slug ? "translate-x-2 text-burgundy" : ""
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className="mt-1 block text-graphite">{p.kicker}</span>
                </span>
                <span className="label col-start-2 mt-3 text-graphite md:col-start-auto md:mt-0 md:text-right">
                  {p.status}
                  {p.period ? <><br />{p.period}</> : null}
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] [perspective:1400px]" aria-hidden="true">
            <div ref={stage} className="relative aspect-[4/3.4] [transform-style:preserve-3d]">
              {history.map((s, i) => (
                <div
                  key={s}
                  className="absolute inset-x-0 top-0 aspect-[4/3] opacity-80 transition-transform duration-1000 ease-[var(--ease-expo)]"
                  style={{ transform: `translate3d(${-(i + 1) * 28}px, ${-(i + 1) * 22}px, ${-(i + 1) * 120}px)`, filter: `saturate(0.6) brightness(${0.9 - i * 0.12})` }}
                >
                  <ProjectCover project={byslug(s)} />
                </div>
              ))}
              <div ref={front} className="absolute inset-x-0 top-0 aspect-[4/3] shadow-[0_40px_80px_-30px_rgb(28_30_27/0.45)]" style={{ transform: "translateZ(40px)" }}>
                <ProjectCover project={byslug(active)} />
              </div>
            </div>
            <div className="mt-4 flex justify-between">
              <p className="label text-graphite">{byslug(active).categories.join(" / ")}</p>
              <p className="label text-burgundy">Open case study →</p>
            </div>
            <p className="mt-4 max-w-md text-graphite">{byslug(active).summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
