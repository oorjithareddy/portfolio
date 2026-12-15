import Hero from "@/components/hero/Hero";
import SelectedWork from "@/components/work/SelectedWork";
import { MaskHeading, Plate, Reveal, ScrubText } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import { capabilities, profile, publications } from "@/content/profile";
import { getProject } from "@/content/projects";

export default function Home() {
  return (
    <>
      <Hero />

      {/* I — Statement */}
      <section className="drafting relative px-[var(--gutter)] py-[18vh]" aria-labelledby="statement">
        <Plate n="I">Statement</Plate>
        <h2 id="statement" className="sr-only">About this work</h2>
        <ScrubText
          className="display mt-10 max-w-[22ch] text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.02]"
          text="I like problems that span layers: a sensor and the model that reads it, a database and the interface on top of it, a scheduler and the deadline it has to meet."
        />
        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1fr] md:pl-[20vw]">
          <Reveal>
            <p className="prose-ed text-graphite">{profile.intro}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="prose-ed text-graphite">
              This site is an exhibition of that work. Each project is shown with its problem, architecture, implementation and honest
              limitations, with interactive models where they help explain an idea.
            </p>
          </Reveal>
        </div>
      </section>

      <SelectedWork />

      {/* III — Capabilities as a cross-section of the stack */}
      <section className="on-dark relative bg-ink px-[var(--gutter)] py-[16vh] text-ivory" aria-labelledby="cap-title">
        <div className="drafting-dark absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <Plate n="III">Section through the stack</Plate>
          <MaskHeading
            className="display mt-6 text-[clamp(2.8rem,6.5vw,6.5rem)]"
            lines={[
              <>From silicon</>,
              <>
                to <span className="display-italic text-sand">interface</span>
              </>,
            ]}
          />
          <p className="mt-6 max-w-lg text-ivory/70">
            Five layers I work in. Each row lists the tools I have used and links to the projects that show it. There are no self-ratings.
          </p>

          <ol className="mt-16 border-t border-ivory/15">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.layer} delay={i * 0.04} className="group border-b border-ivory/15">
                <div className="grid gap-4 py-7 md:grid-cols-[5rem_minmax(14rem,1.1fr)_2fr_1.3fr] md:items-baseline">
                  <span className="label text-sand">L{c.layer}</span>
                  <h3 className="display text-[clamp(1.8rem,3vw,2.8rem)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
                    {c.label}
                  </h3>
                  <p className="font-mono text-sm leading-7 text-ivory/80">{c.tools.join("  ·  ")}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {c.evidence.map((slug) => {
                      const p = getProject(slug)!;
                      return (
                        <li key={slug}>
                          <TransitionLink href={`/work/${slug}`} label={p.title} className="link-u text-ivory/70 hover:text-sand">
                            {p.title}
                          </TransitionLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* IV — Research */}
      <section className="px-[var(--gutter)] py-[16vh]" aria-labelledby="res-title">
        <Plate n="IV">Research</Plate>
        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="label text-burgundy">Published · {publications[0].year}</p>
            <MaskHeading
              as="h2"
              className="display mt-4 text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[0.98]"
              lines={[<>Smart Diet Curation</>, <span key="b" className="display-italic text-burgundy">personalising nutrition</span>]}
            />
            <p className="mt-6 max-w-xl text-graphite">{publications[0].venue}</p>
          </div>
          <Reveal className="self-end">
            <p className="prose-ed text-graphite">
              Also in progress: a multimodal glove that recognises materials from touch, electrical response and smell, and an experimental
              comparison of real-time schedulers on a Cortex-M4.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <TransitionLink href="/research" label="Research" className="label link-u text-burgundy">Research →</TransitionLink>
              <a href={publications[0].href} target="_blank" rel="noreferrer" className="label link-u">DOI ↗</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
