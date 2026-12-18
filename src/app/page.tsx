import Hero from "@/components/hero/Hero";
import ProjectWindows from "@/components/home/ProjectWindows";
import Toolkit from "@/components/home/Toolkit";
import { Reveal, ScrubText } from "@/components/ui/Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
import PixelIcon from "@/components/ui/PixelIcon";
import { Clip, RetroWindow, Sparkle, Tag } from "@/components/ui/Retro";
import { profile, publications } from "@/content/profile";
import { getPosts } from "@/lib/blog";

export default function Home() {
  const pub = publications[0];
  const latest = getPosts()[0];
  return (
    <>
      <Hero />

      {/* ── Intro: editorial statement + ID card ── */}
      <section aria-labelledby="intro-title" className="relative overflow-hidden border-y-2 border-ink bg-[#fffaf0] px-[var(--gutter)] py-[14vh]">
        <div className="dots absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Tag color="#9cc7e8"><PixelIcon name="star" size={14} /> readme.md</Tag>
            <h2 id="intro-title" className="sr-only">About this workbench</h2>
            <ScrubText
              className="display mt-8 max-w-[20ch] text-[clamp(2.1rem,4.6vw,4.6rem)] leading-[1.02]"
              text="I like problems that cross layers: a sensor and the model that reads it, a database and the screen on top of it, a scheduler and the deadline it has to meet."
            />
            <Reveal className="mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
              <p className="leading-relaxed text-graphite">{profile.intro}</p>
              <p className="leading-relaxed text-graphite">
                Every project here comes with its problem, architecture, my contribution and honest limitations. Many have a small
                interactive model you can play with.
              </p>
            </Reveal>
          </div>

          {/* ID card */}
          <Reveal className="relative mx-auto w-full max-w-sm">
            <Clip className="absolute -top-9 left-1/2 z-10 h-16 w-14 -translate-x-1/2" />
            <div className="hard relative rotate-[2deg] bg-manila p-5">
              <div className="flex items-center justify-between border-b-2 border-dashed border-ink/40 pb-3">
                <span className="pixel">Engineer ID</span>
                <span className="pixel">No. 2026</span>
              </div>
              <div className="mt-4 grid grid-cols-[6rem_1fr] gap-4">
                <div className="grid aspect-square place-items-center border-2 border-ink bg-sky">
                  <PixelIcon name="bot" size={72} title="Bit, the site mascot" />
                </div>
                <dl className="space-y-2 text-sm">
                  <div><dt className="pixel text-[10px]">name</dt><dd className="font-semibold leading-tight">{profile.name}</dd></div>
                  <div><dt className="pixel text-[10px]">role</dt><dd>Founding Engineer, Vensora</dd></div>
                  <div><dt className="pixel text-[10px]">degree</dt><dd>B.Tech EAC, Amrita</dd></div>
                </dl>
              </div>
              <p className="mt-4 border-t-2 border-dashed border-ink/40 pt-3 text-sm">
                Works in: software · full-stack · data · AI · embedded
              </p>
              <TransitionLink href="/about" label="About" className="btn mt-4 w-full justify-center text-xs">
                <PixelIcon name="card" size={14} /> More about me
              </TransitionLink>
            </div>
            <Sparkle className="absolute -right-4 -top-2 h-7 w-7" color="#e4572e" />
          </Reveal>
        </div>
      </section>

      <ProjectWindows />

      {latest && (
        <section aria-labelledby="log-title" className="border-y-2 border-ink bg-sky px-[var(--gutter)] py-[10vh]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <Tag color="#fffaf0"><PixelIcon name="notebook" size={14} /> weekly.log</Tag>
              <h2 id="log-title" className="display mt-5 text-[clamp(2.4rem,5vw,4.6rem)]">What I&rsquo;m up to this week</h2>
              <p className="mt-4 max-w-sm">A detailed engineering log every week: what I built, what shipped, what I learned and what&rsquo;s next.</p>
            </div>
            <TransitionLink href={`/blog/${latest.slug}`} label={latest.week} className="sheet group relative block -rotate-1 p-7 transition-transform duration-300 hover:rotate-0">
              <span className="tape -top-3 left-10 rotate-[-5deg]" aria-hidden="true" />
              <p className="pixel text-burgundy">{latest.week} · {latest.weekRange}{latest.draft ? " · draft" : ""}</p>
              <h3 className="display mt-2 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.02] group-hover:text-teal">{latest.title}</h3>
              <p className="mt-3 text-graphite">{latest.summary}</p>
              <p className="pixel mt-5 flex items-center gap-1.5">read the log <PixelIcon name="arrow" size={12} /></p>
            </TransitionLink>
          </div>
        </section>
      )}

      <Toolkit />

      {/* ── Research: a manila folder ── */}
      <section aria-labelledby="res-title" className="graph px-[var(--gutter)] py-[14vh]">
        <Reveal className="relative mx-auto max-w-5xl">
          <div className="relative">
            <div className="hard-sm absolute -top-9 left-6 h-10 w-48 border-b-0 bg-manila px-4 pt-2" aria-hidden="true">
              <span className="pixel">research/</span>
            </div>
            <div className="hard relative bg-manila p-6 sm:p-10">
              <div className="sheet relative -rotate-[1deg] p-6 sm:p-9">
                <span className="tape -top-3 right-10 rotate-[8deg]" aria-hidden="true" />
                <p className="pixel text-burgundy">Published · {pub.year}</p>
                <h2 id="res-title" className="display mt-3 text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1]">
                  Smart Diet Curation
                </h2>
                <p className="display-italic mt-2 text-[clamp(1.1rem,1.6vw,1.4rem)] text-teal">
                  Personalising nutrition for multiple health conditions and allergen management
                </p>
                <p className="mt-4 text-graphite">{pub.venue}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <TransitionLink href="/research" label="Research" className="btn text-xs">All research</TransitionLink>
                  <a href={pub.href} target="_blank" rel="noreferrer" className="btn btn-dark text-xs">Read on Springer ↗</a>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-sm">
                Also in progress: a multimodal glove that recognises materials from touch, electrical response and smell, and an
                experimental comparison of real-time schedulers on a Cortex-M4.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Closing ── */}
      <section aria-labelledby="cta-title" className="border-t-2 border-ink bg-marigold px-[var(--gutter)] py-[12vh]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <h2 id="cta-title" className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Got something worth building?
          </h2>
          <RetroWindow title="new_message.txt" icon="mail" bar="#fffaf0" className="rotate-[1.5deg]" bodyClassName="p-5">
            <p className="font-mono text-sm">To: {profile.email}</p>
            <p className="caret mt-2 font-mono text-sm">Hi Oorjitha,</p>
            <TransitionLink href="/contact" label="Contact" className="btn btn-primary mt-5 text-xs">
              <PixelIcon name="mail" size={14} /> Write to me
            </TransitionLink>
          </RetroWindow>
        </div>
      </section>
    </>
  );
}
