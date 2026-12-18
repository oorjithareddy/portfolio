"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { glTier } from "@/lib/webgl";
import { useReducedMotionStore } from "@/lib/hooks";
import type { DeskScene } from "./DeskScene";
import { profile } from "@/content/profile";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow, Squiggle, Sparkle } from "@/components/ui/Retro";

const noop = () => () => {};

const LINES: Record<string, string> = {
  bot: "Hi, I'm Bit! I help out around the workbench.",
  computer: "Click the screen again for the next program.",
  chip: "Spinning up some silicon…",
  plant: "Even engineers water their plants.",
};

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<DeskScene | null>(null);
  const tier = useSyncExternalStore(noop, glTier, () => "pending" as const);
  const reduced = useReducedMotionStore();
  const [bubble, setBubble] = useState<string | null>(null);
  const [pixel, setPixel] = useState(false);

  // ── 3D: lazy, idle-started, paused off-screen ──
  useEffect(() => {
    if (tier === "none" || tier === "pending" || !canvas.current) return;
    let disposed = false;
    let io: IntersectionObserver | undefined;
    let ro: ResizeObserver | undefined;
    let st: ScrollTrigger | undefined;
    // Load three.js only after the page has loaded and the main thread is idle;
    // on low-tier devices wait a little longer so it never blocks first input.
    const idle = (cb: () => void) => {
      const go = () =>
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(cb, { timeout: tier === "low" ? 3000 : 900 })
          : setTimeout(cb, tier === "low" ? 1200 : 200);
      if (document.readyState === "complete") go();
      else window.addEventListener("load", go, { once: true });
    };
    idle(() =>
      import("./DeskScene").then(({ DeskScene }) => {
        if (disposed || !canvas.current) return;
        const s = new DeskScene(canvas.current, {
          tier,
          still: reduced,
          onHit: (what) => setBubble(LINES[what]),
        });
        scene.current = s;
        ro = new ResizeObserver(() => s.resize());
        ro.observe(canvas.current);
        io = new IntersectionObserver(([e]) => (e.isIntersecting && !reduced ? s.start() : s.stop()));
        io.observe(canvas.current);
        gsap.fromTo(canvas.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
        s.assemble();
        if (!reduced)
          st = ScrollTrigger.create({
            trigger: section.current,
            start: "top top",
            end: "bottom top",
            onUpdate: (self) => s.setScroll(self.progress),
          });
      })
    );
    const onVis = () => (document.hidden ? scene.current?.stop() : !reduced && scene.current?.start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      disposed = true;
      io?.disconnect();
      ro?.disconnect();
      st?.kill();
      document.removeEventListener("visibilitychange", onVis);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [tier, reduced]);

  const norm = (e: React.MouseEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)] as const;
  };

  // easter egg: press "p" for pixel mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "p" || e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest("input,textarea,select")) return;
      setPixel((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => scene.current?.setPixelMode(pixel), [pixel]);

  // text entrance
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        // the name itself is not animated: it is the page's largest paint and must show at once
        .from(".h-pop", { scale: 0.6, rotate: -8, autoAlpha: 0, duration: 0.7, stagger: 0.07, ease: "back.out(2)" })
        .from(".h-fade", { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, "-=0.6")
        .from(".h-squiggle path", { strokeDasharray: 400, strokeDashoffset: 400, duration: 1.2, ease: "power2.inOut" }, "-=0.9");
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 3200);
    return () => clearTimeout(id);
  }, [bubble]);

  return (
    <section ref={section} aria-label="Introduction" className="graph relative overflow-hidden pt-[var(--header-h)]">
      <div className="grid min-h-[calc(100svh-var(--header-h))] grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-1">
        {/* ── Words ── */}
        <div className="relative z-10 order-2 flex flex-col justify-center px-[var(--gutter)] pb-12 pt-4 lg:order-1 lg:py-12">
          <p className="h-pop pixel hard-sm mb-6 inline-flex w-fit -rotate-2 items-center gap-2 bg-marigold px-2.5 py-1.5">
            <PixelIcon name="star" size={14} /> hello, world! i&rsquo;m
          </p>
          <h1 className="relative">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="h-line line-mask">
              <span className="display text-[clamp(3.4rem,8.6vw,8.8rem)]">Oorjitha</span>
            </span>
            <span aria-hidden="true" className="h-line line-mask">
              <span className="display text-[clamp(2.3rem,5.6vw,5.7rem)] text-teal">Bhimavarapu</span>
            </span>
            <Squiggle className="h-squiggle mt-1 h-3 w-[min(22rem,70%)]" />
          </h1>

          <p className="h-fade mt-7 max-w-xl text-[clamp(1.05rem,1.3vw,1.25rem)] leading-relaxed">
            A software engineer who builds across the stack: interfaces, backend services, data and AI, and the occasional microcontroller.
            This is my workbench.
          </p>

          <ul className="h-fade mt-6 flex flex-wrap gap-2" aria-label="At a glance">
            <li className="chip"><PixelIcon name="radar" size={14} /> Founding Engineer · Vensora</li>
            <li className="chip"><PixelIcon name="flask" size={14} /> B.Tech EAC · Amrita</li>
            <li className="chip bg-[#d9eddf]"><span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" /> Open to engineering roles</li>
          </ul>

          <div className="h-fade mt-9 flex flex-wrap gap-4">
            <TransitionLink href="/work" label="Work" className="btn btn-primary">
              <PixelIcon name="folder" size={16} /> See my projects
            </TransitionLink>
            <TransitionLink href="/resume" label="Resume" className="btn">
              <PixelIcon name="doc" size={16} /> Resumes
            </TransitionLink>
          </div>
        </div>

        {/* ── Diorama ── */}
        <div className="relative order-1 h-[52svh] min-h-[320px] lg:order-2 lg:h-auto">
          {tier !== "none" && tier !== "pending" ? (
            <canvas
              ref={canvas}
              className="absolute inset-0 h-full w-full touch-pan-y opacity-0"
              role="img"
              aria-label="A toy-brick desk with a retro computer, keyboard, a small robot called Bit, a microchip and a plant."
              onPointerMove={(e) => {
                const [x, y] = norm(e);
                scene.current?.setPointer(x, y);
              }}
              onPointerLeave={() => scene.current?.setPointer(0, 0)}
              onClick={(e) => {
                const [x, y] = norm(e);
                scene.current?.click(x, y);
              }}
            />
          ) : (
            <HeroFallback />
          )}

          <div aria-live="polite" className="pointer-events-none absolute right-[8%] top-[12%] max-w-[16rem]">
            {bubble && (
              <p className="pixel hard bg-white px-3 py-2 leading-snug" style={{ animation: "bob 2s ease-in-out infinite" }}>
                {bubble}
              </p>
            )}
          </div>

          <RetroWindow title="status.txt" icon="doc" className="h-fade absolute bottom-6 right-[var(--gutter)] hidden w-[17rem] rotate-[1.5deg] xl:flex" bodyClassName="p-3 font-mono text-[12px] leading-6">
            <p>&gt; building: Vensora (pre-beta)</p>
            <p>&gt; also: Wonderfoundry, Manan</p>
            <p className="caret">&gt; open to: SWE · full-stack · data · AI</p>
          </RetroWindow>

          {/* keyboard-accessible versions of the canvas interactions */}
          <div className="h-fade absolute left-[var(--gutter)] top-3 flex flex-wrap gap-2 lg:left-4 lg:top-6">
            <button type="button" className="pixel hard-sm bg-white px-2 py-1 hover:bg-marigold" onClick={() => scene.current?.trigger("bot")}>
              wave at Bit
            </button>
            <button
              type="button"
              aria-pressed={pixel}
              className={`pixel hard-sm px-2 py-1 ${pixel ? "bg-ink text-ivory" : "bg-white hover:bg-marigold"}`}
              onClick={() => setPixel((v) => !v)}
            >
              8-bit mode
            </button>
          </div>
          <Sparkle className="h-fade absolute bottom-[18%] left-[8%] hidden h-6 w-6 lg:block" color="#f2a93b" />
        </div>
      </div>
    </section>
  );
}

/** No-WebGL fallback: the mascot as flat pixel art. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        <PixelIcon name="bot" size={180} className="sticker" title="Bit, the workbench robot" />
        <PixelIcon name="star" size={48} className="absolute -right-10 -top-6" />
      </div>
    </div>
  );
}
