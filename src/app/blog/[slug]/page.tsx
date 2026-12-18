import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { getProject } from "@/content/projects";
import { idOf } from "@/content/identity";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { Tag } from "@/components/ui/Retro";
import { profile } from "@/content/profile";

export const dynamicParams = false;
export function generateStaticParams() {
  const posts = getPosts();
  // Next needs at least one param for a static route; a hidden placeholder 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: `${p.week}: ${p.title}`,
    description: p.summary,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article", publishedTime: p.date },
    robots: p.draft ? { index: false } : undefined,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const posts = getPosts();
  const i = posts.indexOf(post);
  const newer = posts[i - 1];
  const older = posts[i + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    description: post.summary,
    author: { "@type": "Person", name: profile.name },
  };

  return (
    <article className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+6vh)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pixel flex flex-wrap items-center gap-x-5 gap-y-2 text-graphite">
        <TransitionLink href="/blog" label="Blog" className="hover:text-ink">← weekly log</TransitionLink>
        {post.draft && <Tag color="#f2a93b">draft · not public</Tag>}
      </div>

      <header className="mt-8 grid gap-8 lg:grid-cols-[12rem_1fr] lg:items-end">
        <div className="hard grid aspect-square w-40 place-items-center bg-marigold text-center lg:w-full">
          <div>
            <p className="pixel">week</p>
            <p className="display text-[5rem] leading-none">{post.week.split("-W")[1]}</p>
            <p className="pixel">{post.week.split("-W")[0]}</p>
          </div>
        </div>
        <div>
          <p className="pixel text-burgundy">{post.weekRange} · {post.readingMinutes} min read</p>
          <h1 className="display mt-3 max-w-[22ch] text-[clamp(2.3rem,5.4vw,5rem)] leading-[0.98]">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-graphite">{post.summary}</p>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[12rem_1fr]">
        <aside className="space-y-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          {post.headings.length > 0 && (
            <nav aria-label="In this entry">
              <p className="pixel text-[11px] text-graphite">in this entry</p>
              <ol className="mt-3 space-y-2 text-sm">
                {post.headings.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`} className="link-u">{h.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
          {post.projects.length > 0 && (
            <div>
              <p className="pixel text-[11px] text-graphite">projects</p>
              <ul className="mt-3 space-y-2">
                {post.projects.map((s) => {
                  const p = getProject(s);
                  if (!p) return <li key={s} className="text-sm">{s}</li>;
                  return (
                    <li key={s}>
                      <TransitionLink href={`/work/${s}`} label={p.title} className="hard-sm flex items-center gap-2 bg-[#fffaf0] px-2.5 py-1.5 text-sm hover:bg-marigold">
                        <PixelIcon name={idOf(s).icon} size={16} /> {p.title}
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {post.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((t) => (
                <li key={t} className="chip text-xs">#{t}</li>
              ))}
            </ul>
          )}
        </aside>

        <div className="sheet relative p-6 sm:p-10">
          <span className="tape -top-3 left-10 rotate-[-4deg]" aria-hidden="true" />
          <div className="log-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <p className="pixel mt-12 border-t-2 border-dashed border-ink/25 pt-5 text-graphite">
            posted {formatDate(post.date)} · {profile.name}
          </p>
        </div>
      </div>

      <nav aria-label="More weeks" className="mt-14 grid gap-4 sm:grid-cols-2">
        {older ? (
          <TransitionLink href={`/blog/${older.slug}`} label={older.week} className="sheet group block p-5">
            <p className="pixel text-graphite">← previous week · {older.week}</p>
            <p className="display mt-1 text-xl group-hover:text-teal">{older.title}</p>
          </TransitionLink>
        ) : <span />}
        {newer && (
          <TransitionLink href={`/blog/${newer.slug}`} label={newer.week} className="sheet group block p-5 text-right">
            <p className="pixel text-graphite">next week · {newer.week} →</p>
            <p className="display mt-1 text-xl group-hover:text-teal">{newer.title}</p>
          </TransitionLink>
        )}
      </nav>
    </article>
  );
}
