import type { Metadata } from "next";
import { MaskHeading, Plate } from "@/components/ui/Reveal";
import ResumeShelf from "@/components/ResumeShelf";

export const metadata: Metadata = {
  title: "Resume",
  description: "Role-specific resumes for AI, software, data, full-stack, frontend, backend and prompt engineering roles.",
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <div className="px-[var(--gutter)] pb-[12vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="CV">Resume</Plate>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <MaskHeading as="h1" className="display text-[clamp(3rem,9vw,9rem)]" lines={[<>Resume<span key="s" className="display-italic text-burgundy">s</span></>]} />
        <p className="max-w-sm pb-3 text-graphite">One resume per role, each focused on the most relevant work. Choose a role to preview or download it.</p>
      </div>
      <ResumeShelf />
    </div>
  );
}
