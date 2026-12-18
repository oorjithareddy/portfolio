"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/components/SmoothScroll";
import { prefersReducedMotion } from "@/lib/hooks";
import PixelIcon, { type IconName } from "./PixelIcon";

type Mode = "open" | "min" | "max" | "closed";

/**
 * A retro OS window whose three title-bar buttons really work:
 *  red    → close (leaves a small "reopen" tab in its place, so nothing is lost)
 *  yellow → minimise to the title bar (click again to restore)
 *  green  → maximise to full screen (Esc, green or red to restore)
 * Pass `onClose` to make red do something else (e.g. close a menu).
 */
export function RetroWindow({
  title,
  icon,
  tone = "#fffaf0",
  bar = "#b9a6f2",
  children,
  className = "",
  bodyClassName = "",
  as: Tag = "div",
  onClose,
  controls = true,
}: {
  title: string;
  icon?: IconName;
  tone?: string;
  bar?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  as?: "div" | "section" | "article" | "aside" | "figure";
  onClose?: () => void;
  controls?: boolean;
}) {
  const [mode, setMode] = useState<Mode>("open");
  const bodyId = useId();
  const winRef = useRef<HTMLElement>(null);
  const reopenRef = useRef<HTMLButtonElement>(null);

  // full-screen: lock scroll, Esc to restore
  useEffect(() => {
    if (mode !== "max") return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMode("open");
    window.addEventListener("keydown", onKey);
    if (!prefersReducedMotion() && winRef.current) gsap.fromTo(winRef.current, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.6)" });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };
  }, [mode]);

  useEffect(() => {
    if (mode === "closed") reopenRef.current?.focus({ preventScroll: true });
  }, [mode]);

  const close = () => {
    if (onClose) return onClose();
    const el = winRef.current;
    if (!el || prefersReducedMotion()) return setMode("closed");
    gsap.to(el, { scale: 0.85, opacity: 0, duration: 0.22, ease: "power2.in", onComplete: () => setMode("closed") });
  };

  if (mode === "closed")
    return (
      <button
        ref={reopenRef}
        type="button"
        onClick={() => setMode("open")}
        className={`pixel hard-sm inline-flex items-center gap-2 bg-[#fffaf0] px-3 py-2 hover:bg-marigold ${className.includes("absolute") ? className : ""}`}
        aria-label={`Reopen window ${title}`}
      >
        {icon && <PixelIcon name={icon} size={14} />}
        {title}
        <span aria-hidden="true">↺</span>
      </button>
    );

  const max = mode === "max";
  const win = (
    <Tag
      ref={winRef as never}
      className={
        max
          ? "hard fixed inset-3 z-[90] flex flex-col overflow-hidden sm:inset-8"
          : `hard flex flex-col ${className}`
      }
      style={{ background: tone }}
      role={max ? "dialog" : undefined}
      aria-modal={max ? true : undefined}
      aria-label={max ? title : undefined}
    >
      <div className="flex items-center gap-2 border-b-2 border-ink px-2.5 py-1.5" style={{ background: bar }}>
        {icon && <PixelIcon name={icon} size={16} />}
        <span className="pixel truncate">{title}</span>
        {controls && (
          <span className="ml-auto flex gap-1.5">
            <button
              type="button"
              onClick={() => setMode(mode === "min" ? "open" : "min")}
              aria-label={mode === "min" ? `Restore ${title}` : `Minimise ${title}`}
              aria-expanded={mode !== "min"}
              aria-controls={bodyId}
              title={mode === "min" ? "Restore" : "Minimise"}
              className="grid h-4 w-4 place-items-center border-[1.5px] border-ink bg-marigold text-[9px] leading-none hover:brightness-110"
            >
              <span aria-hidden="true">{mode === "min" ? "+" : "–"}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode(max ? "open" : "max")}
              aria-label={max ? `Restore ${title}` : `Maximise ${title}`}
              title={max ? "Restore" : "Maximise"}
              className="grid h-4 w-4 place-items-center border-[1.5px] border-ink bg-[#7fb8a4] text-[9px] leading-none hover:brightness-110"
            >
              <span aria-hidden="true">{max ? "▫" : "□"}</span>
            </button>
            <button
              type="button"
              onClick={max && !onClose ? () => setMode("open") : close}
              aria-label={`Close ${title}`}
              title="Close"
              className="grid h-4 w-4 place-items-center border-[1.5px] border-ink bg-tomato text-[9px] leading-none hover:brightness-110"
            >
              <span aria-hidden="true">×</span>
            </button>
          </span>
        )}
      </div>
      <div id={bodyId} hidden={mode === "min"} className={`min-w-0 flex-1 ${max ? "overflow-auto" : ""} ${bodyClassName}`}>
        {children}
      </div>
    </Tag>
  );

  if (max)
    return (
      <>
        {/* keep the page layout stable while the window is lifted out */}
        <div className={className} style={{ visibility: "hidden" }} aria-hidden="true" />
        {createPortal(
          <>
            <div className="fixed inset-0 z-[89] bg-ink/40" onClick={() => setMode("open")} aria-hidden="true" />
            {win}
          </>,
          document.body
        )}
      </>
    );
  return win;
}
