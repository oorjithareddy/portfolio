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
 *  1. Curtain: an ink "slide" carrying the destination title wipes across,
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

      // ── Curtain ──
      const c = curtain.current!;
      if (curtainLabel.current) curtainLabel.current.textContent = opts.label ?? "";
      const tl = gsap.timeline();
      tl.set(c, { visibility: "visible", yPercent: 100 })
        .to(c, { yPercent: 0, duration: 0.6, ease: "expo.inOut" })
        .fromTo(curtainLabel.current, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "expo.out" }, "-=0.25");
      await tl.then();
      await pushAndWait(href);
      await gsap
        .timeline()
        .to(curtainLabel.current, { yPercent: -110, duration: 0.4, ease: "expo.in" })
        .to(c, { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, "-=0.1")
        .set(c, { visibility: "hidden" })
        .then();
      setBusy(false);
    },
    [busy, pathname, pushAndWait, router]
  );

  return (
    <TransitionContext.Provider value={{ navigate, registerTarget, busy }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="on-dark drafting-dark pointer-events-none fixed inset-0 z-[95] flex items-end bg-ink px-[var(--gutter)] pb-[8vh] text-ivory"
        style={{ visibility: "hidden" }}
      >
        <span className="line-mask">
          <span ref={curtainLabel} className="display block text-[clamp(3.5rem,13vw,13rem)]" />
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
