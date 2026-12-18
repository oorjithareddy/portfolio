import type { Metadata } from "next";
import { MaskHeading, Plate, Reveal } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import { profile, toolkit } from "@/content/profile";
import PixelIcon from "@/components/ui/PixelIcon";
import { Brick, RetroWindow, Tag } from "@/components/ui/Retro";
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

const levelIcons = ["gear", "graph", "folder", "star"] as const;

export default function About() {
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="A">About</Plate>
      <MaskHeading
        as="h1"
        className="display mt-6 max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)]"
        lines={[<>An engineer</>, <span key="b" className="display-italic text-teal">across layers</span>]}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start">
        <Reveal>
          <RetroWindow title="profile.txt" icon="card" bar="#9cc7e8" className="-rotate-1">
            <div className="grid gap-5 p-5 sm:grid-cols-[7rem_1fr]">
              <div className="grid aspect-square place-items-center border-2 border-ink bg-marigold">
                <PixelIcon name="bot" size={84} title="Bit, the site mascot" />
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="pixel text-[10px] text-graphite">name</dt>
                  <dd className="text-base font-semibold">{profile.name}</dd>
                </div>
                <div>
                  <dt className="pixel text-[10px] text-graphite">education</dt>
                  <dd>{profile.education.degree}</dd>
                  <dd>{profile.education.school}</dd>
                  <dd className="text-graphite">{profile.education.period} · {profile.education.grade}</dd>
                </div>
                <div>
                  <dt className="pixel text-[10px] text-graphite">now</dt>
                  <dd>Founding Engineer at Vensora</dd>
                </div>
              </dl>
            </div>
            <div className="border-t-2 border-ink p-5">
              <p className="pixel text-[10px] text-graphite">interests</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {profile.interests.map((x) => (
                  <li key={x} className="chip text-xs">{x}</li>
                ))}
              </ul>
            </div>
          </RetroWindow>
        </Reveal>
        <Reveal delay={0.1} className="sheet prose-ed relative p-7 sm:p-9">
          <span className="tape -top-3 left-8 rotate-[-5deg]" aria-hidden="true" />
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
        <Tag color="#b9a6f2"><PixelIcon name="pin" size={14} /> map.sav</Tag>
        <h2 id="journey" className="display mt-4 text-[clamp(2.2rem,5vw,4.4rem)]">Engineering journey</h2>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <span className="absolute left-0 right-0 top-[2.1rem] hidden h-0 border-t-[3px] border-dashed border-ink xl:block" aria-hidden="true" />
          {journey.map((j, i) => (
            <Reveal as="li" key={j.k} delay={i * 0.08} className="relative">
              <span className="relative z-10 mx-auto mb-5 grid h-[4.2rem] w-[4.2rem] place-items-center border-2 border-ink bg-marigold xl:mx-0" aria-hidden="true">
                <PixelIcon name={levelIcons[i]} size={38} />
              </span>
              <div className="sheet h-full p-5">
                <p className="pixel text-burgundy">level {i + 1}</p>
                <h3 className="display mt-1 text-3xl">{j.k}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">{j.t}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  {j.slugs.map((s) => (
                    <li key={s}>
                      <TransitionLink href={`/work/${s}`} label={getProject(s)!.title} className="chip hover:bg-marigold">
                        {getProject(s)!.title}
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-[12vh]" aria-labelledby="caps">
        <Tag color="#7fb8a4"><PixelIcon name="gear" size={14} /> toolkit</Tag>
        <h2 id="caps" className="display mt-4 text-[clamp(2.2rem,5vw,4.4rem)]">Technical capabilities</h2>
        <ul className="mt-8 space-y-6">
          {toolkit.map((t) => (
            <li key={t.area} className="grid gap-3 md:grid-cols-[13rem_1fr] md:items-end">
              <p className="pixel">{t.area}</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-5 pt-2">
                {t.tools.map((tool) => (
                  <li key={tool}><Brick label={tool} color={t.color} w={tool.length > 9 ? 4 : tool.length > 5 ? 3 : 2} /></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
