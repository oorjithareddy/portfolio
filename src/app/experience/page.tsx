import type { Metadata } from "next";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { Tag } from "@/components/ui/Retro";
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

      <ol className="relative mt-14 space-y-10 pl-10 sm:pl-16">
        <span className="absolute bottom-6 left-[0.9rem] top-6 border-l-[3px] border-dashed border-ink sm:left-[1.6rem]" aria-hidden="true" />
        {experience.map((e) => {
          const icon = e.kind === "Work" ? "radar" : e.kind === "Leadership" ? "star" : "graph";
          return (
            <Reveal as="li" key={e.org + e.role} className="relative">
              <span className="absolute -left-10 top-4 grid h-8 w-8 place-items-center border-2 border-ink bg-marigold sm:-left-16 sm:h-12 sm:w-12" aria-hidden="true">
                <PixelIcon name={icon} size={26} />
              </span>
              <article className="sheet relative grid gap-6 p-6 sm:p-8 md:grid-cols-[1.1fr_2fr]">
                <div>
                  <Tag color={e.kind === "Work" ? "#7fb8a4" : e.kind === "Leadership" ? "#f2a93b" : "#9cc7e8"}>{e.kind.toLowerCase()}</Tag>
                  <h2 className="display mt-4 text-[clamp(1.8rem,3vw,2.8rem)] leading-none">{e.org}</h2>
                  <p className="mt-2 font-medium">{e.role}</p>
                  {e.period && <p className="pixel mt-2 text-graphite">{e.period}</p>}
                </div>
                <div>
                  <ul className="space-y-3">
                    {e.points.map((p) => (
                      <li key={p} className="leading-relaxed">{p}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {e.link && (
                      <TransitionLink href={e.link.href} label={e.link.label} className="btn text-xs">
                        {e.link.label}
                      </TransitionLink>
                    )}
                    {e.external && (
                      <a href={e.external.href} target="_blank" rel="noreferrer" className="btn btn-dark text-xs">
                        {e.external.label} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ol>

      <section className="mt-[12vh]" aria-labelledby="certs">
        <Tag color="#b9a6f2"><PixelIcon name="star" size={14} /> collected</Tag>
        <h2 id="certs" className="display mt-4 text-[clamp(2.2rem,5vw,4.4rem)]">Certifications</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 0.08}>
              <div className="hard bg-[#fffaf0] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0" style={{ rotate: `${[-2, 1.5, -1][i % 3]}deg` }}>
                <div className="flex items-center justify-between border-b-2 border-ink bg-sky px-4 py-2">
                  <span className="pixel">{c.issuer}</span>
                  <span className="pixel">#{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex items-center gap-4 p-5">
                  <PixelIcon name="flask" size={44} />
                  <p className="display text-2xl leading-tight">{c.name.replace("AWS Academy ", "")}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
