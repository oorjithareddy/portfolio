"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { nav } from "@/lib/site";
import TransitionLink from "./transition/TransitionLink";
import PixelIcon from "./ui/PixelIcon";

export default function Footer() {
  const pathname = usePathname();
  return (
    <footer className="on-dark relative border-t-2 border-ink bg-forest px-[var(--gutter)] pb-8 pt-16 text-ivory">
      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="flex items-start gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center border-2 border-ivory bg-marigold">
            <PixelIcon name="bot" size={44} />
          </span>
          <div>
            <p className="display text-[clamp(1.8rem,3vw,2.6rem)]">
              {pathname === "/contact" ? "Thanks for stopping by." : "Thanks for visiting the workbench."}
            </p>
            <p className="mt-2 text-ivory/75">Built by hand with Next.js, Three.js and GSAP. Press “P” on the home page for 8-bit mode.</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="pixel mb-3 text-marigold">pages</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <TransitionLink className="link-u" href={n.href} label={n.label}>{n.label}</TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="pixel mb-3 text-marigold">elsewhere</p>
          <ul className="space-y-2 text-sm">
            <li><a className="link-u" href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a className="link-u" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            <li><a className="link-u" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-ivory/20 pt-6 text-ivory/60">
        <span className="pixel">© {new Date().getFullYear()} {profile.name}</span>
        <span className="pixel">no cookies · no tracking</span>
      </div>
    </footer>
  );
}
