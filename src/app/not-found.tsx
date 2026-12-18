import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow } from "@/components/ui/Retro";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center px-[var(--gutter)] pt-[var(--header-h)]">
      <RetroWindow title="error.exe" icon="bot" bar="#e4572e" className="w-full max-w-xl" bodyClassName="p-6 sm:p-8">
        <div className="flex items-start gap-5">
          <PixelIcon name="bot" size={72} className="bob shrink-0" title="Bit looks confused" />
          <div>
            <p className="pixel text-burgundy">Error 404 · file not found</p>
            <h1 className="display mt-2 text-[clamp(2.4rem,6vw,4rem)]">Bit can&rsquo;t find that page.</h1>
            <p className="mt-3 text-graphite">It may have moved, or the link may be mistyped.</p>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <TransitionLink href="/" label="Home" className="btn">Home</TransitionLink>
          <TransitionLink href="/work" label="Work" className="btn btn-primary">See the projects</TransitionLink>
        </div>
      </RetroWindow>
    </div>
  );
}
