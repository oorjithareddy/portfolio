import type { IconName } from "@/components/ui/PixelIcon";

export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();

export const nav: { href: string; label: string; note: string; icon: IconName; file: string }[] = [
  { href: "/", label: "Home", note: "The workbench", icon: "home", file: "home.exe" },
  { href: "/work", label: "Work", note: "All projects", icon: "folder", file: "projects/" },
  { href: "/about", label: "About", note: "Who I am", icon: "card", file: "about.me" },
  { href: "/experience", label: "Experience", note: "Roles & leadership", icon: "case", file: "experience.log" },
  { href: "/research", label: "Research", note: "Publications", icon: "flask", file: "research.pdf" },
  { href: "/blog", label: "Blog", note: "Weekly log", icon: "notebook", file: "weekly.log" },
  { href: "/resume", label: "Resume", note: "By role", icon: "doc", file: "resumes/" },
  { href: "/contact", label: "Contact", note: "Say hello", icon: "mail", file: "contact.msg" },
];
