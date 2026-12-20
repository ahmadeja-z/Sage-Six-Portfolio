import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { projects } from "@/data/projects";
import { getPublishedInsights } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/seo`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/web-design-woking`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/website-development-surrey`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/expertise`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/company`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.9 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.url}/work/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = getPublishedInsights().map((post) => ({
    url: `${siteConfig.url}/insights/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
