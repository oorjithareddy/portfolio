import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Weekly log. Each post is one Markdown file in /content/blog with a small
 * front-matter block. Files are read at build time, so a new file committed
 * to GitHub becomes a new page on the next Vercel deploy.
 *
 * Drafts (`draft: true`) appear on local and preview builds, never in production.
 */

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  week: string; // e.g. 2026-W51
  weekRange: string; // e.g. 14–20 Dec 2026
  summary: string;
  tags: string[];
  projects: string[];
  draft: boolean;
  html: string;
  readingMinutes: number;
  headings: { id: string; text: string }[];
};

const DIR = path.join(process.cwd(), "content", "blog");
const showDrafts = process.env.VERCEL_ENV !== "production";

function parseFrontMatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {} as Record<string, string | string[] | boolean>, body: raw };
  const data: Record<string, string | string[] | boolean> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v: string | string[] | boolean = kv[2].trim();
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    else if (v === "true" || v === "false") v = v === "true";
    else v = v.replace(/^["']|["']$/g, "");
    data[kv[1]] = v;
  }
  return { data, body: m[2] };
}

/** ISO week, e.g. 2026-W51, and its Monday–Sunday range. */
function isoWeek(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const day = (d.getUTCDay() + 6) % 7; // Mon=0
  const thursday = new Date(d);
  thursday.setUTCDate(d.getUTCDate() - day + 3);
  const firstThu = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  const week = 1 + Math.round(((thursday.getTime() - firstThu.getTime()) / 86400000 - 3 + ((firstThu.getUTCDay() + 6) % 7)) / 7);
  const mon = new Date(d);
  mon.setUTCDate(d.getUTCDate() - day);
  const sun = new Date(mon);
  sun.setUTCDate(mon.getUTCDate() + 6);
  const f = (x: Date, withYear: boolean) =>
    x.toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" });
  return {
    week: `${thursday.getUTCFullYear()}-W${String(week).padStart(2, "0")}`,
    range: `${f(mon, false)} – ${f(sun, true)}`,
  };
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function render(body: string) {
  const headings: { id: string; text: string }[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = marked.Parser.parseInline(tokens);
    const id = slugify(text);
    if (depth === 2) headings.push({ id, text: text.replace(/<[^>]+>/g, "") });
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };
  renderer.link = ({ href, title, tokens }) => {
    const text = marked.Parser.parseInline(tokens);
    const ext = /^https?:\/\//.test(href);
    return `<a href="${href}"${title ? ` title="${title}"` : ""}${ext ? ' target="_blank" rel="noreferrer"' : ""}>${text}</a>`;
  };
  const html = (marked.parse(body, { renderer, gfm: true, async: false }) as string)
    // GFM task lists: replace unlabelled disabled checkboxes with readable markers
    .replace(/<input checked="" disabled="" type="checkbox">/g, '<span class="task done" aria-hidden="true">■</span><span class="sr-only">Done: </span>')
    .replace(/<input disabled="" type="checkbox">/g, '<span class="task" aria-hidden="true">□</span><span class="sr-only">To do: </span>');
  return { html, headings };
}

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const posts = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), "utf8");
      const { data, body } = parseFrontMatter(raw);
      const date = String(data.date ?? file.slice(0, 10));
      const { week, range } = isoWeek(date);
      const { html, headings } = render(body);
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? "Untitled week"),
        date,
        week: String(data.week ?? week),
        weekRange: range,
        summary: String(data.summary ?? ""),
        tags: (data.tags as string[]) ?? [],
        projects: (data.projects as string[]) ?? [],
        draft: data.draft === true,
        html,
        readingMinutes: Math.max(1, Math.round(words / 220)),
        headings,
      } satisfies Post;
    })
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return (cache = posts);
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
