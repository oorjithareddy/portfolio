import type { Metadata } from "next";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import { certifications, experience } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "Founding engineer work at Vensora, technical engagements, leadership and certifications.",
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="E">Experience</Plate>
      <MaskHeading as="h1" className="display mt-6 text-[clamp(3rem,9vw,9rem)]" lines={["Experience"]} />

      <ol className="mt-14">
        {experience.map((e) => (
          <Reveal as="li" key={e.org + e.role} className="grid gap-6 border-t border-ink/15 py-10 md:grid-cols-[12rem_1.2fr_2fr]">
            <div>
              <p className="label text-burgundy">{e.kind}</p>
              {e.period && <p className="label mt-2 text-graphite">{e.period}</p>}
            </div>
            <div>
              <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">{e.org}</h2>
              <p className="mt-1 text-graphite">{e.role}</p>
            </div>
            <div>
              <ul className="space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="prose-ed">{p}</li>
                ))}
              </ul>
              {e.link && (
                <TransitionLink href={e.link.href} label={e.link.label} className="label link-u mt-5 inline-block text-burgundy">
                  {e.link.label} →
                </TransitionLink>
              )}
              {e.external && (
                <a href={e.external.href} target="_blank" rel="noreferrer" className="label link-u ml-6 mt-5 inline-block">
                  {e.external.label} ↗
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ol>

      <section className="mt-[10vh]" aria-labelledby="certs">
        <h2 id="certs" className="label text-graphite">Certifications</h2>
        <ul className="mt-6 grid border-l border-t border-ink/15 md:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.name} className="border-b border-r border-ink/15 p-6">
              <p className="label text-burgundy">{c.issuer}</p>
              <p className="display mt-3 text-2xl">{c.name.replace("AWS Academy ", "")}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
