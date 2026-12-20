import { describe, expect, it } from "vitest";
import { getPublishedInsights, getRelatedInsights } from "@/data/insights";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";
import sitemap from "./sitemap";
import robots from "./robots";

describe("Sage Six discovery", () => {
  const origin = "https://sagesix.co.uk";
  it("points crawlers and metadata to the same UK origin", () => {
    expect(siteConfig.url).toBe(origin);
    expect(robots().sitemap).toBe(origin + "/sitemap.xml");
  });
  it("includes each public route once, without build-time modification dates", () => {
    const paths = [
      "/", "/seo", "/web-design-woking", "/website-development-surrey", "/work", "/expertise", "/company", "/insights", "/contact",
      ...projects.map(p => "/work/" + p.slug),
      ...getPublishedInsights().map(p => "/insights/" + p.slug),
    ];
    const entries = sitemap();
    expect(entries.map(e => e.url).sort()).toEqual(paths.map(p => origin + p).sort());
    expect(new Set(paths).size).toBe(paths.length);
    for (const entry of entries.filter(e => !e.url.includes("/insights/"))) {
      expect(entry.lastModified).toBeUndefined();
    }
  });
  it.each([
    ["mobile-app-development-cost", "mobile-app-development-timeline"],
    ["idea-to-mvp-development-guide", "mobile-app-development-brief"],
    ["flutter-for-business-apps", "speezu-commerce-delivery-platform"],
  ])("links from %s to %s", (source, target) => {
    expect(getRelatedInsights(source).map(p => p.slug)).toContain(target);
  });
});
