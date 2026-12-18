import { getPosts } from "@/lib/blog";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = getPosts()
    .filter((p) => !p.draft)
    .map(
      (p) => `<item><title>${esc(`${p.week}: ${p.title}`)}</title><link>${siteUrl}/blog/${p.slug}</link><guid>${siteUrl}/blog/${p.slug}</guid><pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(profile.name)}: weekly log</title><link>${siteUrl}/blog</link><description>What I'm building each week.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
