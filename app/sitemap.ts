import type { MetadataRoute } from "next";
import { KEYWORD_PAGES } from "@/lib/keywords";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.renovabali.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/tentang`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/proyek`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const keywordRoutes: MetadataRoute.Sitemap = KEYWORD_PAGES.map((page) => ({
    url: `${BASE_URL}/${page.slug}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...keywordRoutes];
}
