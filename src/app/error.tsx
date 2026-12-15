"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[80svh] flex-col justify-end px-[var(--gutter)] pb-[12vh]">
      <p className="label text-burgundy">Something went wrong</p>
      <h1 className="display mt-4 text-[clamp(3rem,10vw,9rem)]">A loose wire.</h1>
      <button type="button" onClick={reset} className="label link-u mt-8 w-fit text-burgundy">
        Try again →
      </button>
    </div>
  );
}
