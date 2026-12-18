import type { ReactNode } from "react";
import PixelIcon, { type IconName } from "./PixelIcon";

/** A retro OS window: title bar with pixel icon + three buttons, hard ink border. */
export function RetroWindow({
  title,
  icon,
  tone = "#fffaf0",
  bar = "#b9a6f2",
  children,
  className = "",
  bodyClassName = "",
  as: Tag = "div",
}: {
  title: string;
  icon?: IconName;
  tone?: string;
  bar?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  as?: "div" | "section" | "article" | "aside" | "figure";
}) {
  return (
    <Tag className={`hard flex flex-col ${className}`} style={{ background: tone }}>
      <div className="flex items-center gap-2 border-b-2 border-ink px-2.5 py-1.5" style={{ background: bar }}>
        {icon && <PixelIcon name={icon} size={16} />}
        <span className="pixel truncate">{title}</span>
        <span className="ml-auto flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 border-[1.5px] border-ink bg-marigold" />
          <span className="h-3 w-3 border-[1.5px] border-ink bg-[#7fb8a4]" />
          <span className="h-3 w-3 border-[1.5px] border-ink bg-tomato" />
        </span>
      </div>
      <div className={`min-w-0 flex-1 ${bodyClassName}`}>{children}</div>
    </Tag>
  );
}

/** A CSS toy brick with studs. `w` is the stud count. */
export function Brick({
  label,
  color,
  w = 2,
  className = "",
  textColor,
}: {
  label?: string;
  color: string;
  w?: number;
  className?: string;
  textColor?: string;
}) {
  return (
    <span
      className={`brick relative inline-flex items-center justify-center border-2 border-ink px-3.5 pb-2 pt-2.5 text-[0.95rem] font-medium ${className}`}
      style={{ background: color, color: textColor ?? "#1f1e1a", minWidth: `${w * 1.6}rem`, boxShadow: "inset 0 -5px 0 rgb(0 0 0 / .14), 2px 2px 0 #1f1e1a" }}
    >
      <span className="absolute -top-[9px] left-0 right-0 flex justify-evenly" aria-hidden="true">
        {Array.from({ length: w }, (_, i) => (
          <span key={i} className="h-[8px] w-[15px] rounded-t-[3px] border-2 border-b-0 border-ink" style={{ background: color }} />
        ))}
      </span>
      {label}
    </span>
  );
}

/** Small "sticky note" / tag in pixel type. */
export function Tag({ children, color = "#f2a93b", className = "" }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span className={`pixel hard-sm inline-flex items-center gap-1.5 px-2 py-1 ${className}`} style={{ background: color }}>
      {children}
    </span>
  );
}

/** Binder clip drawn in SVG. */
export function Clip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden="true">
      <path d="M14 28 C14 8, 46 8, 46 28" fill="none" stroke="#1f1e1a" strokeWidth="4" />
      <path d="M20 30 C20 14, 40 14, 40 30" fill="none" stroke="#5b5a52" strokeWidth="3" />
      <rect x="6" y="28" width="48" height="34" rx="3" fill="#1f1e1a" />
      <rect x="10" y="32" width="40" height="5" fill="#3b3a34" />
    </svg>
  );
}

/** Wavy hand-drawn underline. */
export function Squiggle({ className = "", color = "#e4572e" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M2 8 C 20 1, 30 13, 50 7 S 80 1, 100 7 S 130 13, 150 7 S 180 1, 198 7" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Four-point sparkle (ref-1-style star bullet, our own drawing). */
export function Sparkle({ className = "", color = "#e4572e" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill={color} />
    </svg>
  );
}
