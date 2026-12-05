import type { MetadataRoute } from "next";
import { getPortfolioData } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const data = await getPortfolioData();

  const projectRoutes: MetadataRoute.Sitemap = data.projects
    .filter((p) => p.published)
    .map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: data.updatedAt,
      changeFrequency: "monthly",
      priority: p.featured ? 0.9 : 0.75,
    }));

  return [
    {
      url: siteUrl,
      lastModified: data.updatedAt,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/resume`,
      lastModified: data.updatedAt,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...projectRoutes,
  ];
}

