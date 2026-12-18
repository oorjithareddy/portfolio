"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/components/SmoothScroll";
import { prefersReducedMotion } from "@/lib/hooks";

/**
 * Page transitions — owned entirely by GSAP.
 *
 * Two kinds:
 *  1. Pixel dissolve: coloured blocks cover the page with an "opening…" window,
 *     the route changes underneath, then the slide exits upward.
 *     This is the presentation-deck "next slide" transition.
 *  2. Morph: a shared element (a project cover) is cloned, the route changes,
 *     and the clone flies to the matching <MorphTarget> on the new page
 *     before handing over to it — a FLIP shared-element transition.
 */

type NavigateOptions = { label?: string; morph?: { id: string; el: HTMLElement } };
type Ctx = {
  navigate: (href: string, opts?: NavigateOptions) => void;
  registerTarget: (id: string, el: HTMLElement) => boolean;
  busy: boolean;
};

const TransitionContext = createContext<Ctx | null>(null);
export const useTransition = () => {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransition outside provider");
  return ctx;
};

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const curtainLabel = useRef<HTMLSpanElement>(null);
  const pendingRoute = useRef<{ href: string; resolve: () => void } | null>(null);
  const pendingMorph = useRef<{ id: string; clone: HTMLElement; done: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  // Resolve a pending navigation once the new pathname has rendered.
  useEffect(() => {
    const p = pendingRoute.current;
    if (p && pathname === p.href.split(/[?#]/)[0]) {
      pendingRoute.current = null;
      requestAnimationFrame(() => requestAnimationFrame(p.resolve));
    }
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  const pushAndWait = useCallback(
    (href: string) =>
      new Promise<void>((resolve) => {
        pendingRoute.current = { href, resolve };
        router.push(href, { scroll: true });
        // Safety: never hang if the path does not change (e.g. same-path hash).
        setTimeout(() => {
          if (pendingRoute.current?.resolve === resolve) {
            pendingRoute.current = null;
            resolve();
          }
        }, 2500);
      }),
    [router]
  );

  const registerTarget = useCallback((id: string, el: HTMLElement) => {
    const m = pendingMorph.current;
    if (!m || m.id !== id || m.done) return false;
    m.done = true;
    const to = el.getBoundingClientRect();
    gsap.set(el, { opacity: 0 });
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(el, { opacity: 1 });
        gsap.to(m.clone, { opacity: 0, duration: 0.35, onComplete: () => m.clone.remove() });
        pendingMorph.current = null;
        setBusy(false);
      },
    });
    tl.to(m.clone, {
      left: to.left,
      top: to.top,
      width: to.width,
      height: to.height,
      borderRadius: 0,
      duration: 1.05,
      ease: "expo.inOut",
    });
    return true;
  }, []);

  const navigate = useCallback(
    async (href: string, opts: NavigateOptions = {}) => {
      if (busy) return;
      const target = href.split(/[?#]/)[0];
      if (target === pathname) {
        const l = getLenis();
        if (l) l.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      setBusy(true);

      // ── Morph ──
      if (opts.morph) {
        const src = opts.morph.el;
        const r = src.getBoundingClientRect();
        const clone = src.cloneNode(true) as HTMLElement;
        clone.removeAttribute("id");
        clone.setAttribute("aria-hidden", "true");
        Object.assign(clone.style, {
          position: "fixed",
          left: `${r.left}px`,
          top: `${r.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          margin: "0",
          zIndex: "90",
          pointerEvents: "none",
          transform: "none",
        });
        document.body.appendChild(clone);
        pendingMorph.current = { id: opts.morph.id, clone, done: false };
        gsap.to("main", { opacity: 0, duration: 0.35, ease: "power2.out" });
        await pushAndWait(href);
        gsap.fromTo("main", { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.25, ease: "power2.out" });
        // If no matching target mounted, fade the clone away gracefully.
        setTimeout(() => {
          const m = pendingMorph.current;
          if (m && !m.done) {
            gsap.to(m.clone, { opacity: 0, duration: 0.4, onComplete: () => m.clone.remove() });
            pendingMorph.current = null;
            setBusy(false);
          }
        }, 900);
        return;
      }

      // ── Pixel dissolve ──
      const c = curtain.current!;
      const cells = c.querySelectorAll(".px-cell");
      if (curtainLabel.current) curtainLabel.current.textContent = (opts.label ?? "page").toLowerCase();
      await gsap
        .timeline()
        .set(c, { visibility: "visible" })
        .fromTo(cells, { scale: 0 }, { scale: 1.02, duration: 0.22, ease: "power1.out", stagger: { amount: 0.42, from: "random" } })
        .fromTo(".px-win", { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.6, autoAlpha: 0 }, { xPercent: -50, yPercent: -50, scale: 1, autoAlpha: 1, duration: 0.3, ease: "back.out(2)" }, "-=0.2")
        .fromTo(".px-bar", { scaleX: 0 }, { scaleX: 0.7, duration: 0.3, ease: "power1.out" }, "<")
        .then();
      await pushAndWait(href);
      await gsap
        .timeline()
        .to(".px-bar", { scaleX: 1, duration: 0.15 })
        .to(".px-win", { scale: 0.8, autoAlpha: 0, duration: 0.2 })
        .to(cells, { scale: 0, duration: 0.22, ease: "power1.in", stagger: { amount: 0.42, from: "random" } }, "-=0.1")
        .set(c, { visibility: "hidden" })
        .then();
      setBusy(false);
    },
    [busy, pathname, pushAndWait, router]
  );

  return (
    <TransitionContext.Provider value={{ navigate, registerTarget, busy }}>
      {children}
      <div ref={curtain} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] grid grid-cols-8 grid-rows-6 overflow-hidden" style={{ visibility: "hidden" }}>
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} className="px-cell block" style={{ background: ["#e4572e", "#f2a93b", "#1f6f6e", "#21402f", "#b9a6f2", "#1f1e1a"][(i * 7 + (i >> 3)) % 6], transform: "scale(0)" }} />
        ))}
        <div className="px-win hard absolute left-1/2 top-1/2 w-[min(20rem,80vw)] bg-[#fffaf0]" style={{ transform: "translate(-50%,-50%)" }}>
          <div className="border-b-2 border-ink bg-[#b9a6f2] px-3 py-1.5"><span className="pixel">opening…</span></div>
          <div className="p-4">
            <p className="pixel text-base">
              <span ref={curtainLabel} />
              .exe
            </p>
            <div className="mt-3 h-4 border-2 border-ink bg-white p-[2px]">
              <div className="px-bar h-full origin-left bg-teal" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 8px, #fffaf0 8px 10px)" }} />
            </div>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
