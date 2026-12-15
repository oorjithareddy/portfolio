"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";

/** Lines/blocks rise into view once, when scrolled to. */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  stagger = 0.08,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-r]");
    const items = targets.length ? targets : [el];
    const ctx = gsap.context(() => {
      gsap.from(items, {
        yPercent: targets.length ? 105 : 0,
        y: targets.length ? 0 : 40,
        autoAlpha: targets.length ? 1 : 0,
        duration: 1.2,
        delay,
        stagger,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, stagger]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Heading whose lines rise out of masks. Pass lines as an array. */
export function MaskHeading({
  lines,
  as: Tag = "h2",
  className = "",
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
}) {
  return (
    <Reveal as={Tag} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span data-r>{l}</span>
        </span>
      ))}
    </Reveal>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. */
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".w"),
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } }
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

export function Plate({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-3 ${className}`}>
      <span className="reg text-burgundy" aria-hidden="true" />
      <span>Plate {n}</span>
      <span className="h-px w-10 bg-current opacity-30" aria-hidden="true" />
      <span className="opacity-70">{children}</span>
    </div>
  );
}
