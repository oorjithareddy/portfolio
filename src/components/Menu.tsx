"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { nav } from "@/lib/site";
import { profile } from "@/content/profile";
import { useTransition } from "@/components/transition/TransitionProvider";
import TransitionLink from "@/components/transition/TransitionLink";
import { prefersReducedMotion } from "@/lib/hooks";
import { getLenis } from "@/components/SmoothScroll";

/**
 * Full-screen kinetic menu.
 * Motion is GSAP: shutters drop, then each line of type rises out of a mask.
 * Hovering a line pushes an SVG turbulence displacement through the glyphs,
 * which is cheaper than a second WebGL context and degrades to plain text.
 */
export default function Menu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { navigate } = useTransition();
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const filterId = useId().replace(/:/g, "");
  const turb = useRef<SVGFETurbulenceElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Build timeline once the portal exists.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { visibility: "visible" })
        .fromTo(".shutter", { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", duration: 0.7, stagger: 0.07, ease: "expo.inOut" })
        .fromTo(".m-line", { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.05, ease: "expo.out" }, "-=0.3")
        .fromTo(".m-meta", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04 }, "-=0.7");
    }, el);
    return () => ctx.revert();
  }, [mounted]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    if (open) {
      getLenis()?.stop();
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
      if (prefersReducedMotion()) t.progress(1);
      else t.timeScale(1).play();
      requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("a")?.focus());
    } else {
      getLenis()?.start();
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      if (prefersReducedMotion()) t.progress(0);
      else t.timeScale(1.6).reverse();
    }
  }, [open]);

  // Close on route change.
  useEffect(() => {
    const id = setTimeout(close, 650);
    return () => clearTimeout(id);
  }, [pathname, close]);

  // Esc + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a,button")).concat(button.current!);
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Distortion pulse on hover
  useEffect(() => {
    if (hovered === null || prefersReducedMotion() || !disp.current || !turb.current) return;
    const state = { s: 38, f: 0.02 };
    const tw = gsap.to(state, {
      s: 0,
      f: 0.004,
      duration: 0.9,
      ease: "expo.out",
      onUpdate: () => {
        disp.current?.setAttribute("scale", state.s.toFixed(2));
        turb.current?.setAttribute("baseFrequency", `${state.f.toFixed(4)} ${(state.f * 2.4).toFixed(4)}`);
      },
    });
    return () => {
      tw.kill();
    };
  }, [hovered]);

  const go = (href: string, label: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (href === pathname) {
      setOpen(false);
      return;
    }
    navigate(href, { label });
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="site-menu"
        className={`group relative z-[70] flex items-center gap-3 py-2 ${open ? "text-ivory" : ""}`}
      >
        <span className="label">{open ? "Close" : "Menu"}</span>
        <span className="relative block h-3 w-7" aria-hidden="true">
          <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-[20deg]" : "group-hover:-translate-x-1"}`} />
          <span className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-[20deg]" : "group-hover:translate-x-1"}`} />
        </span>
      </button>

      {mounted && createPortal(<>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.004 0.01" numOctaves={2} seed={4} />
          <feDisplacementMap ref={disp} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div
        id="site-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="on-dark fixed inset-0 z-[60] text-ivory"
        style={{ visibility: "hidden" }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="absolute inset-0 flex" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`shutter h-full flex-1 ${i % 2 ? "bg-[#181a17]" : "bg-ink"}`} />
          ))}
        </div>
        <div className="drafting-dark absolute inset-0 opacity-70" aria-hidden="true" />

        <nav className="relative flex h-full flex-col justify-between px-[var(--gutter)] pb-8 pt-[calc(var(--header-h)+3vh)]">
          <ol className="flex flex-col" onMouseLeave={() => setHovered(null)}>
            {nav.map((item, i) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const dim = hovered !== null && hovered !== i;
              return (
                <li key={item.href} className="border-b border-ivory/10">
                  <a
                    href={item.href}
                    onClick={go(item.href, item.label)}
                    onMouseEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    aria-current={active ? "page" : undefined}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-[0.6vh] md:grid-cols-[4rem_1fr_auto]"
                  >
                    <span className="m-meta label text-sand">{String(i).padStart(2, "0")}</span>
                    <span className="line-mask">
                      <span
                        className={`m-line display text-[clamp(2.6rem,8.4vh,7.5rem)] transition-[color,opacity] duration-500 ${dim ? "opacity-30" : ""} ${active ? "display-italic text-sand" : ""}`}
                        style={hovered === i ? { filter: `url(#${filterId})` } : undefined}
                      >
                        {item.label}
                      </span>
                    </span>
                    <span className="m-meta label hidden text-ivory/60 sm:block">{item.note}</span>
                  </a>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <a className="m-meta link-u w-fit" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="m-meta link-u w-fit" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="m-meta link-u w-fit" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </nav>
      </div>
      </>, document.body)}
    </>
  );
}

export function HeaderBrand() {
  return (
    <TransitionLink href="/" label="Index" className="flex items-baseline gap-2" aria-label="Oorjitha Bhimavarapu, home">
      <span className="display-italic text-2xl leading-none">Oorjitha</span>
      <span className="label hidden opacity-70 sm:inline">B. — engineer</span>
    </TransitionLink>
  );
}
