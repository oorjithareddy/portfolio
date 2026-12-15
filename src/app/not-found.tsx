import TransitionLink from "@/components/transition/TransitionLink";

export default function NotFound() {
  return (
    <div className="drafting flex min-h-[100svh] flex-col justify-end px-[var(--gutter)] pb-[12vh]">
      <p className="label text-burgundy">Error 404 · Exhibit not found</p>
      <h1 className="display mt-4 text-[clamp(5rem,20vw,20rem)]">
        Missing<span className="display-italic text-burgundy">.</span>
      </h1>
      <p className="mt-4 max-w-md text-graphite">This page isn&rsquo;t in the collection. It may have moved, or the link may be mistyped.</p>
      <div className="mt-8 flex gap-6">
        <TransitionLink href="/" label="Index" className="label link-u">← Home</TransitionLink>
        <TransitionLink href="/work" label="Work" className="label link-u text-burgundy">See the work →</TransitionLink>
      </div>
    </div>
  );
}
