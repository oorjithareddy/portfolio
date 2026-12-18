"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/content/profile";
import { prefersReducedMotion } from "@/lib/hooks";
import PixelIcon from "@/components/ui/PixelIcon";
import { RetroWindow } from "@/components/ui/Retro";

const TOPICS = ["A role I'm hiring for", "A project or collaboration", "Just saying hello"];

/**
 * The finale: a toy mailbox. Opening it slides a postcard out; whatever is
 * written on the postcard is handed to the visitor's own email app (mailto),
 * so nothing is sent to or stored by this site.
 */
export default function ContactStage() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const flag = useRef<SVGGElement>(null);
  const door = useRef<SVGGElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const openBox = () => {
    if (prefersReducedMotion()) return setOpen(true);
    gsap
      .timeline({ onComplete: () => setOpen(true) })
      .to(flag.current, { rotate: -90, transformOrigin: "0% 100%", duration: 0.45, ease: "back.out(2)" })
      .to(door.current, { scaleY: 0.12, transformOrigin: "50% 100%", duration: 0.3, ease: "power2.in" }, 0.1);
  };

  useEffect(() => {
    if (!open || !card.current || prefersReducedMotion()) return;
    gsap.fromTo(card.current, { y: 120, scale: 0.4, rotate: -14, opacity: 0 }, { y: 0, scale: 1, rotate: -1.2, opacity: 1, duration: 0.9, ease: "back.out(1.4)" });
    card.current.querySelector<HTMLElement>("select")?.focus({ preventScroll: true });
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`${topic}${name ? ` · from ${name}` : ""}`)}&body=${encodeURIComponent(
    `${msg || "Hi Oorjitha,\n\n"}\n\n${name ? `— ${name}` : ""}`
  )}`;

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <div>
        <h1 className="display max-w-[11ch] text-[clamp(3.2rem,8.5vw,8.5rem)]">
          Let&rsquo;s build something <span className="display-italic text-marigold">together.</span>
        </h1>
        <p className="mt-6 max-w-md text-ivory/80">
          Open to early-career engineering roles and technical collaborations. The quickest way to reach me is email. This site doesn&rsquo;t
          collect any form data or analytics.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="hard-sm bg-[#fffaf0] p-4 text-ink">
            <p className="pixel text-[10px] text-graphite">email</p>
            <a href={`mailto:${profile.email}`} className="link-u mt-1 block break-all font-medium">{profile.email}</a>
            <button type="button" onClick={copy} className="pixel mt-3 flex items-center gap-1.5 text-teal" aria-live="polite">
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? "copied" : "copy"}
            </button>
          </div>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hard-sm group bg-sky p-4 text-ink transition-transform hover:-translate-y-1">
            <p className="pixel text-[10px]">linkedin</p>
            <p className="mt-1 font-medium">Oorjitha Bhimavarapu ↗</p>
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="hard-sm group bg-marigold p-4 text-ink transition-transform hover:-translate-y-1">
            <p className="pixel text-[10px]">github</p>
            <p className="mt-1 font-medium">oorjithareddy ↗</p>
          </a>
        </div>
      </div>

      {/* mailbox + postcard */}
      <div className="relative min-h-[30rem]">
        {!open ? (
          <div className="flex flex-col items-center">
            <Mailbox flagRef={flag} doorRef={door} />
            <button type="button" onClick={openBox} className="btn btn-primary mt-4">
              <PixelIcon name="mail" size={16} /> Write a postcard
            </button>
          </div>
        ) : (
          <div ref={card} className="relative">
            <RetroWindow title="postcard.msg" icon="mail" bar="#f2a93b" tone="#fffaf0" className="text-ink">
              <form
                className="grid gap-5 p-5 sm:grid-cols-[1fr_6.5rem]"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = mailto;
                }}
              >
                <div className="space-y-4">
                  <label className="block">
                    <span className="pixel text-[10px] text-graphite">about</span>
                    <select value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 w-full border-b-2 border-ink bg-transparent py-1.5">
                      {TOPICS.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="pixel text-[10px] text-graphite">your name</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1 w-full border-b-2 border-ink bg-transparent py-1.5 focus:outline-none" />
                  </label>
                  <label className="block">
                    <span className="pixel text-[10px] text-graphite">message</span>
                    <textarea
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      rows={5}
                      placeholder="Hi Oorjitha,"
                      className="mt-1 w-full resize-none bg-[repeating-linear-gradient(transparent_0_1.7rem,rgb(31_30_26/.18)_1.7rem_calc(1.7rem+1px))] bg-transparent leading-[1.75rem] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="flex flex-row items-start justify-between gap-3 sm:flex-col sm:items-end">
                  <div className="grid h-[6.2rem] w-[5.2rem] place-items-center border-2 border-dashed border-ink bg-[#d9eddf]" aria-hidden="true">
                    <PixelIcon name="bot" size={48} />
                  </div>
                  <p className="pixel rotate-[-8deg] rounded-full border-2 border-tomato px-2 py-3 text-center text-[9px] text-burgundy" aria-hidden="true">
                    workbench
                    <br />
                    post
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <button type="submit" className="btn btn-primary">
                    <PixelIcon name="arrow" size={14} /> Send via email
                  </button>
                  <span className="text-xs text-graphite">Opens your email app with this filled in.</span>
                </div>
              </form>
            </RetroWindow>
          </div>
        )}
      </div>
    </div>
  );
}

function Mailbox({ flagRef, doorRef }: { flagRef: React.Ref<SVGGElement>; doorRef: React.Ref<SVGGElement> }) {
  return (
    <svg viewBox="0 0 220 260" className="w-[min(18rem,70vw)]" role="img" aria-label="A toy-brick mailbox">
      {/* post */}
      <rect x="98" y="140" width="24" height="110" fill="#dcc08f" stroke="#1f1e1a" strokeWidth="4" />
      <rect x="70" y="240" width="80" height="16" fill="#1f6f6e" stroke="#1f1e1a" strokeWidth="4" />
      {/* studs on base */}
      {[82, 104, 126].map((x) => (
        <rect key={x} x={x} y="232" width="14" height="8" fill="#1f6f6e" stroke="#1f1e1a" strokeWidth="3" />
      ))}
      {/* box */}
      <path d="M30 70 Q30 30 70 30 L150 30 Q190 30 190 70 L190 145 L30 145 Z" fill="#e4572e" stroke="#1f1e1a" strokeWidth="5" />
      {[55, 85, 115, 145, 170].map((x) => (
        <rect key={x} x={x - 7} y="22" width="14" height="10" fill="#e4572e" stroke="#1f1e1a" strokeWidth="3" />
      ))}
      <g ref={doorRef}>
        <rect x="45" y="78" width="72" height="56" fill="#f2a93b" stroke="#1f1e1a" strokeWidth="4" />
        <rect x="60" y="96" width="42" height="6" fill="#1f1e1a" />
      </g>
      {/* flag */}
      <g ref={flagRef}>
        <rect x="190" y="60" width="8" height="70" fill="#1f1e1a" />
        <rect x="198" y="60" width="18" height="22" fill="#f2a93b" stroke="#1f1e1a" strokeWidth="3" />
      </g>
      <text x="130" y="122" fontFamily="Silkscreen, monospace" fontSize="13" fill="#1f1e1a">MAIL</text>
    </svg>
  );
}
