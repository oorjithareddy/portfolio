import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";
import { MaskHeading, Plate } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: `${projects.length} projects across full-stack software, AI and data, embedded systems, research and products in development.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <section className="px-[var(--gutter)] pb-[14vh] pt-[calc(var(--header-h)+8vh)]">
      <Plate n="W">The collection</Plate>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <MaskHeading
          as="h1"
          className="display text-[clamp(4rem,13vw,13rem)]"
          lines={[
            <>
              Work<sup className="label ml-3 align-top text-burgundy">{projects.length}</sup>
            </>,
          ]}
        />
        <p className="max-w-sm pb-4 text-graphite">
          Products in development, research, and prototypes in software, data and hardware. Use the filters below, or select a project to open its
          case study.
        </p>
      </div>
      <div className="mt-12">
        <WorkIndex />
      </div>
    </section>
  );
}
