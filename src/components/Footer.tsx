"use client";

import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import TransitionLink from "./transition/TransitionLink";

export default function Footer() {
  const onContact = usePathname() === "/contact";
  return (
    <footer className="on-dark relative bg-ink px-[var(--gutter)] pb-8 pt-20 text-ivory">
      <div className="grid gap-10 border-t border-ivory/15 pt-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          {onContact ? (
            <p className="display text-[clamp(1.8rem,3vw,2.6rem)]">Thank you for visiting.</p>
          ) : (
            <>
              <p className="display text-[clamp(2.2rem,5vw,4.5rem)]">
                Have something worth <span className="display-italic text-sand">building</span>?
              </p>
              <TransitionLink href="/contact" label="Contact" className="label link-u mt-6 inline-block text-sand">
                Start a conversation →
              </TransitionLink>
            </>
          )}
        </div>
        <ul className="space-y-2 text-sm">
          <li className="label mb-3 text-ivory/50">Elsewhere</li>
          <li><a className="link-u" href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
          <li><a className="link-u" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
          <li><a className="link-u" href={`mailto:${profile.email}`}>Email</a></li>
        </ul>
        <ul className="space-y-2 text-sm">
          <li className="label mb-3 text-ivory/50">Index</li>
          <li><TransitionLink className="link-u" href="/work" label="Work">Work</TransitionLink></li>
          <li><TransitionLink className="link-u" href="/research" label="Research">Research</TransitionLink></li>
          <li><TransitionLink className="link-u" href="/resume" label="Resume">Resume</TransitionLink></li>
        </ul>
      </div>
      <div className="mt-16 flex flex-wrap justify-between gap-4 text-ivory/50">
        <span className="label">© {new Date().getFullYear()} {profile.name}</span>
        <span className="label">Designed &amp; built by hand · Next.js · Three.js · GSAP</span>
      </div>
    </footer>
  );
}
