"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/content/profile";
import { prefersReducedMotion } from "@/lib/hooks";

/**
 * Closing scene: each glyph's weight and optical size respond to the cursor's
 * distance using Fraunces' variable axes. One rAF loop, only while hovered.
 */
export default function ContactStage() {
  const line = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = line.current;
    if (!el || prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>(".k"));
    let mx = -9999, my = -9999, raf = 0;
    const cur = chars.map(() => 300);
    const loop = () => {
      let moving = false;
      chars.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const target = 300 + 600 * Math.max(0, 1 - d / 260);
        cur[i] += (target - cur[i]) * 0.14;
        if (Math.abs(target - cur[i]) > 0.5) moving = true;
        c.style.fontVariationSettings = `"wght" ${cur[i].toFixed(0)}, "opsz" ${(144 - (cur[i] - 300) / 8).toFixed(0)}`;
      });
      raf = moving ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const words = ["Let’s", "build", "something", "together."];
  return (
    <>
      <h1 ref={line} className="mt-10 max-w-[12ch] text-[clamp(3.4rem,10.5vw,11rem)] leading-[0.9] tracking-[-0.03em]" aria-label="Let's build something together.">
        {words.map((w, wi) => (
          <span key={wi} className={`inline-block whitespace-nowrap pr-[0.25em] ${wi === 3 ? "text-sand" : ""}`} aria-hidden="true">
            {w.split("").map((c, i) => (
              <span key={i} className="k display-italic inline-block" style={{ fontWeight: 300 }}>
                {c}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="mt-[10vh] grid gap-10 border-t border-ivory/15 pt-8 md:grid-cols-3">
        <div>
          <p className="label text-ivory/50">Email</p>
          <a href={`mailto:${profile.email}`} className="link-u mt-3 inline-block text-[clamp(1.2rem,2vw,1.6rem)]">
            {profile.email}
          </a>
          <button type="button" onClick={copy} className="label mt-4 flex items-center gap-2 text-sand" aria-live="polite">
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? "Copied" : "Copy address"}
          </button>
        </div>
        <div>
          <p className="label text-ivory/50">LinkedIn</p>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link-u mt-3 inline-block text-[clamp(1.2rem,2vw,1.6rem)]">
            in/oorjitha-bhimavarapu ↗
          </a>
        </div>
        <div>
          <p className="label text-ivory/50">GitHub</p>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="link-u mt-3 inline-block text-[clamp(1.2rem,2vw,1.6rem)]">
            oorjithareddy ↗
          </a>
        </div>
      </div>
      <p className="mt-10 max-w-md text-sm text-ivory/60">
        Open to early-career engineering roles and technical collaborations. This site does not collect analytics or contact-form data. Email
        goes straight to my inbox.
      </p>
    </>
  );
}
