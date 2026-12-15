export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();

export const nav = [
  { href: "/", label: "Index", note: "Home" },
  { href: "/work", label: "Work", note: "Twelve projects" },
  { href: "/about", label: "About", note: "Background" },
  { href: "/experience", label: "Experience", note: "Roles & leadership" },
  { href: "/research", label: "Research", note: "Publications" },
  { href: "/resume", label: "Resume", note: "By role" },
  { href: "/contact", label: "Contact", note: "Say hello" },
];
