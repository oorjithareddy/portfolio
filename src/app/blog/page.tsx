import type { Metadata } from "next";
import { getPosts, formatDate } from "@/lib/blog";
import { getProject } from "@/content/projects";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow, Tag } from "@/components/ui/Retro";

export const metadata: Metadata = {
  title: "Weekly log",
  description: "A weekly engineering log: what I'm building, what shipped, what I learned and what's next.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function Blog() {
  const posts = getPosts();
  const [latest, ...older] = posts;
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="LOG">Blog</Plate>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <MaskHeading as="h1" className="display text-[clamp(3rem,9vw,9rem)]" lines={[<>Weekly <span key="l" className="display-italic text-teal">log</span></>]} />
        <div className="max-w-sm pb-3">
          <p className="text-graphite">
            Once a week I write down what I&rsquo;m building, what shipped, what broke, what I learned and what&rsquo;s next.
          </p>
          <a href="/blog/rss.xml" className="pixel mt-3 inline-flex items-center gap-1.5 text-burgundy hover:underline">
            <PixelIcon name="star" size={12} /> rss feed
          </a>
        </div>
      </div>

      {!latest ? (
        <RetroWindow title="weekly.log" icon="notebook" bar="#f2a93b" className="mt-14 max-w-xl" bodyClassName="p-6">
          <p className="pixel">No entries yet.</p>
          <p className="mt-2 text-graphite">The first weekly entry is on its way.</p>
        </RetroWindow>
      ) : (
        <>
          <Reveal className="mt-14">
            <RetroWindow title="this_week.log" icon="notebook" bar="#f2a93b" as="article">
              <TransitionLink href={`/blog/${latest.slug}`} label={latest.week} className="group grid gap-8 p-6 sm:p-9 lg:grid-cols-[14rem_1fr]">
                <div className="hard grid aspect-square place-items-center bg-marigold text-center">
                  <div>
                    <p className="pixel">week</p>
                    <p className="display text-[5.5rem] leading-none">{latest.week.split("-W")[1]}</p>
                    <p className="pixel">{latest.week.split("-W")[0]}</p>
                  </div>
                </div>
                <div>
                  <p className="pixel flex flex-wrap items-center gap-3 text-graphite">
                    {latest.draft && <Tag color="#f2a93b">draft</Tag>}
                    <span>{latest.weekRange}</span>
                    <span>· {latest.readingMinutes} min read</span>
                  </p>
                  <h2 className="display mt-3 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1] group-hover:text-teal">{latest.title}</h2>
                  <p className="mt-4 max-w-2xl leading-relaxed">{latest.summary}</p>
                  {latest.headings.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Sections">
                      {latest.headings.map((h) => (
                        <li key={h.id} className="chip text-xs">{h.text}</li>
                      ))}
                    </ul>
                  )}
                  <p className="pixel mt-6 flex items-center gap-1.5">read this week <PixelIcon name="arrow" size={12} className="transition-transform group-hover:translate-x-1" /></p>
                </div>
              </TransitionLink>
            </RetroWindow>
          </Reveal>

          {older.length > 0 && (
            <section className="mt-[10vh]" aria-labelledby="archive">
              <h2 id="archive" className="display text-[clamp(2rem,4vw,3.4rem)]">Earlier weeks</h2>
              <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {older.map((p, i) => (
                  <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06}>
                    <TransitionLink
                      href={`/blog/${p.slug}`}
                      label={p.week}
                      className="sheet group relative block h-full p-6 transition-transform duration-300 hover:-translate-y-1"
                      style={{ rotate: `${[-1, 0.8, -0.4][i % 3]}deg` }}
                    >
                      <span className="tape -top-3 left-6 rotate-[-4deg]" aria-hidden="true" />
                      <p className="pixel text-burgundy">
                        {p.week} {p.draft && "· draft"}
                      </p>
                      <h3 className="display mt-2 text-2xl leading-tight group-hover:text-teal">{p.title}</h3>
                      <p className="mt-3 text-sm text-graphite">{p.summary}</p>
                      <p className="pixel mt-4 text-[11px] text-graphite">{formatDate(p.date)}</p>
                    </TransitionLink>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          {latest.projects.length > 0 && (
            <p className="mt-12 text-sm text-graphite">
              Recently in the log:{" "}
              {[...new Set(posts.flatMap((p) => p.projects))].map((s, i, a) => {
                const pr = getProject(s);
                return pr ? (
                  <span key={s}>
                    <TransitionLink href={`/work/${s}`} label={pr.title} className="link-u text-ink">{pr.title}</TransitionLink>
                    {i < a.length - 1 ? ", " : ""}
                  </span>
                ) : null;
              })}
            </p>
          )}
        </>
      )}
    </div>
  );
}
