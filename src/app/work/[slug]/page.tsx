import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import ProjectCover from "@/components/work/ProjectCover";
import ArchitectureFlow from "@/components/work/ArchitectureFlow";
import Demo from "@/components/demos/Demo";
import MorphTarget from "@/components/transition/MorphTarget";
import TransitionLink from "@/components/transition/TransitionLink";
import { MaskHeading, Reveal } from "@/components/ui/Reveal";
import { idOf } from "@/content/identity";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow, Tag } from "@/components/ui/Retro";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.kicker}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t-2 border-dashed border-ink/25 py-[9vh] md:grid-cols-[minmax(10rem,1fr)_3fr]" aria-labelledby={`s-${n}`}>
      <div>
        <p className="pixel text-burgundy">§ {n}</p>
        <h2 id={`s-${n}`} className="display mt-2 text-[clamp(1.8rem,2.6vw,2.6rem)]">
          {title}
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const id = idOf(p.slug);

  const sections: { title: string; body: React.ReactNode }[] = [];
  sections.push({
    title: "Overview",
    body: (
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="label mb-3 text-graphite">Problem</p>
          <p className="prose-ed">{p.problem}</p>
          {p.motivation && (
            <>
              <p className="label mb-3 mt-8 text-graphite">Motivation</p>
              <p className="prose-ed">{p.motivation}</p>
            </>
          )}
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label mb-3 text-graphite">Approach</p>
          <p className="prose-ed">{p.solution}</p>
        </Reveal>
      </div>
    ),
  });
  sections.push({
    title: "My contribution",
    body: (
      <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
        {p.contributions.map((c) => (
          <li key={c} className="flex gap-4 border-b border-ink/10 pb-4">
            <span className="mt-2.5 h-px w-5 shrink-0 bg-burgundy" aria-hidden="true" />
            <span>{c}</span>
          </li>
        ))}
      </ul>
    ),
  });
  sections.push({
    title: "Stack",
    body: (
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {p.stack.map((g) => (
          <div key={g.group}>
            <dt className="label text-graphite">{g.group}</dt>
            <dd className="mt-2 font-mono text-sm leading-7">{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    ),
  });
  sections.push({ title: p.architecture.title, body: <ArchitectureFlow arch={p.architecture} /> });
  if (p.demo)
    sections.push({
      title: p.demo.title,
      body: (
        <div>
          <p className="mb-6"><Tag color="#9cc7e8">▶ interactive</Tag> <span className="ml-2 text-sm text-graphite">{p.demo.note}</span></p>
          <Demo kind={p.demo.kind} />
        </div>
      ),
    });
  sections.push({
    title: "Features",
    body: (
      <ol className="grid border-l-2 border-t-2 border-ink [&>*]:border-ink [&>*]:border-b-2 [&>*]:border-r-2 sm:grid-cols-2 lg:grid-cols-3">
        {p.features.map((f, k) => (
          <li key={f} className="border-b border-r border-ink/15 bg-[#fffaf0] p-5">
            <span className="label text-burgundy">{String(k + 1).padStart(2, "0")}</span>
            <p className="mt-3">{f}</p>
          </li>
        ))}
      </ol>
    ),
  });
  sections.push({
    title: "Challenges",
    body: (
      <div className="space-y-10">
        {p.challenges.map((c) => (
          <Reveal key={c.challenge} className="grid gap-4 md:grid-cols-2">
            <p className="display-italic text-[clamp(1.4rem,2vw,1.9rem)] leading-snug">{c.challenge}</p>
            <p className="prose-ed text-graphite">{c.response}</p>
          </Reveal>
        ))}
      </div>
    ),
  });
  if (p.results.length)
    sections.push({
      title: "Results",
      body: (
        <dl className="grid border-l-2 border-t-2 border-ink [&>*]:border-ink [&>*]:border-b-2 [&>*]:border-r-2 sm:grid-cols-2">
          {p.results.map((r) => (
            <div key={r.label} className="border-b border-r border-ink/15 bg-[#fffaf0] p-6">
              <dt className="label text-graphite">{r.label}</dt>
              <dd className="display mt-2 text-[clamp(1.8rem,3vw,2.8rem)]">{r.value}</dd>
              <dd className="label mt-3 text-graphite">Source: {r.source}</dd>
            </div>
          ))}
        </dl>
      ),
    });
  sections.push({
    title: "Limits & next",
    body: (
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="label mb-3 text-graphite">Current limitations</p>
          <ul className="space-y-2">
            {p.limitations.map((l) => (
              <li key={l}>— {l}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-3 text-graphite">Future work</p>
          <ul className="space-y-2">
            {p.future.map((l) => (
              <li key={l}>→ {l}</li>
            ))}
          </ul>
        </div>
      </div>
    ),
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    author: { "@type": "Person", name: "Oorjitha Bhimavarapu" },
    ...(p.links[0] ? { url: p.links[0].href } : {}),
  };

  return (
    <article className="px-[var(--gutter)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="pt-[calc(var(--header-h)+6vh)]">
        <div className="pixel flex flex-wrap items-center gap-x-6 gap-y-2 text-graphite">
          <TransitionLink href="/work" label="Work" className="link-u">← Work</TransitionLink>
          <span className="text-burgundy">No. {p.index}</span>
          <span>{p.status}</span>
          {p.period && <span>{p.period}</span>}
        </div>
        <div className="mt-6 flex items-end gap-5">
          <span className="sticker hidden shrink-0 -rotate-6 sm:block">
            <PixelIcon name={id.icon} size={88} />
          </span>
          <MaskHeading as="h1" className="display text-[clamp(3.2rem,10vw,10rem)]" lines={[p.title]} />
        </div>
        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1fr]">
          <p className="display-italic text-[clamp(1.5rem,2.4vw,2.2rem)] text-teal">{p.kicker}</p>
          <p className="prose-ed text-graphite">{p.summary}</p>
        </div>
      </header>

      <div className="mt-[8vh] grid gap-8 lg:grid-cols-[3fr_1fr]">
        <RetroWindow title={id.file} icon={id.icon} bar={id.bar}>
          <MorphTarget id={`cover-${p.slug}`} className="aspect-[16/10] overflow-hidden">
            <ProjectCover project={p} />
          </MorphTarget>
        </RetroWindow>
        <aside className="sheet flex flex-col justify-end gap-6 self-end p-5">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="label text-graphite">Status</dt>
              <dd className="mt-1">{p.status}</dd>
            </div>
            <div>
              <dt className="label text-graphite">Disciplines</dt>
              <dd className="mt-1">{p.categories.join(", ")}</dd>
            </div>
            {p.collaborators && (
              <div>
                <dt className="label text-graphite">Team</dt>
                <dd className="mt-1">{p.collaborators}</dd>
              </div>
            )}
            <div>
              <dt className="label text-graphite">Source</dt>
              <dd className="mt-1">{p.visibility === "private" ? (p.links.length ? "Private repository · live demo available" : "Private. Case study only.") : "Public on GitHub"}</dd>
            </div>
          </dl>
          {p.links.length > 0 && (
            <ul className="flex flex-col gap-2">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="btn w-full justify-between">
                    <span className="label">{l.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="pixel text-[10px] text-graphite">cover: generated illustration</p>
        </aside>
      </div>

      <div className="mt-[6vh]">
        {sections.map((s, k) => (
          <Section key={s.title} n={String(k + 1).padStart(2, "0")} title={s.title}>
            {s.body}
          </Section>
        ))}
      </div>

      <nav aria-label="Next project" className="on-dark -mx-[var(--gutter)] mt-[6vh] border-t-2 border-ink bg-forest px-[var(--gutter)] py-[10vh] text-ivory">
        <TransitionLink href={`/work/${next.slug}`} morphId={`cover-${next.slug}`} className="group grid items-end gap-8 md:grid-cols-[1fr_22rem]">
          <div>
            <p className="pixel text-marigold">next file · No. {next.index}</p>
            <p className="display mt-4 text-[clamp(3rem,9vw,9rem)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-4">{next.title}</p>
            <p className="mt-2 text-ivory/70">{next.kicker}</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden border-2 border-ivory" data-morph={`cover-${next.slug}`}>
            <ProjectCover project={next} />
          </div>
        </TransitionLink>
      </nav>
    </article>
  );
}
