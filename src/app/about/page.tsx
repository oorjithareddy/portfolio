import type { Metadata } from "next";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import { capabilities, profile } from "@/content/profile";
import { getProject } from "@/content/projects";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education and engineering interests of Oorjitha Bhimavarapu.",
  alternates: { canonical: "/about" },
};

const journey = [
  { k: "Hardware", t: "Electronics and computers engineering keeps my work close to the hardware: an irrigation robot, an ESP32 camera pipeline and real-time schedulers on a Cortex-M4.", slugs: ["smart-soil-irrigation", "warehouse-robot-scheduler"] },
  { k: "Data", t: "Computer vision for runway debris, crime-aware route scoring and a published diet recommender, where the data and its constraints mattered more than the model.", slugs: ["fod-detection", "safenav", "smart-diet-curation"] },
  { k: "Systems", t: "Database-driven applications, a real-time collaborative canvas, a graph-based code explorer and a retrieval system that answers from documents and SQL.", slugs: ["water-supply-management", "collaborative-canvas", "codeatlas", "enterprise-knowledge-assistant"] },
  { k: "Products, now", t: "Building Vensora as founding engineer, and developing Wonderfoundry and Manan: software for real users, where reliability, safety, privacy and product judgement come first.", slugs: ["vensora", "wonderfoundry", "manan"] },
];

export default function About() {
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="A">About</Plate>
      <MaskHeading
        as="h1"
        className="display mt-6 max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)]"
        lines={[<>An engineer</>, <span key="b" className="display-italic text-burgundy">across layers</span>]}
      />
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-6">
          <dl className="space-y-5 border-t border-ink/15 pt-5 text-sm">
            <div>
              <dt className="label text-graphite">Education</dt>
              <dd className="mt-1 text-base">{profile.education.degree}</dd>
              <dd>{profile.education.school}</dd>
              <dd className="text-graphite">{profile.education.period} · {profile.education.grade}</dd>
            </div>
            <div>
              <dt className="label text-graphite">Interests</dt>
              <dd className="mt-1">{profile.interests.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="prose-ed">
          <p>{profile.intro}</p>
          <p>
            My degree combines electronics and computing, and my projects follow the same path: from sensors and firmware, through data and
            machine learning, to backend services and the interfaces people use. I enjoy taking a problem from first design through
            implementation, testing and evaluation.
          </p>
          <p>
            I am looking for early-career roles in software, full-stack, frontend, backend, data or AI engineering where I can work across
            the stack and keep shipping.
          </p>
        </Reveal>
      </div>

      <section className="mt-[14vh]" aria-labelledby="journey">
        <h2 id="journey" className="label text-graphite">Engineering journey</h2>
        <ol className="mt-6">
          {journey.map((j, i) => (
            <Reveal as="li" key={j.k} className="grid gap-4 border-t border-ink/15 py-8 md:grid-cols-[4rem_1fr_2fr_1.2fr]">
              <span className="label text-burgundy">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-3xl">{j.k}</h3>
              <p className="text-graphite">{j.t}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm md:justify-end">
                {j.slugs.map((s) => (
                  <li key={s}>
                    <TransitionLink href={`/work/${s}`} label={getProject(s)!.title} className="link-u">
                      {getProject(s)!.title}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-[12vh]" aria-labelledby="caps">
        <h2 id="caps" className="label text-graphite">Technical capabilities</h2>
        <div className="mt-6 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((c) => (
            <div key={c.label} className="border-b border-r border-ink/15 p-5">
              <p className="label text-burgundy">L{c.layer}</p>
              <h3 className="display mt-2 text-2xl">{c.label}</h3>
              <p className="mt-3 font-mono text-xs leading-6 text-graphite">{c.tools.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
