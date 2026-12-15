import Menu, { HeaderBrand } from "./Menu";
import TransitionLink from "./transition/TransitionLink";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-[70] flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)] text-ivory mix-blend-difference">
      <a href="#main" className="sr-only-focusable label absolute left-2 top-2 bg-ink px-3 py-2 text-ivory">
        Skip to content
      </a>
      <HeaderBrand />
      <div className="flex items-center gap-8">
        <nav aria-label="Quick links" className="hidden items-center gap-6 md:flex">
          <TransitionLink href="/work" label="Work" className="label link-u">Work</TransitionLink>
          <TransitionLink href="/resume" label="Resume" className="label link-u">Resume</TransitionLink>
          <TransitionLink href="/contact" label="Contact" className="label link-u">Contact</TransitionLink>
        </nav>
        <Menu />
      </div>
    </header>
  );
}
