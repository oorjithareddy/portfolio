"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { glTier } from "@/lib/webgl";
import { useReducedMotionStore } from "@/lib/hooks";
import { INTRO_EVENT, introDone } from "@/components/Intro";
import { getLenis } from "@/components/SmoothScroll";
import { graph, panes, signals, silicon, stages } from "./shapes";
import type { ParticleScene } from "./ParticleScene";
import { profile } from "@/content/profile";

const noop = () => () => {};

/** Map scroll progress to a stage value that holds on each form. */
function progressToStage(p: number) {
  const seg = p * 3; // 0..3
  const i = Math.min(2, Math.floor(seg));
  const k = Math.min(1, Math.max(0, (seg - i - 0.3) / 0.5));
  return i + (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ParticleScene | null>(null);
  const tier = useSyncExternalStore(noop, glTier, () => "pending" as const);
  const reduced = useReducedMotionStore();
  const [stage, setStage] = useState(0);

  // ── WebGL: lazy, adaptive, paused off-screen ──
  useEffect(() => {
    const t = tier;
    const reduce = reduced;
    if (t === "none" || t === "pending" || !canvas.current) return;
    let disposed = false;
    let io: IntersectionObserver | undefined;
    let ro: ResizeObserver | undefined;

    // Defer the WebGL work until the main thread is idle, so it never competes with first paint.
    const idle = (cb: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 300);
    idle(() => import("./ParticleScene").then(({ ParticleScene }) => {
      if (disposed || !canvas.current) return;
      const pr = Math.min(window.devicePixelRatio, t === "high" ? 1.75 : 1.25);
      const s = new ParticleScene(canvas.current, { count: t === "high" ? 16000 : 8000, pixelRatio: pr, still: reduce });
      s.onSlow = () => s.setPixelRatio(1);
      scene.current = s;
      ro = new ResizeObserver(() => s.resize());
      ro.observe(canvas.current);
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? s.start() : s.stop()), { threshold: 0 });
      io.observe(canvas.current);
      gsap.fromTo(canvas.current, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" });
    }));

    const onVis = () => (document.hidden ? scene.current?.stop() : scene.current?.start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      disposed = true;
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [tier, reduced]);

  // ── Pointer ──
  useEffect(() => {
    const el = section.current!;
    const move = (e: PointerEvent) => {
      const r = canvas.current?.getBoundingClientRect();
      if (!r) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      scene.current?.setPointer(nx, ny, e.pointerType === "mouse");
    };
    const leave = () => scene.current?.setPointer(0, 0, false);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // ── Scroll-driven morph (sticky stage; GSAP only reads progress) ──
  useEffect(() => {
    if (reduced) return;
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const s = progressToStage(self.progress);
        scene.current?.setStage(s);
        setStage(Math.round(s));
      },
    });
    return () => st.kill();
  }, [reduced]);

  // ── Typographic entrance, after the intro curtain ──
  useEffect(() => {
    const el = section.current!;
    const ctx = gsap.context(() => {
      gsap.set(".h-char", { yPercent: 115 });
      gsap.set(".h-fade", { autoAlpha: 0, y: 14 });
    }, el);
    const play = () =>
      ctx.add(() => {
        gsap
          .timeline()
          .to(".h-char", { yPercent: 0, duration: 1.3, stagger: 0.025, ease: "expo.out" })
          .to(".h-fade", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "expo.out" }, "-=0.9");
      });
    if (introDone()) play();
    else window.addEventListener(INTRO_EVENT, play, { once: true });
    return () => {
      window.removeEventListener(INTRO_EVENT, play);
      ctx.revert();
    };
  }, []);

  // ── Stage caption swap ──
  const caption = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!caption.current) return;
    gsap.fromTo(caption.current.querySelectorAll(".cap"), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, stagger: 0.06 });
  }, [stage]);

  const jumpTo = (i: number) => {
    if (reduced || !section.current) {
      scene.current?.setStage(i);
      setStage(i);
      return;
    }
    const top = section.current.offsetTop;
    const span = section.current.offsetHeight - window.innerHeight;
    const y = top + span * ((i + (i === 0 ? 0 : 0.05)) / 3);
    const l = getLenis();
    if (l) l.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const first = "Oorjitha";
  const last = "Bhimavarapu";

  return (
    <section
      ref={section}
      aria-label="Introduction"
      className={`on-dark relative bg-ink text-ivory ${reduced ? "h-[100svh]" : "h-[340vh]"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="drafting-dark absolute inset-0 opacity-50" aria-hidden="true" />
        {tier !== "none" && tier !== "pending" && (
          <canvas ref={canvas} className="absolute inset-0 h-full w-full opacity-0" aria-hidden="true" />
        )}
        {tier === "none" && <HeroFallback stage={stage} />}

        {/* Corner metadata */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+1rem)] flex justify-between px-[var(--gutter)]">
          <p className="h-fade label max-w-[18rem] text-ivory/70">B.Tech Electronics &amp; Computers Engineering · Amrita Vishwa Vidyapeetham</p>
          <p className="h-fade label hidden text-right text-ivory/70 md:block">
            Portfolio · 2026
            <br />
            Open to engineering roles
          </p>
        </div>

        {/* Stage index — doubles as a control */}
        <div className="absolute left-[var(--gutter)] top-[24%] z-10 hidden md:block" ref={caption}>
          <ol className="h-fade mb-6 flex flex-col gap-1.5" aria-label="Forms">
            {stages.map((s, i) => (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-current={stage === i ? "step" : undefined}
                  className={`label flex items-center gap-3 py-0.5 transition-colors ${stage === i ? "text-sand" : "text-ivory/45 hover:text-ivory"}`}
                >
                  <span className={`block h-px transition-all duration-700 ${stage === i ? "w-10 bg-sand" : "w-4 bg-current"}`} />
                  {String(i + 1).padStart(2, "0")} {s.label}
                </button>
              </li>
            ))}
          </ol>
          <div className="max-w-[17rem] overflow-hidden" aria-live="polite">
            <p className="cap display-italic text-2xl">{stages[stage].label}</p>
            <p className="cap mt-2 text-sm leading-relaxed text-ivory/70">{stages[stage].line}</p>
          </div>
        </div>

        {/* Name */}
        <div className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-[7vh]">
          <h1 className="relative">
            <span className="sr-only">{profile.name}, engineer</span>
            <span aria-hidden="true" className="line-mask">
              <span className="display-italic block text-[clamp(3.6rem,min(11vw,19vh),12rem)] leading-[0.9]">
                {first.split("").map((c, i) => (
                  <span key={i} className="h-char inline-block">{c}</span>
                ))}
              </span>
            </span>
            <span aria-hidden="true" className="line-mask">
              <span className="display block text-[clamp(2.2rem,min(6.4vw,11vh),7rem)] leading-[1] text-ivory/85">
                {last.split("").map((c, i) => (
                  <span key={i} className="h-char inline-block">{c}</span>
                ))}
              </span>
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-ivory/15 pt-6">
            <p className="max-w-md text-[1.05rem] leading-relaxed text-ivory/80">{profile.headline}</p>
            <p className="h-fade label flex items-center gap-3 text-ivory/60">
              <span className="relative block h-8 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-sand" />
              </span>
              {reduced ? "Choose a form above" : "Scroll — four forms, one material"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Static SVG rendering of the same point clouds, for browsers without WebGL. */
function HeroFallback({ stage }: { stage: number }) {
  const sets = useMemo(() => [panes(900), graph(900), signals(900), silicon(900)], []);
  const pts = sets[stage];
  const dots = [];
  for (let i = 0; i < pts.length; i += 3) {
    const z = pts[i + 2];
    dots.push(<circle key={i} cx={pts[i] * 100} cy={-pts[i + 1] * 100} r={1.1 + (z + 1) * 0.5} opacity={0.35 + (z + 1.2) * 0.2} />);
  }
  return (
    <svg viewBox="-260 -190 520 380" className="absolute inset-0 h-full w-full text-ivory md:translate-x-[12%]" aria-hidden="true" fill="currentColor">
      {dots}
    </svg>
  );
}
