"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { toolkit } from "@/content/profile";
import { Brick, Tag } from "@/components/ui/Retro";
import PixelIcon from "@/components/ui/PixelIcon";

/**
 * The toolkit as a brick wall. Each row is one area; when it scrolls into view
 * its bricks fall from above, tumble, and snap into place (GSAP + ScrollTrigger).
 * Without JS or with reduced motion the wall is simply already built.
 */
export default function Toolkit() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".tk-row").forEach((row) => {
        const bricks = row.querySelectorAll(".brick");
        gsap.from(bricks, {
          y: () => -window.innerHeight * 0.45,
          rotate: () => gsap.utils.random(-40, 40),
          opacity: 0,
          duration: 0.9,
          ease: "bounce.out",
          stagger: { each: 0.06, from: "random" },
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
        gsap.from(row.querySelector(".tk-label"), {
          x: -30,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  const total = toolkit.reduce((a, t) => a + t.tools.length, 0);

  return (
    <section ref={root} aria-labelledby="tk-title" className="on-dark relative overflow-hidden bg-forest px-[var(--gutter)] py-[14vh] text-ivory">
      <div className="drafting-dark absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Tag color="#f2a93b" className="text-ink">
              <PixelIcon name="gear" size={14} /> inventory.sys
            </Tag>
            <h2 id="tk-title" className="display mt-5 text-[clamp(2.8rem,7vw,6.5rem)]">
              The toolkit
            </h2>
          </div>
          <p className="max-w-sm text-ivory/80">
            {total} tools I work with, sorted the way I think about them. No percentages, just the parts I reach for.
          </p>
        </div>

        <ul className="mt-14 space-y-8">
          {toolkit.map((t) => (
            <li key={t.area} className="tk-row grid gap-x-8 gap-y-4 md:grid-cols-[13rem_1fr] md:items-end">
              <p className="tk-label pixel text-marigold">{t.area}</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-5 border-b-[6px] border-[#2f5a42] pb-1" aria-label={t.area}>
                {t.tools.map((tool, i) => (
                  <li key={tool}>
                    <Brick label={tool} color={t.color} w={tool.length > 9 ? 4 : tool.length > 5 ? 3 : 2} className={i % 3 === 1 ? "translate-y-px" : ""} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
