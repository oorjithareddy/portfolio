"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { nav } from "@/lib/site";
import { profile } from "@/content/profile";
import { useTransition } from "@/components/transition/TransitionProvider";
import { prefersReducedMotion } from "@/lib/hooks";
import { getLenis } from "@/components/SmoothScroll";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow } from "@/components/ui/Retro";

/**
 * "Start" menu. A retro window springs out of the Start button and its
 * program icons pop in one by one (GSAP). Focus is trapped, Esc closes,
 * the page behind is made inert.
 */
export default function Menu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { navigate } = useTransition();
  const panel = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    if (open) {
      getLenis()?.stop();
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
      el.style.visibility = "visible";
      if (!prefersReducedMotion()) {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        gsap.fromTo(win.current, { scale: 0.2, opacity: 0, transformOrigin: "100% 0%" }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" });
        gsap.fromTo(el.querySelectorAll(".m-item"), { y: 20, scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, stagger: 0.05, delay: 0.15, ease: "back.out(2)" });
      } else el.style.opacity = "1";
      requestAnimationFrame(() => el.querySelector<HTMLElement>("a")?.focus());
    } else {
      getLenis()?.start();
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      if (prefersReducedMotion()) el.style.visibility = "hidden";
      else gsap.to(el, { opacity: 0, duration: 0.2, onComplete: () => void (el.style.visibility = "hidden") });
    }
  }, [open, mounted]);

  useEffect(() => {
    const id = setTimeout(close, 500);
    return () => clearTimeout(id);
  }, [pathname, close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = [...Array.from(panel.current.querySelectorAll<HTMLElement>("a,button")), button.current!];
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

  const go = (href: string, label: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (href === pathname) return setOpen(false);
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
        className="pixel hard-sm relative z-[71] flex items-center gap-2 bg-marigold px-3 py-2 active:translate-x-[1px] active:translate-y-[1px]"
      >
        <PixelIcon name={open ? "arrow" : "star"} size={14} />
        {open ? "close" : "start"}
      </button>

      {mounted &&
        createPortal(
          <div
            id="site-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="graph fixed inset-0 z-[65] overflow-y-auto pb-10 pt-[calc(var(--header-h)+1.25rem)]"
            style={{ visibility: "hidden", opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div ref={win} className="mx-[var(--gutter)]">
              <RetroWindow title="C:\OORJITHA\PROGRAMS" icon="folder" bar="#b9a6f2" onClose={close}>
                <nav aria-label="Main">
                  <ul className="grid grid-cols-3 gap-x-2 gap-y-5 p-5 sm:grid-cols-4">
                    {nav.map((n) => {
                      const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                      return (
                        <li key={n.href} className="m-item">
                          <a
                            href={n.href}
                            onClick={go(n.href, n.label)}
                            aria-current={active ? "page" : undefined}
                            className="group flex flex-col items-center gap-2 p-1 text-center"
                          >
                            <span
                              className={`grid h-16 w-16 place-items-center border-2 transition-transform duration-200 group-hover:-translate-y-1 ${
                                active ? "border-ink bg-marigold" : "border-transparent"
                              }`}
                            >
                              <PixelIcon name={n.icon} size={44} />
                            </span>
                            <span className={`text-sm font-medium ${active ? "underline decoration-2 underline-offset-4" : ""}`}>{n.label}</span>
                            <span className="pixel text-[10px] text-graphite">{n.file}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <div className="flex flex-wrap gap-x-5 gap-y-2 border-t-2 border-ink px-5 py-3 text-sm">
                  <a className="link-u" href={`mailto:${profile.email}`}>{profile.email}</a>
                  <a className="link-u" href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a className="link-u" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
              </RetroWindow>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
