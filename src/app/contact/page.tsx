import type { Metadata } from "next";
import { Plate } from "@/components/ui/Reveal";
import ContactStage from "@/components/ContactStage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Oorjitha Bhimavarapu by email, LinkedIn or GitHub.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="on-dark relative min-h-[100svh] overflow-hidden bg-ink px-[var(--gutter)] pb-[10vh] pt-[calc(var(--header-h)+8vh)] text-ivory">
      <div className="drafting-dark absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <Plate n="C" className="text-ivory/80">Contact</Plate>
        <ContactStage />
      </div>
    </div>
  );
}
