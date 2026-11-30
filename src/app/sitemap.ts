import type { MetadataRoute } from "next";
import { sortedProjects } from "@/data/projects";
import { navItems, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = navItems.map((i) => ({
    url: `${siteUrl}${i.href === "/" ? "" : i.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: i.href === "/" ? 1 : 0.8,
  }));
  const projects = sortedProjects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...projects];
}
