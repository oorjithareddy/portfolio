"use client";

import { useState } from "react";
import { Download, Mail } from "lucide-react";
import { profile, resumes } from "@/content/profile";
import { getProject } from "@/content/projects";
import TransitionLink from "@/components/transition/TransitionLink";

/**
 * Lists every role. When a PDF exists (resumes[].file), it is previewed inline
 * and downloadable. Until a finalised file is added, the role offers a direct
 * email request instead of a dead button.
 */
export default function ResumeShelf() {
  const [active, setActive] = useState(resumes[0].slug);
  const r = resumes.find((x) => x.slug === active)!;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Resume request: ${r.role}`)}`;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div
        role="tablist"
        aria-label="Resume roles"
        aria-orientation="vertical"
        className="border-t border-ink/15"
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          const i = resumes.findIndex((x) => x.slug === active);
          const n = resumes[(i + (e.key === "ArrowDown" ? 1 : resumes.length - 1)) % resumes.length];
          setActive(n.slug);
          document.getElementById(`tab-${n.slug}`)?.focus();
        }}
      >
        {resumes.map((x, i) => (
            <button
              key={x.slug}
              role="tab"
              id={`tab-${x.slug}`}
              aria-selected={active === x.slug}
              tabIndex={active === x.slug ? 0 : -1}
              aria-controls="resume-panel"
              onClick={() => setActive(x.slug)}
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 border-b border-ink/15 py-4 text-left"
            >
              <span className={`label ${active === x.slug ? "text-burgundy" : "text-graphite"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`display text-[clamp(1.6rem,2.6vw,2.4rem)] transition-[transform,color] duration-500 ${active === x.slug ? "translate-x-2 text-burgundy" : "group-hover:translate-x-1"}`}>
                {x.role}
              </span>
              <span className="label text-graphite">{x.file ? "PDF" : "On request"}</span>
            </button>
        ))}
      </div>

      <div id="resume-panel" role="tabpanel" aria-labelledby={`tab-${r.slug}`} className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
        <div className="relative flex aspect-[1/1.2] flex-col overflow-hidden border border-ink/20 bg-[#fbfaf6]">
          {r.file ? (
            <object data={`${r.file}#view=FitH`} type="application/pdf" className="h-full w-full" aria-label={`${r.role} resume preview`}>
              <p className="p-6">Your browser can&rsquo;t preview PDFs. <a className="link-u" href={r.file}>Download it instead.</a></p>
            </object>
          ) : (
            <div className="flex h-full flex-col justify-between p-[8%]">
              <div>
                <p className="label text-burgundy">{r.role}</p>
                <p className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">{profile.name}</p>
                <p className="mt-2 text-graphite">{r.focus}</p>
              </div>
              <div>
                <p className="label mb-3 text-graphite">Most relevant work</p>
                <ul className="border-t border-ink/15">
                  {r.highlights.map((s) => {
                    const p = getProject(s)!;
                    return (
                      <li key={s} className="border-b border-ink/15">
                        <TransitionLink href={`/work/${s}`} label={p.title} className="group flex items-baseline justify-between gap-4 py-2.5">
                          <span className="display text-xl group-hover:text-burgundy">{p.title}</span>
                          <span className="label text-right text-graphite">{p.kicker}</span>
                        </TransitionLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="text-sm text-graphite">
                The final version of this resume is being prepared. Email me and I&rsquo;ll send the current {r.role} version.
              </p>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {r.file ? (
            <a href={r.file} download className="label inline-flex items-center gap-2 bg-ink px-5 py-3 text-ivory transition-colors hover:bg-burgundy">
              <Download size={14} aria-hidden="true" /> Download PDF
            </a>
          ) : (
            <a href={mailto} className="label inline-flex items-center gap-2 bg-ink px-5 py-3 text-ivory transition-colors hover:bg-burgundy">
              <Mail size={14} aria-hidden="true" /> Request by email
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
