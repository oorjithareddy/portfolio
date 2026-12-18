"use client";

import { usePathname } from "next/navigation";
import Menu from "./Menu";
import TransitionLink from "./transition/TransitionLink";
import PixelIcon from "./ui/PixelIcon";
import { nav } from "@/lib/site";

/** Retro menu bar: the brand, folder-tab links (desktop), and the Start menu (mobile). */
export default function Header() {
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="fixed inset-x-0 top-0 z-[70] h-[var(--header-h)] border-b-2 border-ink bg-ivory">
      <a href="#main" className="sr-only-focusable label absolute left-2 top-2 z-10 bg-ink px-3 py-2 text-ivory">
        Skip to content
      </a>
      <div className="flex h-full items-stretch justify-between gap-4 px-[var(--gutter)]">
        <TransitionLink href="/" label="Home" className="group flex items-center gap-2.5" aria-label="Oorjitha Bhimavarapu, home">
          <span className="grid h-9 w-9 place-items-center border-2 border-ink bg-marigold transition-transform duration-300 group-hover:-rotate-6">
            <PixelIcon name="bot" size={24} />
          </span>
          <span className="leading-none">
            <span className="display block text-[1.35rem]">Oorjitha</span>
            <span className="pixel block text-[10px] text-graphite">software · data · AI</span>
          </span>
        </TransitionLink>

        <nav aria-label="Main" className="hidden items-end gap-1 lg:flex">
          {nav.slice(1).map((n) => {
            const on = active(n.href);
            return (
              <TransitionLink
                key={n.href}
                href={n.href}
                label={n.label}
                aria-current={on ? "page" : undefined}
                title={n.label}
                className={`group relative -mb-[2px] flex items-center gap-2 border-2 border-b-0 border-ink px-3 pb-2.5 pt-2 xl:px-3.5 transition-[transform,background-color] duration-200 ${
                  on ? "translate-y-0 bg-marigold" : "translate-y-1.5 bg-[#fffaf0] hover:translate-y-0 hover:bg-manila"
                }`}
              >
                <PixelIcon name={n.icon} size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span className="sr-only text-sm font-medium xl:not-sr-only">{n.label}</span>
                {on && <span className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-marigold" aria-hidden="true" />}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex items-center lg:hidden">
          <Menu />
        </div>
      </div>
    </header>
  );
}
