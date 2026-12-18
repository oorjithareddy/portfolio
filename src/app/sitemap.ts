import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/experience", "/research", "/blog", "/resume", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...getPosts().filter((p) => !p.draft).map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
