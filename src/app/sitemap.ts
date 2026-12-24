import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/schema";

const LAST_MODIFIED = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/ventures/isomax", changeFrequency: "monthly", priority: 0.9 },
    {
      path: "/ventures/masterbatches",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/ventures/sip-foundation",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    { path: "/journal", changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
