import type { Metadata } from "next";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import { publications, researchProjects } from "@/content/profile";
import Demo from "@/components/demos/Demo";

export const metadata: Metadata = {
  title: "Research",
  description: "Published research on personalised nutrition, and research projects in wearable sensing and real-time scheduling.",
  alternates: { canonical: "/research" },
};

export default function Research() {
  const pub = publications[0];
  const citation = `Smart Diet Curation: Personalizing Nutrition for Multiple Health Conditions and Allergen Management. In: Lecture Notes in Networks and Systems. Springer Nature Singapore, 2025. https://doi.org/${pub.doi}`;
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="R">Research</Plate>
      <MaskHeading as="h1" className="display mt-6 text-[clamp(3rem,9vw,9rem)]" lines={["Research"]} />

      <section className="relative mt-20" aria-labelledby="pub">
        <div className="hard-sm absolute -top-9 left-6 h-10 w-52 border-b-0 bg-manila px-4 pt-2" aria-hidden="true"><span className="pixel">publication.pdf</span></div>
        <div className="hard bg-manila p-4 sm:p-8">
        <div className="sheet relative p-6 sm:p-10">
        <span className="tape -top-3 right-12 rotate-[6deg]" aria-hidden="true" />
        <p className="pixel text-burgundy">Published · {pub.year}</p>
        <h2 id="pub" className="display mt-4 max-w-[24ch] text-[clamp(2rem,4vw,3.8rem)] leading-[1]">{pub.title}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1fr]">
          <Reveal className="space-y-6">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="label text-graphite">Venue</dt>
                <dd className="mt-1">{pub.venue}</dd>
              </div>
              <div>
                <dt className="label text-graphite">DOI</dt>
                <dd className="mt-1"><a className="link-u" href={pub.href} target="_blank" rel="noreferrer">{pub.doi} ↗</a></dd>
              </div>
              <div>
                <dt className="label text-graphite">Methods named in the paper</dt>
                <dd className="mt-1">{pub.keywords.join(", ")}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label text-graphite">Methodology in brief</p>
            <p className="prose-ed mt-2">
              User profiles (age, gender, health conditions, allergies, dietary preference) drive successive filters over a recipe dataset. Allergen
              and condition rules come first, then nutrient adequacy is checked against recommended intake tables.
            </p>
            <p className="label mt-6 text-graphite">Reported result</p>
            <p className="prose-ed mt-2">{pub.finding}</p>
            <figure className="hard-sm mt-6 bg-ivory p-4">
              <figcaption className="label text-graphite">Cite</figcaption>
              <p className="mt-2 font-mono text-xs leading-6">{citation}</p>
            </figure>
          </Reveal>
        </div>
        <div className="mt-12 border-t-2 border-dashed border-ink/30 pt-8">
          <p className="label mb-6 text-graphite">Interactive · recipe pool under allergen constraints (real counts from the project dataset)</p>
          <Demo kind="diet-filter" />
        </div>
        </div>
        </div>
      </section>

      <section className="mt-[12vh]" aria-labelledby="rp">
        <h2 id="rp" className="display text-[clamp(2.2rem,5vw,4.4rem)]">Research projects</h2>
        <ul className="mt-8 space-y-6">
          {researchProjects.map((r) => (
            <Reveal as="li" key={r.title} className="sheet grid gap-4 p-6 md:grid-cols-[1fr_2fr_auto] md:items-center">
              <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)]">{r.title}</h3>
              <div>
                <p className="pixel text-burgundy">{r.status}</p>
                <p className="mt-2 text-graphite">{r.summary}</p>
              </div>
              <TransitionLink href={`/work/${r.project}`} label={r.title} className="btn text-xs">Case study</TransitionLink>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
